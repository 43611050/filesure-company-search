from pydantic import BaseModel
from typing import Optional, List, Literal

class Company(BaseModel):
    company_number: str
    name: str
    old_name: Optional[str] = None
    state: str
    incorporated: str
    status: str
    paid_up_capital_inr: int

class CompanySearchResult(Company):
    score: float
    matched_field: Optional[Literal["company_number", "name", "old_name"]] = None

class FacetItem(BaseModel):
    value: str
    count: int

class FiltersResponse(BaseModel):
    states: List[FacetItem]
    statuses: List[FacetItem]
    total_companies: int

class SearchResponse(BaseModel):
    results: List[CompanySearchResult]
    total: int
    page: int
    page_size: int
    total_pages: int
    query_time_ms: float
    suggestions: List[str] = []
