import csv
import re
from pathlib import Path
from typing import List, Dict, Optional
from collections import Counter
from .schemas import Company, FacetItem

_SUFFIX_MAP = {
    "pvt": "private",
    "ltd": "limited",
    "co": "company",
}

def normalize_text(text: str) -> str:
    """Lowercase, strip punctuation, and expand common Indian corporate abbreviations."""
    if not text:
        return ""
    cleaned = re.sub(r"[^a-z0-9\s]", " ", text.lower())
    tokens = [_SUFFIX_MAP.get(tok, tok) for tok in cleaned.split()]
    return " ".join(tokens)

class IndexedCompany:
    __slots__ = ("data", "cin_norm", "name_norm", "old_name_norm")

    def __init__(self, company: Company):
        self.data = company
        self.cin_norm = company.company_number.strip().upper()
        self.name_norm = normalize_text(company.name)
        self.old_name_norm = normalize_text(company.old_name or "")

class CompanyRepository:
    def __init__(self, csv_path: Path):
        self.csv_path = csv_path
        self.records: List[IndexedCompany] = []
        self.by_cin: Dict[str, Company] = {}
        self.states: List[FacetItem] = []
        self.statuses: List[FacetItem] = []

    def load(self) -> None:
        if not self.csv_path.exists():
            raise FileNotFoundError(f"Dataset not found at {self.csv_path}")

        records: List[IndexedCompany] = []
        by_cin: Dict[str, Company] = {}
        state_counts: Counter = Counter()
        status_counts: Counter = Counter()

        with self.csv_path.open(mode="r", encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            for row in reader:
                old_name = (row.get("old_name") or "").strip() or None
                company = Company(
                    company_number=row["company_number"].strip(),
                    name=row["name"].strip(),
                    old_name=old_name,
                    state=row["state"].strip(),
                    incorporated=row["incorporated"].strip(),
                    status=row["status"].strip(),
                    paid_up_capital_inr=int(row["paid_up_capital_inr"]),
                )
                indexed = IndexedCompany(company)
                records.append(indexed)
                by_cin[indexed.cin_norm] = company
                state_counts[company.state] += 1
                status_counts[company.status] += 1

        self.records = records
        self.by_cin = by_cin
        self.states = [FacetItem(value=k, count=v) for k, v in sorted(state_counts.items())]
        self.statuses = [FacetItem(value=k, count=v) for k, v in sorted(status_counts.items())]

    def get_by_cin(self, cin: str) -> Optional[Company]:
        return self.by_cin.get(cin.strip().upper())
