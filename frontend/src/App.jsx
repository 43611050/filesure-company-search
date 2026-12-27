import { useState, useEffect, useRef, useCallback } from "react";
import {
  Search,
  Building2,
  MapPin,
  Calendar,
  IndianRupee,
  SlidersHorizontal,
  X,
  Copy,
  Check,
  AlertCircle,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  History,
  ArrowUpDown,
} from "lucide-react";
import {
  formatINRCompact,
  formatINRExact,
  formatDate,
  getStatusStyle,
} from "./utils/format";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export default function App() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({ states: [], statuses: [], total_companies: 0 });
  const [data, setData] = useState({
    results: [],
    total: 0,
    page: 1,
    total_pages: 1,
    query_time_ms: 0,
    suggestions: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCompany, setSelectedCompany] = useState(null);
  const [copiedCin, setCopiedCin] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const searchInputRef = useRef(null);
  const abortRef = useRef(null);

  // Keyboard shortcuts: "/" to focus search, "Esc" to close drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape") {
        setSelectedCompany(null);
        setMobileFiltersOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Debounce search input (200ms) for speed + fewer API calls
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 200);
    return () => clearTimeout(t);
  }, [query]);

  // Fetch filter facets once
  useEffect(() => {
    fetch(`${API_BASE}/api/filters`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Failed to load filters"))))
      .then((json) => setFilters(json))
      .catch(() => {});
  }, []);

  // Fetch companies whenever search/filter/sort/page changes
  const fetchCompanies = useCallback(async () => {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        q: debouncedQuery,
        sort,
        page: String(page),
        page_size: "12",
      });
      if (stateFilter) params.set("state", stateFilter);
      if (statusFilter) params.set("status", statusFilter);

      const res = await fetch(`${API_BASE}/api/companies?${params.toString()}`, {
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError("Could not reach the search server. Make sure FastAPI is running on port 8000.");
      }
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, [debouncedQuery, stateFilter, statusFilter, sort, page]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const clearAllFilters = () => {
    setQuery("");
    setDebouncedQuery("");
    setStateFilter("");
    setStatusFilter("");
    setSort("relevance");
    setPage(1);
  };

  const copyCin = (cin) => {
    navigator.clipboard.writeText(cin);
    setCopiedCin(true);
    setTimeout(() => setCopiedCin(false), 1800);
  };

  const activeFilterCount = (stateFilter ? 1 : 0) + (statusFilter ? 1 : 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900">FileSure</span>
              <span className="ml-2 hidden sm:inline-block text-xs font-medium text-slate-500 border-l border-slate-200 pl-2">
                Company Registry Search
              </span>
            </div>
          </div>

          <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
            {filters.total_companies > 0 ? `${filters.total_companies} Indian companies indexed` : "Connecting..."}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Search Bar Hero */}
        <section className="mb-6">
          <div className="relative max-w-3xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by company name, previous name, or CIN (e.g. Vasundhra, Everline, U63241...)"
              className="w-full h-12 sm:h-14 pl-12 pr-24 rounded-xl border border-slate-300 bg-white text-sm sm:text-base shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                  title="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-xs font-semibold text-slate-400 bg-slate-100 border border-slate-200 rounded">
                /
              </kbd>
            </div>
          </div>

          {/* Filter & Sort Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="sm:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </button>

              {/* Desktop Filters */}
              <div className="hidden sm:flex items-center gap-2.5">
                <select
                  value={stateFilter}
                  onChange={(e) => {
                    setStateFilter(e.target.value);
                    setPage(1);
                  }}
                  className="h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">All States</option>
                  {filters.states.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.value} ({s.count})
                    </option>
                  ))}
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setPage(1);
                  }}
                  className="h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">All Statuses</option>
                  {filters.statuses.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.value} ({s.count})
                    </option>
                  ))}
                </select>
              </div>

              {(activeFilterCount > 0 || query) && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-800 px-2 py-1"
                >
                  Reset all
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {!loading && !error && (
                <span className="text-xs text-slate-500">
                  <strong className="text-slate-700">{data.total}</strong> results in{" "}
                  <strong className="text-slate-700">{data.query_time_ms} ms</strong>
                </span>
              )}
              <div className="flex items-center gap-1.5">
                <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                  className="h-10 px-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="relevance">Relevance</option>
                  <option value="name_asc">Name (A–Z)</option>
                  <option value="newest">Newest Incorporated</option>
                  <option value="capital_desc">Highest Capital</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Error State */}
        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-rose-600 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-rose-900">Unable to load companies</h3>
                <p className="text-sm text-rose-700 mt-0.5">{error}</p>
              </div>
            </div>
            <button
              onClick={fetchCompanies}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 shrink-0"
            >
              <RefreshCw className="h-4 w-4" />
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-slate-200 p-5 animate-pulse space-y-3"
              >
                <div className="flex justify-between">
                  <div className="h-4 w-20 bg-slate-200 rounded-full" />
                  <div className="h-4 w-28 bg-slate-200 rounded" />
                </div>
                <div className="h-5 w-4/5 bg-slate-200 rounded" />
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <div className="h-4 w-24 bg-slate-100 rounded" />
                  <div className="h-4 w-20 bg-slate-100 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && data.results.length === 0 && (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center max-w-xl mx-auto mt-8">
            <div className="h-12 w-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold text-slate-900">No matching companies found</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              We couldn’t find any company matching your current search and filters. Try checking
              the spelling, searching with a shorter name, or clearing a filter.
            </p>

            {data.suggestions?.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400 mb-2">
                  Did you mean?
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {data.suggestions.map((sug) => (
                    <button
                      key={sug}
                      onClick={() => setQuery(sug)}
                      className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-medium hover:bg-indigo-100 transition"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={clearAllFilters}
              className="mt-6 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
            >
              Clear search & filters
            </button>
          </div>
        )}

        {/* Results Grid */}
        {!loading && !error && data.results.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.results.map((company) => (
                <button
                  key={company.company_number}
                  onClick={() => setSelectedCompany(company)}
                  className="text-left bg-white rounded-xl border border-slate-200 p-5 hover:border-indigo-300 hover:shadow-md transition group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${getStatusStyle(
                          company.status
                        )}`}
                      >
                        {company.status}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">
                        {company.company_number}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-slate-900 group-hover:text-indigo-700 transition leading-snug">
                      {company.name}
                    </h3>

                    {company.old_name && (
                      <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded-md">
                        <History className="h-3 w-3 text-slate-400 shrink-0" />
                        <span className="truncate">
                          Formerly: <strong>{company.old_name}</strong>
                        </span>
                      </div>
                    )}

                    {company.matched_field === "old_name" && (
                      <p className="mt-1.5 text-[11px] font-medium text-indigo-600">
                        Matched previous company name
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 grid grid-cols-2 gap-y-2 gap-x-2 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{company.state}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span>Inc. {company.incorporated.slice(0, 4)}</span>
                    </div>
                    <div className="flex items-center gap-1.5 col-span-2">
                      <IndianRupee className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span>
                        Paid-up Capital:{" "}
                        <strong className="text-slate-900">
                          {formatINRCompact(company.paid_up_capital_inr)}
                        </strong>
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Pagination */}
            {data.total_pages > 1 && (
              <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
                <p className="text-xs sm:text-sm text-slate-500">
                  Page <strong className="text-slate-800">{data.page}</strong> of{" "}
                  <strong className="text-slate-800">{data.total_pages}</strong>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50"
                  >
                    <ChevronLeft className="h-4 w-4" /> Prev
                  </button>
                  <button
                    disabled={page >= data.total_pages}
                    onClick={() => setPage((p) => p + 1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 disabled:opacity-40 hover:bg-slate-50"
                  >
                    Next <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 sm:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="fixed bottom-0 inset-x-0 bg-white rounded-t-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">Filter Companies</h3>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">State</label>
              <select
                value={stateFilter}
                onChange={(e) => {
                  setStateFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="">All States</option>
                {filters.states.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.value} ({s.count})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="">All Statuses</option>
                {filters.statuses.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.value} ({s.count})
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full h-11 rounded-lg bg-indigo-600 text-white text-sm font-semibold"
            >
              Show {data.total} Results
            </button>
          </div>
        </div>
      )}

      {/* Company Detail Slide-Over Drawer */}
      {selectedCompany && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setSelectedCompany(null)}
          />
          <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col overflow-y-auto">
            <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${getStatusStyle(
                    selectedCompany.status
                  )}`}
                >
                  {selectedCompany.status}
                </span>
                <h2 className="mt-2.5 text-xl font-bold text-slate-900 leading-tight">
                  {selectedCompany.name}
                </h2>
              </div>
              <button
                onClick={() => setSelectedCompany(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 space-y-5 flex-1">
              {/* CIN Box */}
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Company Registration Number (CIN)
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
                    {selectedCompany.company_number}
                  </p>
                </div>
                <button
                  onClick={() => copyCin(selectedCompany.company_number)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  {copiedCin ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>

              {/* Former Name */}
              {selectedCompany.old_name && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                    <History className="h-3.5 w-3.5" /> Previous Company Name
                  </p>
                  <p className="mt-1 text-sm font-semibold text-amber-950">
                    {selectedCompany.old_name}
                  </p>
                </div>
              )}

              {/* Details Grid */}
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
                <div className="p-4 flex justify-between gap-4">
                  <span className="text-sm text-slate-500">Registered State</span>
                  <span className="text-sm font-semibold text-slate-900">
                    {selectedCompany.state}
                  </span>
                </div>
                <div className="p-4 flex justify-between gap-4">
                  <span className="text-sm text-slate-500">Date of Incorporation</span>
                  <span className="text-sm font-semibold text-slate-900">
                    {formatDate(selectedCompany.incorporated)}
                  </span>
                </div>
                <div className="p-4 flex justify-between gap-4">
                  <span className="text-sm text-slate-500">Company Status</span>
                  <span className="text-sm font-semibold text-slate-900">
                    {selectedCompany.status}
                  </span>
                </div>
                <div className="p-4 flex justify-between gap-4">
                  <span className="text-sm text-slate-500">Paid-up Capital</span>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900">
                      {formatINRCompact(selectedCompany.paid_up_capital_inr)}
                    </p>
                    <p className="text-xs text-slate-400">
                      {formatINRExact(selectedCompany.paid_up_capital_inr)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}


