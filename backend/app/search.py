import math
import time
from typing import List, Optional, Tuple
from rapidfuzz import fuzz, process
from .repository import CompanyRepository, IndexedCompany, normalize_text
from .schemas import CompanySearchResult, SearchResponse

def _score_record(
    rec: IndexedCompany,
    q_raw_upper: str,
    q_norm: str,
) -> Tuple[float, Optional[str]]:
    # 1. Exact or prefix CIN match (highest priority)
    if rec.cin_norm == q_raw_upper:
        return 100.0, "company_number"
    if q_raw_upper in rec.cin_norm and len(q_raw_upper) >= 4:
        return 92.0, "company_number"

    # 2. Current company name match
    best_score = 0.0
    matched_field: Optional[str] = None

    if q_norm:
        if q_norm == rec.name_norm:
            return 99.0, "name"
        if q_norm in rec.name_norm:
            best_score = 90.0
            matched_field = "name"
        else:
            fuzzy_name = max(
                fuzz.WRatio(q_norm, rec.name_norm),
                fuzz.token_set_ratio(q_norm, rec.name_norm) * 0.95,
            )
            if fuzzy_name >= 62.0:
                best_score = fuzzy_name
                matched_field = "name"

    # 3. Previous company name (old_name) match
    if q_norm and rec.old_name_norm:
        if q_norm == rec.old_name_norm:
            old_score = 96.0
        elif q_norm in rec.old_name_norm:
            old_score = 86.0
        else:
            old_score = max(
                fuzz.WRatio(q_norm, rec.old_name_norm),
                fuzz.token_set_ratio(q_norm, rec.old_name_norm) * 0.95,
            ) * 0.94

        if old_score >= 62.0 and old_score > best_score:
            best_score = old_score
            matched_field = "old_name"

    return round(best_score, 2), matched_field

def _build_suggestions(repo: CompanyRepository, q_norm: str, limit: int = 3) -> List[str]:
    if not q_norm or len(q_norm) < 3:
        return []
    unique_names = list({r.data.name for r in repo.records})
    matches = process.extract(q_norm, unique_names, scorer=fuzz.WRatio, limit=limit, score_cutoff=45)
    return [m[0] for m in matches]

def search_companies(
    repo: CompanyRepository,
    q: str = "",
    state: Optional[str] = None,
    status: Optional[str] = None,
    sort: str = "relevance",
    page: int = 1,
    page_size: int = 12,
) -> SearchResponse:
    start = time.perf_counter()

    # Apply exact filters first
    pool = repo.records
    if state:
        state_l = state.strip().lower()
        pool = [r for r in pool if r.data.state.lower() == state_l]
    if status:
        status_l = status.strip().lower()
        pool = [r for r in pool if r.data.status.lower() == status_l]

    q_clean = q.strip()
    results: List[CompanySearchResult] = []

    if not q_clean:
        for r in pool:
            results.append(CompanySearchResult(**r.data.model_dump(), score=0.0, matched_field=None))
    else:
        q_raw_upper = q_clean.upper()
        q_norm = normalize_text(q_clean)
        for r in pool:
            score, matched_field = _score_record(r, q_raw_upper, q_norm)
            if score > 0 and matched_field:
                results.append(
                    CompanySearchResult(
                        **r.data.model_dump(),
                        score=score,
                        matched_field=matched_field,
                    )
                )

    # Sorting
    if sort == "name_asc":
        results.sort(key=lambda c: c.name.lower())
    elif sort == "newest":
        results.sort(key=lambda c: c.incorporated, reverse=True)
    elif sort == "capital_desc":
        results.sort(key=lambda c: c.paid_up_capital_inr, reverse=True)
    else:
        if q_clean:
            results.sort(key=lambda c: (-c.score, c.name.lower()))
        else:
            results.sort(key=lambda c: c.name.lower())

    total = len(results)
    total_pages = max(1, math.ceil(total / page_size))
    page = min(max(1, page), total_pages)
    offset = (page - 1) * page_size
    page_items = results[offset : offset + page_size]

    suggestions: List[str] = []
    if total == 0 and q_clean:
        suggestions = _build_suggestions(repo, normalize_text(q_clean))

    elapsed_ms = round((time.perf_counter() - start) * 1000, 2)
    return SearchResponse(
        results=page_items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
        query_time_ms=elapsed_ms,
        suggestions=suggestions,
    )
