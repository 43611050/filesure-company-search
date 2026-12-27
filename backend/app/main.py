from contextlib import asynccontextmanager
from pathlib import Path
from typing import Optional
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from .repository import CompanyRepository
from .schemas import Company, FiltersResponse, SearchResponse
from .search import search_companies

DATA_PATH = Path(__file__).resolve().parent.parent / "companies.csv"
repo = CompanyRepository(DATA_PATH)

@asynccontextmanager
async def lifespan(app: FastAPI):
    repo.load()
    yield

app = FastAPI(
    title="FileSure Company Search API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/healthz")
def healthz():
    return {"status": "ok"}

@app.get("/readyz")
def readyz():
    if not repo.records:
        raise HTTPException(status_code=503, detail="Dataset not loaded")
    return {"status": "ready", "records_loaded": len(repo.records)}

@app.get("/api/filters", response_model=FiltersResponse)
def get_filters():
    return FiltersResponse(
        states=repo.states,
        statuses=repo.statuses,
        total_companies=len(repo.records),
    )

@app.get("/api/companies", response_model=SearchResponse)
def list_companies(
    q: str = Query(default="", max_length=120),
    state: Optional[str] = Query(default=None),
    status: Optional[str] = Query(default=None),
    sort: str = Query(default="relevance", pattern="^(relevance|name_asc|newest|capital_desc)$"),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=12, ge=1, le=50),
):
    return search_companies(
        repo=repo,
        q=q,
        state=state,
        status=status,
        sort=sort,
        page=page,
        page_size=page_size,
    )

@app.get("/api/companies/{company_number}", response_model=Company)
def get_company(company_number: str):
    company = repo.get_by_cin(company_number)
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    return company
