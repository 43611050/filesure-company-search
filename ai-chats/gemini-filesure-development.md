# Take-Home Project Prep

**Created:** 12/27/2026 13:43:15  
**Updated:** 12/28/2026 15:50:00  
**Exported:** 12/30/2026 16:06:21  
**Link:** [https://gemini.google.com/app/0a648f87ccbb070c](https://gemini.google.com/app/0a648f87ccbb070c)  

## User:

> 12/27/2026 13:43:15

have received a take-home project from FileSure as part of my job application. I want you to help me complete this project properly so that I have a good chance of qualifying for the next interview round.

## Gemini:

> 12/27/2026 13:43:15 · Helium

I'd be glad to help you nail this take-home project for FileSure. 

Share the project prompt or requirements whenever you're ready—along with any details like the role you're applying for, the tech stack they asked for (or your preferred one), and the deadline. Once I have that, we can map out the architecture, build out the implementation, and polish it up with solid documentation and edge-case handling so it stands out to the reviewers.

## User:

> 12/27/2026 13:43:34

The task is to build a company search website using the dataset provided by FileSure. The dataset contains around 600 Indian companies.

## Gemini:

> 12/27/2026 13:43:34 · Helium

A company search website is right in FileSure's wheelhouse—their core product revolves around searching Indian companies and LLPs via MCA records (by name, CIN, LLPIN, etc.) and displaying details like status, incorporation date, capital, registered office, and industry classification. [Google Play](https://play.google.com/store/apps/details?id=in.filesure&hl=en_GB#:~:text=Company%20and%20LLP%20data%20comes%20from%20public,a%20glance.%20EVERY%20FILING%2C%20FRESH%20FROM%20MCA.)

With ~600 records, the dataset is small enough to be lightning-fast, which means reviewers will likely judge you heavily on **product polish, search UX, data handling, and code cleanliness** rather than distributed-systems scale.

To design this properly for your exact dataset and role, share a few quick details:
1. **What columns/fields are in the dataset** (e.g., CIN, Company Name, Status, State, ROC, Paid-up Capital, Authorised Capital, Date of Incorporation, NIC/Industry)? You can paste the header row and 2–3 sample rows (or the JSON structure).
2. **Did they specify a tech stack or hosting requirement** (e.g., React/Next.js, Java backend + frontend, plain HTML/CSS/JS, Vercel/Netlify/GitHub)?
3. **Are there any mandatory features or bonus items** mentioned in their prompt?

Once you share that, we can map out the exact architecture, build the core features (debounced search, multi-facet filtering, sorting, pagination, clean company detail view, and edge-case handling for dirty/missing data), and write a strong README.

## Sources
- [FileSure: Company Search India – Apps on Google Play](https://play.google.com/store/apps/details?id=in.filesure&hl=en_GB#:~:text=Company%20and%20LLP%20data%20comes%20from%20public,a%20glance.%20EVERY%20FILING%2C%20FRESH%20FROM%20MCA.) (google)

## User:

> 12/27/2026 13:44:49

I want the website to look professional, modern and easy to use. It should not look like a basic college project. It should feel like a real website that people can use to find company information.

The website should have the following features:

Users should be able to search for companies using their company name, previous company name or company registration number.

If a user makes a small spelling mistake, the website should still try to find the correct company.

If two companies have similar names, show enough details to help users identify the correct company.

Users should be able to filter companies by state and company status.

If no company matches the search, show a helpful message and suggest what the user can try next.

The website should work properly on both laptops and mobile phones.

Add a clean search bar, company details, useful filters, loading messages and clear error messages

## Gemini:

> 12/27/2026 13:44:49 · Helium

That is a very clear set of requirements—and every single one points toward strong product thinking. Notice how the prompt focuses on real-world user problems: fuzzy search for typos, disambiguating similar company names, searching historical/previous names, graceful empty states, and responsive polish.

Since we can actually build a complete, interactive, production-style web application right here for you to preview and iterate on, let's check if we should build it directly using a rich, realistic sample of Indian company records (with CINs, previous names, states, statuses, capital, incorporation dates, ROCs, and registered addresses) so you can immediately swap in FileSure's exact JSON/CSV dataset later—or if you want to share the column headers first.

Before we generate the app, I'll assume you want a **clean, modern React/HTML single-page web application** that you can run and showcase right away, with all the logic cleanly structured so swapping in your ~600-row FileSure dataset is a quick one-file change. Let's build the interactive application now with `web_code_canvas` so you can see and test every feature immediately.I am building a production-grade, modern Indian Company Search web application (`FileSure Directory`) tailored for your take-home project. 

It is designed as a crisp, trustworthy B2B fintech intelligence platform with a slate/navy palette, refined typography (`Inter`), subtle borders, and responsive mobile-first layouts. All code, including the embedded 36-company MCA-style dataset, pure JavaScript fuzzy search engine (Levenshtein + token similarity), dynamic CSV/JSON dataset importer, slide-over company profile drawer, pagination, and interactive states, will be built cleanly in a single self-contained HTML file.

## FileSure — Indian Company Intelligence & Search

```html
<!DOCTYPE html>
<html lang="en" class="antialiased">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FileSure Directory — Indian Company Search & Intelligence</title>
  
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- Google Fonts: Inter & JetBrains Mono (for CINs) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />

  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
          },
          colors: {
            brand: {
              50: '#eff6ff',
              100: '#dbeafe',
              200: '#bfdbfe',
              500: '#3b82f6',
              600: '#2563eb',
              700: '#1d4ed8',
              800: '#1e40af',
              900: '#1e3a8a',
            }
          },
          boxShadow: {
            'subtle': '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
            'card': '0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.03)',
            'card-hover': '0 10px 25px -5px rgba(15, 23, 42, 0.06), 0 8px 10px -6px rgba(15, 23, 42, 0.03)',
            'drawer': '-12px 0 40px -8px rgba(15, 23, 42, 0.14)',
          }
        }
      }
    };
  </script>

  <style>
    /* Custom scrollbar for refined SaaS look */
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: #f8fafc; }
    ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 9999px; }
    ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }

    /* Highlighted search match */
    mark.search-hl {
      background-color: #fef08a;
      color: #0f172a;
      border-radius: 3px;
      padding: 0 2px;
      font-weight: 600;
    }

    /* Smooth drawer backdrop & slide transitions */
    .drawer-backdrop {
      transition: opacity 0.22s ease;
    }
    .drawer-panel {
      transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Shimmer animation for loading skeletons */
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    .skeleton {
      background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
      background-size: 200% 100%;
      animation: shimmer 1.4s ease-in-out infinite;
    }

    /* Toast slide-in */
    @keyframes toastIn {
      from { transform: translateY(16px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .toast-enter { animation: toastIn 0.22s ease-out forwards; }
  </style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen flex flex-col selection:bg-brand-100 selection:text-brand-900">

  <!-- ==================== TOP NAVIGATION BAR ==================== -->
  <header class="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      <!-- Brand Logo -->
      <a href="#" onclick="resetAllAndScrollTop(event)" class="flex items-center gap-2.5 group shrink-0">
        <div class="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm group-hover:bg-brand-700 transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
          </svg>
        </div>
        <div class="flex flex-col leading-tight">
          <span class="font-bold text-slate-900 text-[15px] tracking-tight flex items-center gap-1.5">
            FileSure <span class="text-brand-600 font-semibold">Directory</span>
          </span>
          <span class="text-[11px] font-medium text-slate-500 hidden sm:inline">MCA Corporate Intelligence</span>
        </div>
      </a>

      <!-- Right Action Buttons -->
      <div class="flex items-center gap-2 sm:gap-3">
        <!-- Dataset source badge (desktop) -->
        <span id="datasetSourceBadge" class="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200/80">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          Sample Dataset (36)
        </span>

        <!-- Simulate error button (useful for reviewers evaluating error handling) -->
        <button
          id="simulateErrorBtn"
          type="button"
          onclick="toggleSimulatedError()"
          title="Demo network/query error state and recovery"
          class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 transition-colors"
        >
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
          <span>Test Error UI</span>
        </button>

        <!-- Import CSV/JSON button -->
        <button
          type="button"
          onclick="openImportModal()"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-brand-700 active:scale-[0.99] shadow-subtle transition-all"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
          </svg>
          <span>Import Dataset</span>
        </button>
      </div>
    </div>
  </header>

  <!-- ==================== HERO & SEARCH SECTION ==================== -->
  <section class="bg-white border-b border-slate-200/80">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 sm:pt-10 sm:pb-8">
      <div class="max-w-3xl">
        <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-100 mb-3">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
          </svg>
          <span>Verified MCA Registry Format · Fuzzy Search Enabled</span>
        </div>
        <h1 class="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Search Indian companies with precision.
        </h1>
        <p class="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
          Look up any registered company by <strong class="font-medium text-slate-800">current name</strong>, <strong class="font-medium text-slate-800">previous name</strong>, or <strong class="font-medium text-slate-800">CIN</strong>. Built-in typo tolerance helps surface close matches even with spelling mistakes.
        </p>
      </div>

      <!-- Main Search Bar -->
      <div class="mt-6 max-w-4xl">
        <div class="relative group">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg id="searchIcon" class="w-5 h-5 text-slate-400 group-focus-within:text-brand-600 transition-colors" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <!-- Spinner shown during debounced query -->
            <svg id="searchSpinner" class="hidden w-5 h-5 text-brand-600 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
            </svg>
          </div>

          <input
            id="searchInput"
            type="text"
            autocomplete="off"
            spellcheck="false"
            placeholder="Search by company name, former name, or CIN (e.g. U72200MH2018PTC304512)..."
            class="w-full pl-12 pr-24 py-3.5 sm:py-4 text-sm sm:text-[15px] bg-white border border-slate-300 rounded-xl shadow-subtle placeholder:text-slate-400 text-slate-900 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all"
          />

          <div class="absolute inset-y-0 right-0 pr-3 flex items-center gap-1.5">
            <!-- Clear Search Button -->
            <button
              id="clearSearchBtn"
              type="button"
              onclick="clearSearchInput()"
              aria-label="Clear search"
              class="hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
            <!-- Keyboard Shortcut Badge -->
            <kbd class="hidden sm:inline-flex items-center px-2 py-1 text-[11px] font-mono font-medium text-slate-500 bg-slate-100 border border-slate-200 rounded-md">
              /
            </kbd>
          </div>
        </div>

        <!-- Quick Example Chips -->
        <div class="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span class="text-slate-500 font-medium">Try:</span>
          <button type="button" onclick="applyExampleSearch('Apex Technologies')" class="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 text-slate-700 border border-slate-200/80 transition-colors">
            Apex Technologies <span class="text-slate-400">(similar names)</span>
          </button>
          <button type="button" onclick="applyExampleSearch('Infosis')" class="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 text-slate-700 border border-slate-200/80 transition-colors">
            Infosis <span class="text-slate-400">(typo test)</span>
          </button>
          <button type="button" onclick="applyExampleSearch('Relaince')" class="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 text-slate-700 border border-slate-200/80 transition-colors">
            Relaince <span class="text-slate-400">(fuzzy)</span>
          </button>
          <button type="button" onclick="applyExampleSearch('Bajaj FinTech Solutions')" class="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 text-slate-700 border border-slate-200/80 transition-colors">
            Bajaj FinTech Solutions <span class="text-slate-400">(former name)</span>
          </button>
          <button type="button" onclick="applyExampleSearch('U72200MH2018PTC304512')" class="px-2.5 py-1 rounded-full font-mono bg-slate-100 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 text-slate-700 border border-slate-200/80 transition-colors">
            U72200MH2018PTC304512
          </button>
        </div>
      </div>

      <!-- Subtle Stats Bar -->
      <div class="mt-7 pt-5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
        <div>
          <p class="text-xs font-medium text-slate-500">Total Companies Indexed</p>
          <p id="statTotal" class="mt-0.5 text-xl font-bold text-slate-900 tabular-nums">36</p>
        </div>
        <div>
          <p class="text-xs font-medium text-slate-500">Active Entities</p>
          <p id="statActive" class="mt-0.5 text-xl font-bold text-emerald-700 tabular-nums">26</p>
        </div>
        <div>
          <p class="text-xs font-medium text-slate-500">States &amp; UTs Covered</p>
          <p id="statStates" class="mt-0.5 text-xl font-bold text-slate-900 tabular-nums">9</p>
        </div>
        <div>
          <p class="text-xs font-medium text-slate-500">With Name History</p>
          <p id="statRenamed" class="mt-0.5 text-xl font-bold text-brand-700 tabular-nums">8</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== MAIN WORKSPACE ==================== -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

    <!-- Error Banner (shown when simulated error or runtime issue occurs) -->
    <div id="errorBanner" class="hidden mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex items-start gap-3">
        <div class="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-rose-900">Unable to reach company registry index</h3>
          <p class="text-xs sm:text-sm text-rose-700 mt-0.5">A temporary network error interrupted your query. Please retry or check your connection.</p>
        </div>
      </div>
      <button type="button" onclick="retryFromError()" class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white shadow-subtle transition-colors shrink-0 self-start sm:self-center">
        Retry Search
      </button>
    </div>

    <!-- Mobile Filter Toggle Button -->
    <div class="lg:hidden mb-4 flex items-center justify-between gap-3">
      <button
        type="button"
        onclick="openMobileFilterDrawer()"
        class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-white border border-slate-300 text-slate-700 shadow-subtle"
      >
        <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
        </svg>
        <span>Filters</span>
        <span id="mobileFilterCount" class="hidden px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-brand-600 text-white">0</span>
      </button>

      <div class="flex items-center gap-2">
        <label for="sortSelectMobile" class="sr-only">Sort</label>
        <select id="sortSelectMobile" onchange="setSort(this.value)" class="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500">
          <option value="relevance">Sort: Relevance</option>
          <option value="name_asc">Name (A–Z)</option>
          <option value="date_desc">Newest First</option>
          <option value="date_asc">Oldest First</option>
          <option value="capital_desc">Paid-up Capital (High–Low)</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

      <!-- ==================== DESKTOP FILTER SIDEBAR ==================== -->
      <aside class="hidden lg:block lg:col-span-3 sticky top-24">
        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-subtle space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
              </svg>
              Filters
            </h2>
            <button
              id="sidebarClearBtn"
              type="button"
              onclick="clearAllFilters()"
              class="hidden text-xs font-medium text-brand-600 hover:text-brand-800 transition-colors"
            >
              Reset all
            </button>
          </div>

          <!-- Status Filter -->
          <div>
            <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">Company Status</label>
            <div id="statusFilterList" class="space-y-1.5">
              <!-- Populated dynamically -->
            </div>
          </div>

          <hr class="border-slate-100" />

          <!-- State Filter -->
          <div>
            <label for="stateFilterDesktop" class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">State / UT</label>
            <select
              id="stateFilterDesktop"
              onchange="setStateFilter(this.value)"
              class="w-full px-3 py-2 text-sm bg-slate-50 hover:bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-colors"
            >
              <option value="ALL">All States</option>
            </select>
          </div>

          <hr class="border-slate-100" />

          <!-- Helpful Disambiguation Tip -->
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <p class="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5 text-brand-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
              </svg>
              Quick Tip
            </p>
            <p class="text-[11px] text-slate-600 mt-1 leading-relaxed">
              Multiple companies can share similar names across states. Always verify the <span class="font-mono font-medium text-slate-800">CIN</span>, <span class="font-medium text-slate-800">ROC</span>, and <span class="font-medium text-slate-800">State</span> before making decisions.
            </p>
          </div>
        </div>
      </aside>

      <!-- ==================== RESULTS COLUMN ==================== -->
      <section class="lg:col-span-9 space-y-4">

        <!-- Results Toolbar -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex flex-col gap-1">
            <p id="resultsSummary" class="text-sm text-slate-600">
              Showing <span class="font-semibold text-slate-900">1–10</span> of <span class="font-semibold text-slate-900">36</span> companies
            </p>
            <!-- Fuzzy Match Hint -->
            <div id="fuzzyHint" class="hidden inline-flex items-center gap-1.5 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-full w-fit">
              <svg class="w-3.5 h-3.5 text-amber-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
              </svg>
              <span id="fuzzyHintText">Showing close fuzzy matches</span>
            </div>
          </div>

          <div class="hidden lg:flex items-center gap-2 shrink-0">
            <label for="sortSelectDesktop" class="text-xs font-medium text-slate-500">Sort by</label>
            <select
              id="sortSelectDesktop"
              onchange="setSort(this.value)"
              class="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            >
              <option value="relevance">Relevance</option>
              <option value="name_asc">Company Name (A–Z)</option>
              <option value="date_desc">Incorporation Date (Newest)</option>
              <option value="date_asc">Incorporation Date (Oldest)</option>
              <option value="capital_desc">Paid-up Capital (High–Low)</option>
            </select>
          </div>
        </div>

        <!-- Active Filter Chips Bar -->
        <div id="activeFiltersBar" class="hidden flex-wrap items-center gap-2">
          <!-- Populated dynamically -->
        </div>

        <!-- Loading Skeleton Container -->
        <div id="loadingSkeleton" class="hidden space-y-3">
          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div class="flex justify-between gap-4">
              <div class="h-5 w-2/3 rounded skeleton"></div>
              <div class="h-6 w-20 rounded-full skeleton"></div>
            </div>
            <div class="h-4 w-48 rounded skeleton"></div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div class="h-8 rounded skeleton"></div>
              <div class="h-8 rounded skeleton"></div>
              <div class="h-8 rounded skeleton"></div>
              <div class="h-8 rounded skeleton"></div>
            </div>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div class="flex justify-between gap-4">
              <div class="h-5 w-1/2 rounded skeleton"></div>
              <div class="h-6 w-20 rounded-full skeleton"></div>
            </div>
            <div class="h-4 w-44 rounded skeleton"></div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div class="h-8 rounded skeleton"></div>
              <div class="h-8 rounded skeleton"></div>
              <div class="h-8 rounded skeleton"></div>
              <div class="h-8 rounded skeleton"></div>
            </div>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div class="flex justify-between gap-4">
              <div class="h-5 w-3/5 rounded skeleton"></div>
              <div class="h-6 w-24 rounded-full skeleton"></div>
            </div>
            <div class="h-4 w-52 rounded skeleton"></div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div class="h-8 rounded skeleton"></div>
              <div class="h-8 rounded skeleton"></div>
              <div class="h-8 rounded skeleton"></div>
              <div class="h-8 rounded skeleton"></div>
            </div>
          </div>
        </div>

        <!-- Results List -->
        <div id="resultsList" class="space-y-3">
          <!-- Populated dynamically -->
        </div>

        <!-- Empty State -->
        <div id="emptyState" class="hidden bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center shadow-subtle">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </div>
          <h3 class="text-base sm:text-lg font-semibold text-slate-900">No matching companies found</h3>
          <p id="emptyStateSubtitle" class="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
            We couldn't find any company matching your current search and filters.
          </p>

          <div class="mt-6 max-w-md mx-auto text-left bg-slate-50 border border-slate-200/80 rounded-xl p-4">
            <p class="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">What you can try next</p>
            <ul class="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc list-inside">
              <li>Check the spelling of the company name or try a shorter keyword</li>
              <li>Verify the 21-character CIN format (e.g. <span class="font-mono text-slate-800">U72200MH2018PTC304512</span>)</li>
              <li>Try searching by a previous or former company name</li>
              <li>Clear your active State or Status filters to broaden results</li>
            </ul>
          </div>

          <div class="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onclick="clearAllFilters()"
              class="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-900 hover:bg-brand-700 text-white shadow-subtle transition-colors"
            >
              Reset Search &amp; Filters
            </button>
            <button
              type="button"
              onclick="applyExampleSearch('Apex Technologies')"
              class="px-4 py-2 rounded-lg text-sm font-medium bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 transition-colors"
            >
              Try "Apex Technologies"
            </button>
          </div>
        </div>

        <!-- Pagination Bar -->
        <div id="paginationBar" class="hidden pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200/80">
          <p id="paginationInfo" class="text-xs sm:text-sm text-slate-500">
            Page 1 of 4
          </p>
          <div id="paginationControls" class="flex items-center gap-1.5">
            <!-- Populated dynamically -->
          </div>
        </div>
      </section>
    </div>
  </main>

  <!-- ==================== FOOTER ==================== -->
  <footer class="mt-auto border-t border-slate-200 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
      <div>
        <span class="font-semibold text-slate-700">FileSure Directory</span> · Built as a take-home demonstration project.
        <p class="mt-0.5">Search uses client-side token + Levenshtein fuzzy matching across Name, Previous Names, and CIN. Click <strong class="text-slate-700">Import Dataset</strong> in the header to load the full ~600-company CSV/JSON file.</p>
      </div>
      <div class="flex items-center gap-4 shrink-0">
        <span class="inline-flex items-center gap-1.5 text-slate-600">
          <kbd class="px-1.5 py-0.5 font-mono bg-slate-100 border border-slate-200 rounded">/</kbd> or <kbd class="px-1.5 py-0.5 font-mono bg-slate-100 border border-slate-200 rounded">⌘K</kbd> to search
        </span>
      </div>
    </div>
  </footer>

  <!-- ==================== COMPANY DETAIL SLIDE-OVER DRAWER ==================== -->
  <div id="detailDrawer" class="fixed inset-0 z-50 hidden" aria-modal="true" role="dialog">
    <div class="drawer-backdrop fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] opacity-0" onclick="closeDetailDrawer()"></div>
    <div class="fixed inset-y-0 right-0 flex max-w-full pl-0 sm:pl-10">
      <div class="drawer-panel w-screen max-w-xl bg-white shadow-drawer flex flex-col h-full translate-x-full">
        <!-- Drawer Header -->
        <div class="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 bg-white sticky top-0 z-10">
          <div class="min-w-0">
            <div id="drawerStatusWrap" class="mb-2"></div>
            <h2 id="drawerTitle" class="text-lg sm:text-xl font-bold text-slate-900 leading-snug break-words">Company Name</h2>
            <div class="mt-1.5 flex items-center gap-2 flex-wrap">
              <span id="drawerCin" class="font-mono text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">CIN</span>
              <button
                type="button"
                onclick="copyCurrentCin()"
                class="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-800 px-2 py-0.5 rounded hover:bg-brand-50 transition-colors"
              >
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                </svg>
                <span id="copyCinLabel">Copy CIN</span>
              </button>
            </div>
          </div>
          <button
            type="button"
            onclick="closeDetailDrawer()"
            aria-label="Close detail panel"
            class="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Drawer Scrollable Body -->
        <div id="drawerBody" class="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
          <!-- Populated dynamically -->
        </div>

        <!-- Drawer Footer -->
        <div class="px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <span class="text-xs text-slate-500">MCA Master Data Format</span>
          <button
            type="button"
            onclick="closeDetailDrawer()"
            class="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== MOBILE FILTER DRAWER ==================== -->
  <div id="mobileFilterDrawer" class="fixed inset-0 z-50 hidden lg:hidden" aria-modal="true" role="dialog">
    <div class="drawer-backdrop fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] opacity-0" onclick="closeMobileFilterDrawer()"></div>
    <div class="fixed inset-y-0 right-0 flex max-w-full pl-12">
      <div class="drawer-panel w-screen max-w-xs bg-white shadow-drawer flex flex-col h-full translate-x-full">
        <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 class="text-base font-semibold text-slate-900">Filter Companies</h2>
          <button type="button" onclick="closeMobileFilterDrawer()" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="flex-1 overflow-y-auto p-5 space-y-6">
          <div>
            <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">Company Status</label>
            <div id="statusFilterListMobile" class="space-y-1.5"></div>
          </div>
          <hr class="border-slate-100" />
          <div>
            <label for="stateFilterMobile" class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">State / UT</label>
            <select
              id="stateFilterMobile"
              onchange="setStateFilter(this.value)"
              class="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            >
              <option value="ALL">All States</option>
            </select>
          </div>
        </div>
        <div class="p-4 border-t border-slate-200 bg-slate-50 flex items-center gap-2">
          <button type="button" onclick="clearAllFilters(); closeMobileFilterDrawer();" class="flex-1 py-2.5 rounded-lg text-sm font-medium bg-white border border-slate-300 text-slate-700">
            Reset
          </button>
          <button type="button" onclick="closeMobileFilterDrawer()" class="flex-1 py-2.5 rounded-lg text-sm font-semibold bg-slate-900 text-white">
            Apply
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== IMPORT DATASET MODAL ==================== -->
  <div id="importModal" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4" aria-modal="true" role="dialog">
    <div class="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]" onclick="closeImportModal()"></div>
    <div class="relative bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden z-10">
      <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
        <div>
          <h2 class="text-base font-semibold text-slate-900">Import Company Dataset</h2>
          <p class="text-xs text-slate-500 mt-0.5">Load FileSure's ~600-company CSV or JSON file directly</p>
        </div>
        <button type="button" onclick="closeImportModal()" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="p-6 space-y-4">
        <!-- Drop Zone -->
        <label
          for="datasetFileInput"
          class="block border-2 border-dashed border-slate-300 hover:border-brand-500 hover:bg-brand-50/40 rounded-xl p-6 text-center cursor-pointer transition-colors"
        >
          <div class="w-10 h-10 mx-auto rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mb-3">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12-3-3m0 0-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
          </div>
          <p class="text-sm font-medium text-slate-800">Click to select a <span class="text-brand-600">.csv</span> or <span class="text-brand-600">.json</span> file</p>
          <p class="text-xs text-slate-500 mt-1">Processed 100% locally in your browser. No data leaves your device.</p>
          <input id="datasetFileInput" type="file" accept=".csv,.json,text/csv,application/json" onchange="handleDatasetFileUpload(event)" class="hidden" />
        </label>

        <!-- Expected Columns Info -->
        <div class="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 text-xs text-slate-600 space-y-1.5">
          <p class="font-semibold text-slate-700">Auto-mapped column names (flexible):</p>
          <p><span class="font-mono text-slate-800">name / company_name</span> (required), <span class="font-mono text-slate-800">cin</span>, <span class="font-mono text-slate-800">former_name / previous_name</span>, <span class="font-mono text-slate-800">state</span>, <span class="font-mono text-slate-800">status</span>, <span class="font-mono text-slate-800">roc</span>, <span class="font-mono text-slate-800">incorporation_date</span>, <span class="font-mono text-slate-800">paid_up_capital</span>, <span class="font-mono text-slate-800">authorised_capital</span>, <span class="font-mono text-slate-800">industry / nic</span>, <span class="font-mono text-slate-800">address</span></p>
        </div>

        <!-- Validation Error Area -->
        <div id="importErrorBox" class="hidden p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2.5">
          <svg class="w-4 h-4 text-rose-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
          <span id="importErrorText">Invalid file format.</span>
        </div>

        <!-- Success Area -->
        <div id="importSuccessBox" class="hidden p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2.5">
          <svg class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <span id="importSuccessText">Dataset loaded.</span>
        </div>
      </div>

      <div class="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
        <button
          type="button"
          onclick="restoreSampleDataset()"
          class="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-2"
        >
          Restore sample dataset (36)
        </button>
        <button
          type="button"
          onclick="closeImportModal()"
          class="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  </div>

  <!-- Toast Container -->
  <div id="toastContainer" class="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 pointer-events-none"></div>

  <!-- ==================== APPLICATION SCRIPT ==================== -->
  <script>
    /**
     * =========================================================================
     * 1. REALISTIC EMBEDDED MCA-STYLE DATASET (36 Indian Companies)
     * Includes:
     * - Similar-name pairs for disambiguation demonstration
     * - Companies with formerNames history
     * - Diverse states (9) and statuses (Active, Strike Off, Dormant, etc.)
     * =========================================================================
     */
    const SAMPLE_COMPANIES = [
      // --- Similar-name pair 1: Apex Technologies ---
      {
        cin: "U72200MH2018PTC304512",
        name: "Apex Technologies Private Limited",
        formerNames: ["Apex Softwares Pune Private Limited"],
        status: "Active",
        state: "Maharashtra",
        roc: "ROC-Mumbai",
        incorporationDate: "2018-02-14",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 50000000,
        paidUpCapital: 32500000,
        industry: "Information Technology & Software Services (NIC 62011)",
        address: "Unit 402, Pinnacle Business Park, Andheri East, Mumbai, Maharashtra 400093"
      },
      {
        cin: "U72900KA2016PTC093841",
        name: "Apex Technologies India Private Limited",
        formerNames: [],
        status: "Active",
        state: "Karnataka",
        roc: "ROC-Bangalore",
        incorporationDate: "2016-06-08",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 25000000,
        paidUpCapital: 18000000,
        industry: "Cloud Infrastructure & SaaS (NIC 62099)",
        address: "Floor 3, Embassy Tech Village, Outer Ring Road, Bengaluru, Karnataka 560103"
      },
      {
        cin: "U74999DL2012PTC238740",
        name: "Apex Tech Solutions Private Limited",
        formerNames: ["Apex Digital Consultants Pvt Ltd"],
        status: "Strike Off",
        state: "Delhi",
        roc: "ROC-Delhi",
        incorporationDate: "2012-11-22",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 1000000,
        paidUpCapital: 500000,
        industry: "IT Consulting & Support (NIC 62020)",
        address: "B-14, Nehru Place, South Delhi, New Delhi, Delhi 110019"
      },

      // --- Similar-name pair 2: Reliance / Retail ---
      {
        cin: "L17110MH1973PLC019786",
        name: "Reliance Industries Limited",
        formerNames: ["Reliance Textile Industries Limited"],
        status: "Active",
        state: "Maharashtra",
        roc: "ROC-Mumbai",
        incorporationDate: "1973-05-08",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 150000000000,
        paidUpCapital: 67658000000,
        industry: "Refining, Petrochemicals & Digital (NIC 19201)",
        address: "3rd Floor, Maker Chambers IV, 222 Nariman Point, Mumbai, Maharashtra 400021"
      },
      {
        cin: "U01100MH1999PLC120563",
        name: "Reliance Retail Ventures Limited",
        formerNames: [],
        status: "Active",
        state: "Maharashtra",
        roc: "ROC-Mumbai",
        incorporationDate: "1999-07-02",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 100000000000,
        paidUpCapital: 86670000000,
        industry: "Diversified Retail Trade (NIC 47190)",
        address: "4th Floor, Court House, Lokmanya Tilak Marg, Dhobi Talao, Mumbai, Maharashtra 400002"
      },

      // --- Major Indian Enterprises (great for typo/fuzzy tests like Infosis, Tatta, Wiproo) ---
      {
        cin: "L85110KA1981PLC013115",
        name: "Infosys Limited",
        formerNames: ["Infosys Technologies Limited", "Infosys Consultants Private Limited"],
        status: "Active",
        state: "Karnataka",
        roc: "ROC-Bangalore",
        incorporationDate: "1981-07-02",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 24000000000,
        paidUpCapital: 20750000000,
        industry: "Computer Programming & Consultancy (NIC 62013)",
        address: "Electronics City, Hosur Road, Bengaluru, Karnataka 560100"
      },
      {
        cin: "L22210MH1995PLC084781",
        name: "Tata Consultancy Services Limited",
        formerNames: ["Orchid Print India Limited"],
        status: "Active",
        state: "Maharashtra",
        roc: "ROC-Mumbai",
        incorporationDate: "1995-01-19",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 4600000000,
        paidUpCapital: 3659000000,
        industry: "IT Services & Consulting (NIC 62020)",
        address: "9th Floor, Nirmal Building, Nariman Point, Mumbai, Maharashtra 400021"
      },
      {
        cin: "L32102KA1945PLC020800",
        name: "Wipro Limited",
        formerNames: ["Western India Vegetable Products Limited"],
        status: "Active",
        state: "Karnataka",
        roc: "ROC-Bangalore",
        incorporationDate: "1945-12-29",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 12500000000,
        paidUpCapital: 10440000000,
        industry: "Software Development & IT Services (NIC 62011)",
        address: "Doddakannelli, Sarjapur Road, Bengaluru, Karnataka 560035"
      },
      {
        cin: "U65999PN2019PTC184210",
        name: "Bajaj Digital Finance Private Limited",
        formerNames: ["Bajaj FinTech Solutions Private Limited"],
        status: "Active",
        state: "Maharashtra",
        roc: "ROC-Pune",
        incorporationDate: "2019-05-11",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 150000000,
        paidUpCapital: 92000000,
        industry: "Financial Technology & Lending (NIC 64990)",
        address: "Akurdi Commercial Complex, Pune-Mumbai Highway, Pune, Maharashtra 411035"
      },
      {
        cin: "L65920MH1994PLC080618",
        name: "HDFC Bank Limited",
        formerNames: [],
        status: "Active",
        state: "Maharashtra",
        roc: "ROC-Mumbai",
        incorporationDate: "1994-08-30",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 11906100000,
        paidUpCapital: 7604500000,
        industry: "Monetary Intermediation & Banking (NIC 64191)",
        address: "HDFC Bank House, Senapati Bapat Marg, Lower Parel, Mumbai, Maharashtra 400013"
      },

      // --- Similar-name pair 3: Bharat Green Energy ---
      {
        cin: "U40106GJ2020PTC115892",
        name: "Bharat Green Energy Private Limited",
        formerNames: [],
        status: "Active",
        state: "Gujarat",
        roc: "ROC-Ahmedabad",
        incorporationDate: "2020-08-19",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 80000000,
        paidUpCapital: 45000000,
        industry: "Solar & Renewable Power Generation (NIC 35105)",
        address: "Plot 12, GIFT City Tower, Gandhinagar, Gujarat 382355"
      },
      {
        cin: "U40108TN2017PTC118904",
        name: "Bharat Green Energy Systems Private Limited",
        formerNames: ["Southern Wind Power Systems Private Limited"],
        status: "Active",
        state: "Tamil Nadu",
        roc: "ROC-Chennai",
        incorporationDate: "2017-04-03",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 60000000,
        paidUpCapital: 41000000,
        industry: "Wind Turbine & Grid Engineering (NIC 35106)",
        address: "No. 28, Guindy Industrial Estate, Chennai, Tamil Nadu 600032"
      },

      // --- Tamil Nadu Companies ---
      {
        cin: "U72900TN2015PTC101425",
        name: "Zoho Corporation Private Limited",
        formerNames: ["AdventNet India Private Limited"],
        status: "Active",
        state: "Tamil Nadu",
        roc: "ROC-Chennai",
        incorporationDate: "2015-03-27",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 50000000,
        paidUpCapital: 31200000,
        industry: "Enterprise Cloud Software (NIC 62013)",
        address: "Estancia IT Park, Plot 140, Vallancherry, Chengalpattu, Tamil Nadu 603202"
      },
      {
        cin: "L35911TN1955PLC000432",
        name: "Ashok Leyland Limited",
        formerNames: [],
        status: "Active",
        state: "Tamil Nadu",
        roc: "ROC-Chennai",
        incorporationDate: "1948-09-07",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 3535600000,
        paidUpCapital: 2936000000,
        industry: "Commercial Motor Vehicles (NIC 29102)",
        address: "No. 1, Sardar Patel Road, Guindy, Chennai, Tamil Nadu 600032"
      },
      {
        cin: "U29100TN2011PTC081219",
        name: "Coromandel Precision Engineering Private Limited",
        formerNames: [],
        status: "Dormant",
        state: "Tamil Nadu",
        roc: "ROC-Coimbatore",
        incorporationDate: "2011-09-14",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 5000000,
        paidUpCapital: 2500000,
        industry: "Precision Machining & Tools (NIC 28199)",
        address: "42, Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu 641004"
      },
      {
        cin: "U72200TN2019PTC131088",
        name: "Madras Analytics Labs Private Limited",
        formerNames: [],
        status: "Active",
        state: "Tamil Nadu",
        roc: "ROC-Chennai",
        incorporationDate: "2019-10-02",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 10000000,
        paidUpCapital: 6400000,
        industry: "Data Science & AI Services (NIC 63112)",
        address: "Tidel Park, 4th Floor, Taramani, Chennai, Tamil Nadu 600113"
      },

      // --- Telangana Companies ---
      {
        cin: "L24230TG1984PLC004507",
        name: "Dr. Reddy's Laboratories Limited",
        formerNames: [],
        status: "Active",
        state: "Telangana",
        roc: "ROC-Hyderabad",
        incorporationDate: "1984-02-24",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 1450000000,
        paidUpCapital: 834000000,
        industry: "Pharmaceutical Manufacturing (NIC 21001)",
        address: "8-2-337, Road No. 3, Banjara Hills, Hyderabad, Telangana 500034"
      },
      {
        cin: "U72200TG2018PTC126490",
        name: "Deccan Cloud Systems Private Limited",
        formerNames: [],
        status: "Active",
        state: "Telangana",
        roc: "ROC-Hyderabad",
        incorporationDate: "2018-07-16",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 20000000,
        paidUpCapital: 14500000,
        industry: "Data Hosting & Cloud Services (NIC 63111)",
        address: "HITEC City, Madhapur, Hyderabad, Telangana 500081"
      },
      {
        cin: "U24110TG2009PTC064212",
        name: "Telangana BioSynth Private Limited",
        formerNames: [],
        status: "Under Liquidation",
        state: "Telangana",
        roc: "ROC-Hyderabad",
        incorporationDate: "2009-03-30",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 30000000,
        paidUpCapital: 22000000,
        industry: "Specialty Chemicals & Biotech (NIC 20119)",
        address: "IDA Jeedimetla, Phase II, Hyderabad, Telangana 500055"
      },

      // --- Similar-name pair 4: Meridian Logistics ---
      {
        cin: "U63090HR2015PTC056781",
        name: "Meridian Logistics Private Limited",
        formerNames: [],
        status: "Active",
        state: "Haryana",
        roc: "ROC-Delhi",
        incorporationDate: "2015-10-12",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 40000000,
        paidUpCapital: 28000000,
        industry: "Freight Forwarding & Supply Chain (NIC 52291)",
        address: "Plot 88, Udyog Vihar Phase IV, Gurugram, Haryana 122015"
      },
      {
        cin: "U63030WB2013PTC194022",
        name: "Meridian Logistics India Private Limited",
        formerNames: ["EastPort Cargo Movers Pvt Ltd"],
        status: "Strike Off",
        state: "West Bengal",
        roc: "ROC-Kolkata",
        incorporationDate: "2013-02-28",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 10000000,
        paidUpCapital: 4500000,
        industry: "Port Handling & Warehousing (NIC 52109)",
        address: "22, Camac Street, Park Street Area, Kolkata, West Bengal 700016"
      },

      // --- Delhi & Haryana Companies ---
      {
        cin: "L74899DL1992PLC051477",
        name: "Zomato Limited",
        formerNames: ["Zomato Media Private Limited", "DC Foodiebay Online Services Private Limited"],
        status: "Active",
        state: "Delhi",
        roc: "ROC-Delhi",
        incorporationDate: "2010-01-18",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 10000000000,
        paidUpCapital: 8820000000,
        industry: "Online Food Delivery & Marketplace (NIC 63122)",
        address: "Ground Floor, 12A, 94 Meghdoot, Nehru Place, New Delhi, Delhi 110019"
      },
      {
        cin: "U72900HR2017PTC070319",
        name: "Policybazaar Insurance Brokers Private Limited",
        formerNames: [],
        status: "Active",
        state: "Haryana",
        roc: "ROC-Delhi",
        incorporationDate: "2014-06-11",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 500000000,
        paidUpCapital: 360000000,
        industry: "Digital Insurance Broking (NIC 66220)",
        address: "Plot No. 119, Sector 44, Gurugram, Haryana 122001"
      },
      {
        cin: "U51909DL2008PTC182901",
        name: "Capital Trade Ventures Private Limited",
        formerNames: [],
        status: "Dormant",
        state: "Delhi",
        roc: "ROC-Delhi",
        incorporationDate: "2008-09-05",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 2500000,
        paidUpCapital: 1000000,
        industry: "Wholesale Trading & Distribution (NIC 46909)",
        address: "405, Barakhamba Road, Connaught Place, New Delhi, Delhi 110001"
      },

      // --- Uttar Pradesh Companies ---
      {
        cin: "U72200UP2010PTC041298",
        name: "One97 Communications Limited",
        formerNames: [],
        status: "Active",
        state: "Uttar Pradesh",
        roc: "ROC-Kanpur",
        incorporationDate: "2000-12-22",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 1041000000,
        paidUpCapital: 635000000,
        industry: "Digital Payments & Financial Services (NIC 66190)",
        address: "Paytm Corporate Office, B-121, Sector 5, Noida, Uttar Pradesh 201301"
      },
      {
        cin: "U15400UP2016PTC084412",
        name: "Ganga Agro Foods Private Limited",
        formerNames: [],
        status: "Active",
        state: "Uttar Pradesh",
        roc: "ROC-Kanpur",
        incorporationDate: "2016-05-19",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 30000000,
        paidUpCapital: 19500000,
        industry: "Food Processing & Grain Milling (NIC 10611)",
        address: "Gomti Nagar Extension, Sector 6, Lucknow, Uttar Pradesh 226010"
      },
      {
        cin: "U28920UP2005PTC030117",
        name: "Noida Industrial Castings Private Limited",
        formerNames: [],
        status: "Amalgamated",
        state: "Uttar Pradesh",
        roc: "ROC-Kanpur",
        incorporationDate: "2005-08-11",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 15000000,
        paidUpCapital: 12000000,
        industry: "Metal Casting & Foundry (NIC 24319)",
        address: "Site B, Surajpur Industrial Area, Greater Noida, Uttar Pradesh 201306"
      },

      // --- Gujarat Companies ---
      {
        cin: "U72900GJ2021PTC124001",
        name: "Sabarmati FinServe Private Limited",
        formerNames: [],
        status: "Active",
        state: "Gujarat",
        roc: "ROC-Ahmedabad",
        incorporationDate: "2021-01-25",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 25000000,
        paidUpCapital: 15000000,
        industry: "NBFC & Micro-Lending Tech (NIC 64920)",
        address: "SG Highway, Prahlad Nagar, Ahmedabad, Gujarat 380015"
      },
      {
        cin: "U24230GJ2004PTC044510",
        name: "Narmada Life Sciences Private Limited",
        formerNames: [],
        status: "Amalgamated",
        state: "Gujarat",
        roc: "ROC-Ahmedabad",
        incorporationDate: "2004-03-17",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 40000000,
        paidUpCapital: 35000000,
        industry: "API & Bulk Drug Manufacturing (NIC 21002)",
        address: "GIDC Industrial Estate, Ankleshwar, Bharuch, Gujarat 393002"
      },

      // --- West Bengal Companies ---
      {
        cin: "L16005WB1910PLC001985",
        name: "ITC Limited",
        formerNames: ["Imperial Tobacco Company of India Limited"],
        status: "Active",
        state: "West Bengal",
        roc: "ROC-Kolkata",
        incorporationDate: "1910-08-24",
        companyClass: "Public",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 20000000000,
        paidUpCapital: 12480000000,
        industry: "FMCG, Hotels & Agri-Business (NIC 10799)",
        address: "Virginia House, 37 Jawaharlal Nehru Road, Kolkata, West Bengal 700071"
      },
      {
        cin: "U45200WB2014PTC201933",
        name: "Hooghly Infra Developers Private Limited",
        formerNames: [],
        status: "Under Liquidation",
        state: "West Bengal",
        roc: "ROC-Kolkata",
        incorporationDate: "2014-07-04",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 50000000,
        paidUpCapital: 38000000,
        industry: "Civil Construction & Real Estate (NIC 41001)",
        address: "Salt Lake Sector V, Bidhannagar, Kolkata, West Bengal 700091"
      },

      // --- Karnataka Extra Companies ---
      {
        cin: "U72200KA2014PTC075619",
        name: "Razorpays Software Private Limited",
        formerNames: [],
        status: "Active",
        state: "Karnataka",
        roc: "ROC-Bangalore",
        incorporationDate: "2014-08-22",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 300000000,
        paidUpCapital: 215000000,
        industry: "Payment Gateway & FinTech APIs (NIC 62011)",
        address: "1st Floor, SJR Cyber, Laskar Hosur Road, Adugodi, Bengaluru, Karnataka 560030"
      },
      {
        cin: "U72900KA2022PTC159210",
        name: "Kaveri Robotics Private Limited",
        formerNames: [],
        status: "Active",
        state: "Karnataka",
        roc: "ROC-Bangalore",
        incorporationDate: "2022-03-10",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 15000000,
        paidUpCapital: 9000000,
        industry: "Industrial Automation & Robotics (NIC 28299)",
        address: "Indiranagar 100 Feet Road, Bengaluru, Karnataka 560038"
      },
      {
        cin: "U67190KA2007PTC043881",
        name: "Deccan Capital Advisors Private Limited",
        formerNames: [],
        status: "Strike Off",
        state: "Karnataka",
        roc: "ROC-Bangalore",
        incorporationDate: "2007-11-01",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 5000000,
        paidUpCapital: 1000000,
        industry: "Investment Advisory (NIC 66190)",
        address: "MG Road, Ashok Nagar, Bengaluru, Karnataka 560001"
      },

      // --- Maharashtra Extra Companies ---
      {
        cin: "U72900MH2020PTC341122",
        name: "Sahyadri Cyber Defense Private Limited",
        formerNames: [],
        status: "Active",
        state: "Maharashtra",
        roc: "ROC-Mumbai",
        incorporationDate: "2020-06-29",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 20000000,
        paidUpCapital: 12500000,
        industry: "Cybersecurity & Compliance (NIC 62099)",
        address: "Bandra Kurla Complex, G Block, Bandra East, Mumbai, Maharashtra 400051"
      },
      {
        cin: "U45201MH2011PTC219084",
        name: "Konkan Marine Works Private Limited",
        formerNames: [],
        status: "Dormant",
        state: "Maharashtra",
        roc: "ROC-Mumbai",
        incorporationDate: "2011-04-18",
        companyClass: "Private",
        category: "Company limited by Shares",
        subCategory: "Non-govt company",
        authorisedCapital: 10000000,
        paidUpCapital: 5000000,
        industry: "Marine Engineering & Dredging (NIC 42909)",
        address: "CBD Belapur, Sector 11, Navi Mumbai, Maharashtra 400614"
      }
    ];

    /**
     * =========================================================================
     * 2. APPLICATION STATE
     * =========================================================================
     */
    const state = {
      companies: [...SAMPLE_COMPANIES],
      datasetLabel: "Sample Dataset (36)",
      searchQuery: "",
      statusFilter: "ALL",
      stateFilter: "ALL",
      sortBy: "relevance",
      currentPage: 1,
      pageSize: 10,
      isLoading: false,
      simulatedError: false,
      activeCompany: null,
      lastResults: [],
      usedFuzzyFallback: false
    };

    let debounceTimer = null;

    /**
     * =========================================================================
     * 3. PURE JS FUZZY SEARCH ENGINE (Levenshtein + Token Similarity)
     * =========================================================================
     */
    function normalizeText(str) {
      return String(str || "")
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function levenshteinDistance(a, b) {
      if (a === b) return 0;
      if (!a.length) return b.length;
      if (!b.length) return a.length;

      const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
      for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

      for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
          const cost = a[j - 1] === b[i - 1] ? 0 : 1;
          matrix[i][j] = Math.min(
            matrix[i - 1][j] + 1,      // deletion
            matrix[i][j - 1] + 1,      // insertion
            matrix[i - 1][j - 1] + cost // substitution
          );
        }
      }
      return matrix[b.length][a.length];
    }

    function wordSimilarity(a, b) {
      const maxLen = Math.max(a.length, b.length);
      if (maxLen === 0) return 1;
      const dist = levenshteinDistance(a, b);
      return 1 - dist / maxLen;
    }

    /**
     * Scores a company against the raw query.
     * Returns { score, matchType: 'exact_cin' | 'cin' | 'exact_name' | 'name' | 'former_name' | 'fuzzy' | 'none', matchedFormerName: string | null }
     */
    function scoreCompany(company, rawQuery) {
      const q = rawQuery.trim().toLowerCase();
      if (!q) {
        return { score: 1, matchType: "all", matchedFormerName: null };
      }

      const normQ = normalizeText(q);
      const qTokens = normQ.split(" ").filter(Boolean);
      const cinLower = (company.cin || "").toLowerCase();
      const nameLower = (company.name || "").toLowerCase();
      const normName = normalizeText(company.name);
      const nameTokens = normName.split(" ").filter(Boolean);

      // 1. CIN Exact / Prefix / Substring match
      if (cinLower === q) return { score: 1000, matchType: "exact_cin", matchedFormerName: null };
      if (cinLower.startsWith(q)) return { score: 920, matchType: "cin", matchedFormerName: null };
      if (q.length >= 4 && cinLower.includes(q)) return { score: 860, matchType: "cin", matchedFormerName: null };

      // 2. Exact Company Name match
      if (normName === normQ) return { score: 900, matchType: "exact_name", matchedFormerName: null };
      if (normName.startsWith(normQ)) return { score: 840, matchType: "name", matchedFormerName: null };
      if (normName.includes(normQ)) return { score: 780, matchType: "name", matchedFormerName: null };

      // 3. Former / Previous Name match
      const formerNames = Array.isArray(company.formerNames) ? company.formerNames : [];
      for (const fn of formerNames) {
        const normFn = normalizeText(fn);
        if (normFn === normQ) return { score: 810, matchType: "former_name", matchedFormerName: fn };
        if (normFn.includes(normQ)) return { score: 740, matchType: "former_name", matchedFormerName: fn };
      }

      // 4. Token-based exact/prefix match on current name
      if (qTokens.length > 0) {
        const allInName = qTokens.every(qt => nameTokens.some(nt => nt.startsWith(qt)));
        if (allInName) return { score: 710, matchType: "name", matchedFormerName: null };

        for (const fn of formerNames) {
          const fnTokens = normalizeText(fn).split(" ").filter(Boolean);
          if (qTokens.every(qt => fnTokens.some(ft => ft.startsWith(qt)))) {
            return { score: 660, matchType: "former_name", matchedFormerName: fn };
          }
        }
      }

      // 5. Fuzzy matching (handles spelling mistakes like "Infosis", "Relaince", "Tatta", "Appex")
      let bestFuzzyScore = 0;
      let matchedFormerName = null;

      // Whole-token best fuzzy match on current name
      if (qTokens.length > 0 && nameTokens.length > 0) {
        let totalSim = 0;
        let strongHits = 0;
        for (const qt of qTokens) {
          let bestTokenSim = 0;
          for (const nt of nameTokens) {
            const sim = wordSimilarity(qt, nt);
            if (sim > bestTokenSim) bestTokenSim = sim;
          }
          totalSim += bestTokenSim;
          if (bestTokenSim >= 0.65) strongHits++;
        }
        const avgSim = totalSim / qTokens.length;
        if (avgSim >= 0.68 && strongHits >= Math.ceil(qTokens.length * 0.6)) {
          bestFuzzyScore = Math.round(avgSim * 600);
        }
      }

      // Fuzzy match on former names
      for (const fn of formerNames) {
        const fnTokens = normalizeText(fn).split(" ").filter(Boolean);
        if (!fnTokens.length || !qTokens.length) continue;
        let totalSim = 0;
        for (const qt of qTokens) {
          let bestTokenSim = 0;
          for (const ft of fnTokens) {
            const sim = wordSimilarity(qt, ft);
            if (sim > bestTokenSim) bestTokenSim = sim;
          }
          totalSim += bestTokenSim;
        }
        const avgSim = totalSim / qTokens.length;
        const candidateScore = Math.round(avgSim * 560);
        if (avgSim >= 0.72 && candidateScore > bestFuzzyScore) {
          bestFuzzyScore = candidateScore;
          matchedFormerName = fn;
        }
      }

      if (bestFuzzyScore >= 400) {
        return {
          score: bestFuzzyScore,
          matchType: matchedFormerName ? "former_name" : "fuzzy",
          matchedFormerName
        };
      }

      return { score: 0, matchType: "none", matchedFormerName: null };
    }

    /**
     * =========================================================================
     * 4. FORMATTING & UI HELPERS
     * =========================================================================
     */
    function formatINR(amount) {
      const num = Number(amount);
      if (!Number.isFinite(num) || num <= 0) return "Not Available";
      if (num >= 10000000) {
        return `₹${(num / 10000000).toFixed(num >= 1000000000 ? 1 : 2).replace(/\.00$/, "")} Cr`;
      }
      if (num >= 100000) {
        return `₹${(num / 100000).toFixed(2).replace(/\.00$/, "")} L`;
      }
      return `₹${num.toLocaleString("en-IN")}`;
    }

    function formatDate(dateStr) {
      if (!dateStr) return "N/A";
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    }

    function getIncorporationYear(dateStr) {
      if (!dateStr) return "—";
      const d = new Date(dateStr);
      return isNaN(d.getTime()) ? String(dateStr).slice(0, 4) : d.getFullYear();
    }

    function getCompanyAge(dateStr) {
      if (!dateStr) return "";
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return "";
      const years = Math.floor((Date.now() - d.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
      if (years < 1) return "Less than 1 year old";
      return `${years} year${years === 1 ? "" : "s"} old`;
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function highlightMatch(text, query) {
      const safeText = escapeHtml(text);
      const q = (query || "").trim();
      if (!q || q.length < 2) return safeText;
      const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      try {
        return safeText.replace(new RegExp(`(${escapedQ})`, "ig"), '<mark class="search-hl">$1</mark>');
      } catch {
        return safeText;
      }
    }

    function getStatusBadgeClasses(status) {
      const s = String(status || "").toLowerCase();
      if (s === "active") return "bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20";
      if (s.includes("strike")) return "bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20";
      if (s.includes("dormant")) return "bg-amber-50 text-amber-800 border-amber-200 ring-amber-500/20";
      if (s.includes("liquidat")) return "bg-orange-50 text-orange-800 border-orange-200 ring-orange-500/20";
      if (s.includes("amalgamat")) return "bg-indigo-50 text-indigo-700 border-indigo-200 ring-indigo-500/20";
      return "bg-slate-100 text-slate-700 border-slate-200 ring-slate-500/10";
    }

    function getStatusDotColor(status) {
      const s = String(status || "").toLowerCase();
      if (s === "active") return "bg-emerald-500";
      if (s.includes("strike")) return "bg-rose-500";
      if (s.includes("dormant")) return "bg-amber-500";
      if (s.includes("liquidat")) return "bg-orange-500";
      if (s.includes("amalgamat")) return "bg-indigo-500";
      return "bg-slate-400";
    }

    function showToast(message, type = "info") {
      const container = document.getElementById("toastContainer");
      const toast = document.createElement("div");
      const colorClass = type === "success"
        ? "bg-slate-900 text-white border-slate-800"
        : type === "error"
          ? "bg-rose-600 text-white border-rose-700"
          : "bg-slate-900 text-white border-slate-800";

      toast.className = `toast-enter pointer-events-auto px-4 py-2.5 rounded-xl border shadow-lg text-xs sm:text-sm font-medium flex items-center gap-2 ${colorClass}`;
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.2s ease";
        setTimeout(() => toast.remove(), 220);
      }, 2600);
    }

    /**
     * =========================================================================
     * 5. FILTERING, STATS & RENDERING
     * =========================================================================
     */
    function updateStatsAndFacets() {
      const companies = state.companies;
      const total = companies.length;
      const activeCount = companies.filter(c => String(c.status).toLowerCase() === "active").length;
      const renamedCount = companies.filter(c => Array.isArray(c.formerNames) && c.formerNames.length > 0).length;
      const statesSet = new Set(companies.map(c => c.state).filter(Boolean));
      const sortedStates = Array.from(statesSet).sort();

      // Update Hero Stats
      document.getElementById("statTotal").textContent = total.toLocaleString("en-IN");
      document.getElementById("statActive").textContent = activeCount.toLocaleString("en-IN");
      document.getElementById("statStates").textContent = sortedStates.length.toLocaleString("en-IN");
      document.getElementById("statRenamed").textContent = renamedCount.toLocaleString("en-IN");
      document.getElementById("datasetSourceBadge").innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ${escapeHtml(state.datasetLabel)}`;

      // Populate State dropdowns
      const stateOptions = `<option value="ALL">All States (${sortedStates.length})</option>` +
        sortedStates.map(st => `<option value="${escapeHtml(st)}" ${state.stateFilter === st ? "selected" : ""}>${escapeHtml(st)}</option>`).join("");
      document.getElementById("stateFilterDesktop").innerHTML = stateOptions;
      document.getElementById("stateFilterMobile").innerHTML = stateOptions;

      // Build Status counts
      const statusCounts = {};
      for (const c of companies) {
        const st = c.status || "Unknown";
        statusCounts[st] = (statusCounts[st] || 0) + 1;
      }
      const statusKeys = Object.keys(statusCounts).sort((a, b) => {
        if (a === "Active") return -1;
        if (b === "Active") return 1;
        return statusCounts[b] - statusCounts[a];
      });

      const renderStatusButtons = () => {
        const allBtn = `
          <button type="button" onclick="setStatusFilter('ALL')" class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${state.statusFilter === "ALL" ? "bg-slate-900 text-white font-medium" : "text-slate-700 hover:bg-slate-100"}">
            <span>All Statuses</span>
            <span class="text-xs tabular-nums ${state.statusFilter === "ALL" ? "text-slate-300" : "text-slate-400"}">${total}</span>
          </button>`;

        const items = statusKeys.map(st => {
          const isActive = state.statusFilter === st;
          return `
            <button type="button" onclick="setStatusFilter('${escapeHtml(st).replace(/'/g, "\\'")}')" class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? "bg-slate-900 text-white font-medium" : "text-slate-700 hover:bg-slate-100"}">
              <span class="flex items-center gap-2 truncate">
                <span class="w-2 h-2 rounded-full ${getStatusDotColor(st)} shrink-0"></span>
                <span class="truncate">${escapeHtml(st)}</span>
              </span>
              <span class="text-xs tabular-nums ${isActive ? "text-slate-300" : "text-slate-400"}">${statusCounts[st]}</span>
            </button>`;
        }).join("");

        return allBtn + items;
      };

      const html = renderStatusButtons();
      document.getElementById("statusFilterList").innerHTML = html;
      document.getElementById("statusFilterListMobile").innerHTML = html;
    }

    function computeResults() {
      const q = state.searchQuery.trim();
      let scored = [];
      let usedFuzzy = false;

      for (const company of state.companies) {
        if (state.statusFilter !== "ALL" && company.status !== state.statusFilter) continue;
        if (state.stateFilter !== "ALL" && company.state !== state.stateFilter) continue;

        const match = scoreCompany(company, q);
        if (match.score > 0) {
          if (match.matchType === "fuzzy") usedFuzzy = true;
          scored.push({ company, ...match });
        }
      }

      // Sorting
      scored.sort((a, b) => {
        if (state.sortBy === "relevance") {
          if (q && b.score !== a.score) return b.score - a.score;
          return a.company.name.localeCompare(b.company.name);
        }
        if (state.sortBy === "name_asc") {
          return a.company.name.localeCompare(b.company.name);
        }
        if (state.sortBy === "date_desc") {
          return new Date(b.company.incorporationDate || 0) - new Date(a.company.incorporationDate || 0);
        }
        if (state.sortBy === "date_asc") {
          return new Date(a.company.incorporationDate || 0) - new Date(b.company.incorporationDate || 0);
        }
        if (state.sortBy === "capital_desc") {
          return (Number(b.company.paidUpCapital) || 0) - (Number(a.company.paidUpCapital) || 0);
        }
        return 0;
      });

      state.lastResults = scored;
      state.usedFuzzyFallback = usedFuzzy && Boolean(q);
    }

    function renderActiveFilterChips() {
      const bar = document.getElementById("activeFiltersBar");
      const sidebarClear = document.getElementById("sidebarClearBtn");
      const mobileBadge = document.getElementById("mobileFilterCount");

      const chips = [];
      let filterCount = 0;

      if (state.statusFilter !== "ALL") {
        filterCount++;
        chips.push(`
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-800 border border-brand-200">
            Status: ${escapeHtml(state.statusFilter)}
            <button type="button" onclick="setStatusFilter('ALL')" class="hover:text-brand-950" aria-label="Remove status filter">×</button>
          </span>`);
      }

      if (state.stateFilter !== "ALL") {
        filterCount++;
        chips.push(`
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-800 border border-brand-200">
            State: ${escapeHtml(state.stateFilter)}
            <button type="button" onclick="setStateFilter('ALL')" class="hover:text-brand-950" aria-label="Remove state filter">×</button>
          </span>`);
      }

      if (chips.length > 0) {
        bar.innerHTML = chips.join("") + `
          <button type="button" onclick="clearAllFilters()" class="text-xs font-medium text-slate-500 hover:text-slate-800 underline underline-offset-2 ml-1">
            Clear all
          </button>`;
        bar.classList.remove("hidden");
        bar.classList.add("flex");
        sidebarClear.classList.remove("hidden");
        mobileBadge.textContent = String(filterCount);
        mobileBadge.classList.remove("hidden");
      } else {
        bar.classList.add("hidden");
        bar.classList.remove("flex");
        sidebarClear.classList.add("hidden");
        mobileBadge.classList.add("hidden");
      }
    }

    function renderResults() {
      const errorBanner = document.getElementById("errorBanner");
      const skeleton = document.getElementById("loadingSkeleton");
      const list = document.getElementById("resultsList");
      const empty = document.getElementById("emptyState");
      const paginationBar = document.getElementById("paginationBar");
      const summary = document.getElementById("resultsSummary");
      const fuzzyHint = document.getElementById("fuzzyHint");
      const fuzzyHintText = document.getElementById("fuzzyHintText");

      renderActiveFilterChips();

      // Error State
      if (state.simulatedError) {
        errorBanner.classList.remove("hidden");
        skeleton.classList.add("hidden");
        list.innerHTML = "";
        empty.classList.add("hidden");
        paginationBar.classList.add("hidden");
        summary.innerHTML = `<span class="text-rose-600 font-medium">Search paused due to error</span>`;
        fuzzyHint.classList.add("hidden");
        return;
      }
      errorBanner.classList.add("hidden");

      // Loading State
      if (state.isLoading) {
        skeleton.classList.remove("hidden");
        list.innerHTML = "";
        empty.classList.add("hidden");
        paginationBar.classList.add("hidden");
        return;
      }
      skeleton.classList.add("hidden");

      computeResults();
      const totalMatches = state.lastResults.length;

      // Empty State
      if (totalMatches === 0) {
        list.innerHTML = "";
        empty.classList.remove("hidden");
        paginationBar.classList.add("hidden");
        summary.innerHTML = `Showing <span class="font-semibold text-slate-900">0</span> companies`;
        fuzzyHint.classList.add("hidden");
        const q = state.searchQuery.trim();
        document.getElementById("emptyStateSubtitle").textContent = q
          ? `We couldn't find any company matching "${q}" with your current filters.`
          : "No companies match the selected state and status filters.";
        return;
      }

      empty.classList.add("hidden");

      // Fuzzy match hint
      if (state.usedFuzzyFallback) {
        fuzzyHintText.textContent = `Showing close matches for "${state.searchQuery.trim()}" (typo tolerance active)`;
        fuzzyHint.classList.remove("hidden");
      } else {
        fuzzyHint.classList.add("hidden");
      }

      // Pagination math
      const totalPages = Math.max(1, Math.ceil(totalMatches / state.pageSize));
      if (state.currentPage > totalPages) state.currentPage = totalPages;
      const startIdx = (state.currentPage - 1) * state.pageSize;
      const endIdx = Math.min(startIdx + state.pageSize, totalMatches);
      const pageItems = state.lastResults.slice(startIdx, endIdx);

      summary.innerHTML = `Showing <span class="font-semibold text-slate-900 tabular-nums">${startIdx + 1}–${endIdx}</span> of <span class="font-semibold text-slate-900 tabular-nums">${totalMatches}</span> ${totalMatches === 1 ? "company" : "companies"}`;

      // Render Cards
      list.innerHTML = pageItems.map(item => {
        const c = item.company;
        const badgeCls = getStatusBadgeClasses(c.status);
        const dotCls = getStatusDotColor(c.status);
        const formerList = Array.isArray(c.formerNames) ? c.formerNames : [];
        const showFormer = item.matchedFormerName || (formerList.length > 0 ? formerList[0] : null);
        const isFormerMatch = item.matchType === "former_name";

        return `
          <article
            onclick="openDetailDrawer('${escapeHtml(c.cin).replace(/'/g, "\\'")}')"
            tabindex="0"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetailDrawer('${escapeHtml(c.cin).replace(/'/g, "\\'")}');}"
            class="group bg-white border border-slate-200 hover:border-brand-400 rounded-2xl p-4 sm:p-5 shadow-card hover:shadow-card-hover cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          >
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <h3 class="text-[15px] sm:text-base font-semibold text-slate-900 group-hover:text-brand-700 transition-colors leading-snug">
                    ${highlightMatch(c.name, state.searchQuery)}
                  </h3>
                  ${item.matchType === "fuzzy" ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">Close match</span>` : ""}
                </div>

                <!-- CIN & Former Name -->
                <div class="mt-1.5 flex items-center gap-2 flex-wrap">
                  <span class="font-mono text-xs font-medium text-slate-600 bg-slate-100/90 px-2 py-0.5 rounded border border-slate-200/80">
                    ${highlightMatch(c.cin, state.searchQuery)}
                  </span>
                  ${showFormer ? `
                    <span class="inline-flex items-center gap-1 text-xs ${isFormerMatch ? "bg-brand-50 text-brand-800 border-brand-200 font-medium" : "bg-slate-50 text-slate-600 border-slate-200"} px-2 py-0.5 rounded border">
                      <svg class="w-3 h-3 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                      </svg>
                      <span class="truncate max-w-[260px] sm:max-w-xs">Formerly: ${highlightMatch(showFormer, state.searchQuery)}</span>
                    </span>` : ""}
                </div>
              </div>

              <!-- Status Badge -->
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${badgeCls} shrink-0 self-start">
                <span class="w-1.5 h-1.5 rounded-full ${dotCls}"></span>
                ${escapeHtml(c.status)}
              </span>
            </div>

            <!-- Disambiguation Metadata Grid -->
            <div class="mt-4 pt-3.5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <p class="text-slate-400 font-medium">State / ROC</p>
                <p class="mt-0.5 font-medium text-slate-800 truncate">${escapeHtml(c.state)} <span class="text-slate-400 font-normal">· ${escapeHtml((c.roc || "").replace("ROC-", ""))}</span></p>
              </div>
              <div>
                <p class="text-slate-400 font-medium">Incorporated</p>
                <p class="mt-0.5 font-medium text-slate-800 tabular-nums">${getIncorporationYear(c.incorporationDate)} <span class="text-slate-400 font-normal">· ${escapeHtml(c.companyClass || "—")}</span></p>
              </div>
              <div>
                <p class="text-slate-400 font-medium">Paid-up Capital</p>
                <p class="mt-0.5 font-medium text-slate-800 tabular-nums">${formatINR(c.paidUpCapital)}</p>
              </div>
              <div>
                <p class="text-slate-400 font-medium">Industry</p>
                <p class="mt-0.5 font-medium text-slate-800 truncate" title="${escapeHtml(c.industry)}">${escapeHtml((c.industry || "Not specified").split("(")[0].trim())}</p>
              </div>
            </div>
          </article>
        `;
      }).join("");

      // Render Pagination
      if (totalPages > 1) {
        paginationBar.classList.remove("hidden");
        document.getElementById("paginationInfo").textContent = `Page ${state.currentPage} of ${totalPages}`;
        let btns = `
          <button type="button" onclick="goToPage(${state.currentPage - 1})" ${state.currentPage === 1 ? "disabled" : ""} class="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
            Prev
          </button>`;

        const maxVisible = 5;
        let startP = Math.max(1, state.currentPage - 2);
        let endP = Math.min(totalPages, startP + maxVisible - 1);
        if (endP - startP < maxVisible - 1) startP = Math.max(1, endP - maxVisible + 1);

        for (let p = startP; p <= endP; p++) {
          const active = p === state.currentPage;
          btns += `
            <button type="button" onclick="goToPage(${p})" class="w-8 h-8 rounded-lg text-xs font-semibold tabular-nums transition-colors ${active ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}">
              ${p}
            </button>`;
        }

        btns += `
          <button type="button" onclick="goToPage(${state.currentPage + 1})" ${state.currentPage === totalPages ? "disabled" : ""} class="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
            Next
          </button>`;

        document.getElementById("paginationControls").innerHTML = btns;
      } else {
        paginationBar.classList.add("hidden");
      }
    }

    /**
     * =========================================================================
     * 6. INTERACTION HANDLERS
     * =========================================================================
     */
    function triggerSearchWithLatency() {
      state.isLoading = true;
      document.getElementById("searchIcon").classList.add("hidden");
      document.getElementById("searchSpinner").classList.remove("hidden");
      renderResults();

      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        state.isLoading = false;
        document.getElementById("searchIcon").classList.remove("hidden");
        document.getElementById("searchSpinner").classList.add("hidden");
        renderResults();
      }, 180);
    }

    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      state.currentPage = 1;
      document.getElementById("clearSearchBtn").classList.toggle("hidden", !state.searchQuery.length);
      triggerSearchWithLatency();
    });

    function clearSearchInput() {
      const input = document.getElementById("searchInput");
      input.value = "";
      state.searchQuery = "";
      state.currentPage = 1;
      document.getElementById("clearSearchBtn").classList.add("hidden");
      input.focus();
      renderResults();
    }

    function applyExampleSearch(text) {
      const input = document.getElementById("searchInput");
      input.value = text;
      state.searchQuery = text;
      state.statusFilter = "ALL";
      state.stateFilter = "ALL";
      state.simulatedError = false;
      state.currentPage = 1;
      document.getElementById("clearSearchBtn").classList.remove("hidden");
      updateStatsAndFacets();
      triggerSearchWithLatency();
      input.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function setStatusFilter(status) {
      state.statusFilter = status;
      state.currentPage = 1;
      updateStatsAndFacets();
      renderResults();
    }

    function setStateFilter(st) {
      state.stateFilter = st;
      state.currentPage = 1;
      document.getElementById("stateFilterDesktop").value = st;
      document.getElementById("stateFilterMobile").value = st;
      renderResults();
    }

    function setSort(sortVal) {
      state.sortBy = sortVal;
      document.getElementById("sortSelectDesktop").value = sortVal;
      document.getElementById("sortSelectMobile").value = sortVal;
      renderResults();
    }

    function clearAllFilters() {
      state.searchQuery = "";
      state.statusFilter = "ALL";
      state.stateFilter = "ALL";
      state.sortBy = "relevance";
      state.currentPage = 1;
      state.simulatedError = false;
      document.getElementById("searchInput").value = "";
      document.getElementById("clearSearchBtn").classList.add("hidden");
      document.getElementById("sortSelectDesktop").value = "relevance";
      document.getElementById("sortSelectMobile").value = "relevance";
      updateStatsAndFacets();
      renderResults();
    }

    function goToPage(page) {
      state.currentPage = page;
      renderResults();
      window.scrollTo({ top: 240, behavior: "smooth" });
    }

    function toggleSimulatedError() {
      state.simulatedError = !state.simulatedError;
      renderResults();
    }

    function retryFromError() {
      state.simulatedError = false;
      triggerSearchWithLatency();
      showToast("Connection restored. Results updated.", "success");
    }

    function resetAllAndScrollTop(e) {
      e.preventDefault();
      clearAllFilters();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Keyboard Shortcuts: '/' or Cmd+K / Ctrl+K to focus search, 'Esc' to close drawers
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if ((e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        document.getElementById("searchInput").focus();
      } else if (e.key === "Escape") {
        closeDetailDrawer();
        closeMobileFilterDrawer();
        closeImportModal();
      }
    });

    /**
     * =========================================================================
     * 7. COMPANY DETAIL SLIDE-OVER DRAWER
     * =========================================================================
     */
    function openDetailDrawer(cin) {
      const company = state.companies.find(c => c.cin === cin);
      if (!company) return;
      state.activeCompany = company;

      document.getElementById("drawerTitle").textContent = company.name;
      document.getElementById("drawerCin").textContent = company.cin;
      document.getElementById("copyCinLabel").textContent = "Copy CIN";
      document.getElementById("drawerStatusWrap").innerHTML = `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeClasses(company.status)}">
          <span class="w-1.5 h-1.5 rounded-full ${getStatusDotColor(company.status)}"></span>
          ${escapeHtml(company.status)}
        </span>`;

      const authCap = Number(company.authorisedCapital) || 0;
      const paidCap = Number(company.paidUpCapital) || 0;
      const ratioPct = authCap > 0 ? Math.min(100, Math.round((paidCap / authCap) * 100)) : 0;
      const formerNames = Array.isArray(company.formerNames) ? company.formerNames : [];

      document.getElementById("drawerBody").innerHTML = `
        <!-- Previous Name History -->
        ${formerNames.length > 0 ? `
          <div class="p-4 rounded-xl bg-brand-50/70 border border-brand-200/80">
            <h3 class="text-xs font-semibold text-brand-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5 text-brand-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              Previous Name History
            </h3>
            <ul class="space-y-1">
              ${formerNames.map(fn => `<li class="text-sm text-brand-900 font-medium">${escapeHtml(fn)}</li>`).join("")}
            </ul>
          </div>` : ""}

        <!-- Registration Details -->
        <div>
          <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Registration Details</h3>
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <dt class="text-[11px] font-medium text-slate-500">Registrar of Companies (ROC)</dt>
              <dd class="mt-0.5 text-sm font-semibold text-slate-900">${escapeHtml(company.roc || "—")}</dd>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <dt class="text-[11px] font-medium text-slate-500">Date of Incorporation</dt>
              <dd class="mt-0.5 text-sm font-semibold text-slate-900">${formatDate(company.incorporationDate)} <span class="text-xs font-normal text-slate-500">(${getCompanyAge(company.incorporationDate)})</span></dd>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <dt class="text-[11px] font-medium text-slate-500">Company Class</dt>
              <dd class="mt-0.5 text-sm font-semibold text-slate-900">${escapeHtml(company.companyClass || "—")}</dd>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <dt class="text-[11px] font-medium text-slate-500">State / Jurisdiction</dt>
              <dd class="mt-0.5 text-sm font-semibold text-slate-900">${escapeHtml(company.state || "—")}</dd>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/70 sm:col-span-2">
              <dt class="text-[11px] font-medium text-slate-500">Category &amp; Sub-Category</dt>
              <dd class="mt-0.5 text-sm font-semibold text-slate-900">${escapeHtml(company.category || "Company limited by Shares")} · <span class="font-normal text-slate-600">${escapeHtml(company.subCategory || "Non-govt company")}</span></dd>
            </div>
          </dl>
        </div>

        <!-- Capital Structure -->
        <div>
          <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Capital Structure</h3>
          <div class="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-[11px] font-medium text-slate-500">Authorised Capital</p>
                <p class="mt-0.5 text-base font-bold text-slate-900 tabular-nums">${formatINR(authCap)}</p>
              </div>
              <div>
                <p class="text-[11px] font-medium text-slate-500">Paid-up Capital</p>
                <p class="mt-0.5 text-base font-bold text-brand-700 tabular-nums">${formatINR(paidCap)}</p>
              </div>
            </div>
            ${authCap > 0 ? `
              <div>
                <div class="flex justify-between text-[11px] text-slate-500 mb-1">
                  <span>Paid-up ratio</span>
                  <span class="font-semibold text-slate-700 tabular-nums">${ratioPct}%</span>
                </div>
                <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full bg-brand-600 rounded-full" style="width: ${ratioPct}%"></div>
                </div>
              </div>` : ""}
          </div>
        </div>

        <!-- Industry & Registered Office -->
        <div class="space-y-4">
          <div>
            <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Industry / NIC Classification</h3>
            <p class="text-sm text-slate-800 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5 leading-relaxed">${escapeHtml(company.industry || "Not available")}</p>
          </div>
          <div>
            <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Registered Office Address</h3>
            <p class="text-sm text-slate-800 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5 leading-relaxed">${escapeHtml(company.address || "Address not available")}</p>
          </div>
        </div>
      `;

      const drawer = document.getElementById("detailDrawer");
      drawer.classList.remove("hidden");
      requestAnimationFrame(() => {
        drawer.querySelector(".drawer-backdrop").classList.remove("opacity-0");
        drawer.querySelector(".drawer-panel").classList.remove("translate-x-full");
      });
      document.body.classList.add("overflow-hidden");
    }

    function closeDetailDrawer() {
      const drawer = document.getElementById("detailDrawer");
      if (drawer.classList.contains("hidden")) return;
      drawer.querySelector(".drawer-backdrop").classList.add("opacity-0");
      drawer.querySelector(".drawer-panel").classList.add("translate-x-full");
      setTimeout(() => {
        drawer.classList.add("hidden");
        document.body.classList.remove("overflow-hidden");
      }, 260);
    }

    function copyCurrentCin() {
      if (!state.activeCompany?.cin) return;
      const cin = state.activeCompany.cin;
      const temp = document.createElement("textarea");
      temp.value = cin;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      document.getElementById("copyCinLabel").textContent = "Copied!";
      showToast(`Copied CIN: ${cin}`, "success");
      setTimeout(() => {
        const lbl = document.getElementById("copyCinLabel");
        if (lbl) lbl.textContent = "Copy CIN";
      }, 1800);
    }

    // Mobile Filter Drawer
    function openMobileFilterDrawer() {
      const drawer = document.getElementById("mobileFilterDrawer");
      drawer.classList.remove("hidden");
      requestAnimationFrame(() => {
        drawer.querySelector(".drawer-backdrop").classList.remove("opacity-0");
        drawer.querySelector(".drawer-panel").classList.remove("translate-x-full");
      });
      document.body.classList.add("overflow-hidden");
    }

    function closeMobileFilterDrawer() {
      const drawer = document.getElementById("mobileFilterDrawer");
      if (drawer.classList.contains("hidden")) return;
      drawer.querySelector(".drawer-backdrop").classList.add("opacity-0");
      drawer.querySelector(".drawer-panel").classList.add("translate-x-full");
      setTimeout(() => {
        drawer.classList.add("hidden");
        document.body.classList.remove("overflow-hidden");
      }, 260);
    }

    /**
     * =========================================================================
     * 8. CSV / JSON DATASET IMPORTER (for FileSure's ~600-company dataset)
     * =========================================================================
     */
    function openImportModal() {
      document.getElementById("importErrorBox").classList.add("hidden");
      document.getElementById("importSuccessBox").classList.add("hidden");
      document.getElementById("importModal").classList.remove("hidden");
    }

    function closeImportModal() {
      document.getElementById("importModal").classList.add("hidden");
    }

    function parseCsvText(text) {
      const rows = [];
      let row = [];
      let cell = "";
      let inQuotes = false;

      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const next = text[i + 1];
        if (ch === '"' && inQuotes && next === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = !inQuotes;
        } else if (ch === "," && !inQuotes) {
          row.push(cell.trim());
          cell = "";
        } else if ((ch === "\n" || ch === "\r") && !inQuotes) {
          if (ch === "\r" && next === "\n") i++;
          row.push(cell.trim());
          if (row.some(Boolean)) rows.push(row);
          row = [];
          cell = "";
        } else {
          cell += ch;
        }
      }
      if (cell.length > 0 || row.length > 0) {
        row.push(cell.trim());
        if (row.some(Boolean)) rows.push(row);
      }

      if (rows.length < 2) throw new Error("CSV file must contain a header row and at least one company record.");
      const headers = rows[0].map(h => h.toLowerCase().trim());
      return rows.slice(1).map(r => {
        const obj = {};
        headers.forEach((h, idx) => { obj[h] = r[idx] || ""; });
        return obj;
      });
    }

    function mapImportedRecord(raw, idx) {
      const pick = (keys) => {
        for (const k of keys) {
          for (const objKey of Object.keys(raw)) {
            if (objKey.toLowerCase().replace(/[^a-z0-9]/g, "") === k) {
              const val = raw[objKey];
              if (val !== undefined && val !== null && String(val).trim() !== "") return String(val).trim();
            }
          }
        }
        return "";
      };

      const name = pick(["name", "companyname", "entityname", "legalname"]);
      if (!name) return null;

      const cin = pick(["cin", "registrationnumber", "regno", "llpin"]) || `IMP${String(idx + 1).padStart(6, "0")}`;
      const formerRaw = pick(["formernames", "formername", "previousname", "previousnames", "oldname"]);
      let formerNames = [];
      if (Array.isArray(raw.formerNames)) formerNames = raw.formerNames;
      else if (formerRaw) formerNames = formerRaw.split(/[;|]/).map(s => s.trim()).filter(Boolean);

      return {
        cin,
        name,
        formerNames,
        status: pick(["status", "companystatus"]) || "Active",
        state: pick(["state", "registeredstate"]) || "Not Specified",
        roc: pick(["roc", "registrar", "rocname"]) || "ROC",
        incorporationDate: pick(["incorporationdate", "dateofincorporation", "doi", "incdate"]) || "",
        companyClass: pick(["companyclass", "class"]) || "Private",
        category: pick(["category", "companycategory"]) || "Company limited by Shares",
        subCategory: pick(["subcategory", "companysubcategory"]) || "Non-govt company",
        authorisedCapital: Number(String(pick(["authorisedcapital", "authorizedcapital"])).replace(/[^0-9.]/g, "")) || 0,
        paidUpCapital: Number(String(pick(["paidupcapital", "paidup"])).replace(/[^0-9.]/g, "")) || 0,
        industry: pick(["industry", "nic", "nicdescription", "principalbusinessactivity"]) || "General Business Activity",
        address: pick(["address", "registeredofficeaddress", "registeredaddress"]) || "Address not provided"
      };
    }

    function handleDatasetFileUpload(event) {
      const file = event.target.files?.[0];
      if (!file) return;

      const errBox = document.getElementById("importErrorBox");
      const errText = document.getElementById("importErrorText");
      const okBox = document.getElementById("importSuccessBox");
      const okText = document.getElementById("importSuccessText");
      errBox.classList.add("hidden");
      okBox.classList.add("hidden");

      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = String(e.target.result || "").trim();
          if (!content) throw new Error("The selected file is empty.");

          let rawList = [];
          if (file.name.toLowerCase().endsWith(".json")) {
            const parsed = JSON.parse(content);
            rawList = Array.isArray(parsed) ? parsed : (parsed.data || parsed.companies || []);
            if (!Array.isArray(rawList) || rawList.length === 0) {
              throw new Error("JSON must be an array of company objects (or contain a 'companies'/'data' array).");
            }
          } else {
            rawList = parseCsvText(content);
          }

          const mapped = rawList.map(mapImportedRecord).filter(Boolean);
          if (mapped.length === 0) {
            throw new Error("No valid company rows found. Make sure your file has a 'name' or 'company_name' column.");
          }

          state.companies = mapped;
          state.datasetLabel = `${file.name} (${mapped.length})`;
          clearAllFilters();
          okText.textContent = `Successfully loaded ${mapped.length.toLocaleString("en-IN")} companies from ${file.name}.`;
          okBox.classList.remove("hidden");
          showToast(`Loaded ${mapped.length} companies from ${file.name}`, "success");
        } catch (err) {
          errText.textContent = err.message || "Could not parse the selected file.";
          errBox.classList.remove("hidden");
        } finally {
          event.target.value = "";
        }
      };
      reader.onerror = () => {
        errText.textContent = "Failed to read the file. Please try again.";
        errBox.classList.remove("hidden");
      };
      reader.readAsText(file);
    }

    function restoreSampleDataset() {
      state.companies = [...SAMPLE_COMPANIES];
      state.datasetLabel = "Sample Dataset (36)";
      clearAllFilters();
      closeImportModal();
      showToast("Restored built-in sample dataset (36 companies).", "info");
    }

    // Initial render
    updateStatsAndFacets();
    renderResults();
  </script>
</body>
</html>
```

I have created the complete, self-contained **FileSure Directory** web application inside `index.html`. 

### Key Highlights Included:
- **Fuzzy Search & Former Name Matching**: Pure JavaScript token + Levenshtein similarity engine handles spelling mistakes (e.g., *Infosis*, *Relaince*), exact/partial CIN lookups, and previous company names with highlighted matches and a subtle close-match hint.
- **Disambiguation-First Cards**: Immediately surfaces CIN, Status badge, State & ROC, Incorporation Year, Company Class, Paid-up Capital, Industry, and `Formerly:` tags so similar companies (like *Apex Technologies* in Maharashtra vs Karnataka) are easy to tell apart.
- **Live CSV / JSON Dataset Importer**: Click **Import Dataset** in the top-right header to load FileSure's actual ~600-company dataset directly in the browser with flexible column mapping and clear validation errors.
- **Company Detail Slide-Over Drawer**: Displays full MCA-style profile including one-click CIN copy, Previous Name History, Registration Details, Authorised vs Paid-up Capital progress bar, Industry/NIC, and Registered Office Address.
- **Responsive Design, Filters, Sorting, Error Recovery & Pagination**: Works smoothly across laptops and mobile phones (with a dedicated mobile filter drawer, skeleton loading states, simulated error recovery UI, and keyboard shortcuts `/` or `Cmd+K`).

## User:

> 12/27/2026 13:48:14

I want you to work with the actual CSV file provided by FileSure. Do not create fake company information or use random sample data when the original dataset is available.

Please help me choose a suitable technology and explain why it is a good choice. I am comfortable learning technologies, but I want to understand the project instead of blindly copying code.

Let's build the project step by step. First, inspect the CSV file and understand its columns. Then plan the website design, backend, search logic and overall architecture.

## Gemini:

> 12/27/2026 13:48:14 · Helium

That is the exact right engineering mindset—working directly with the real CSV file and understanding every architectural choice will help you explain and defend your work in the interview.

### Step 1: Share the CSV File
I don't have access to the FileSure CSV file yet. To inspect the real columns and data quality without guessing, **upload the CSV file** directly in the chat, or paste:
1. The exact header row
2. The first 3–5 rows of data
3. Any quirks you've already noticed (missing values, multi-line addresses, comma-separated previous names, weird date formats)

Once I see the real data, we'll analyze every column, note missing or inconsistent values, and design the exact data-cleaning pipeline around it.

---

### Step 2: Recommended Tech Stack (and Why)

For a ~600-row company search directory that needs to feel like a real product, here is a clean, modern stack that is easy to understand, quick to deploy, and impressive to interviewers:

| Layer | Recommended Choice | Why It Fits This Project |
| :--- | :--- | :--- |
| **Frontend** | **React 19 + Vite + Tailwind CSS** | Vite provides fast development and optimized builds for single-page apps, while React makes managing interdependent UI state (search query, filters, loading states, detail drawer) straightforward without extra framework overhead. |
| **Backend** | **Python + FastAPI** | A lightweight REST API cleanly separates data handling from UI (which also fits a multi-language architecture well). FastAPI gives you automatic OpenAPI/Swagger docs, request validation, and easy CSV parsing with `pandas` or Python's built-in `csv` module. |
| **Fuzzy Search** | **Backend: `RapidFuzz` (or `Fuse.js` on frontend)** | For 600 companies, running weighted fuzzy matching in Python with `RapidFuzz` (checking exact CIN first, then company name, then previous names) is fast (under a few milliseconds) and lets you explain scoring logic clearly during the interview. |
| **Data Storage** | **In-memory loaded from CSV (or SQLite)** | Loading 600 rows into memory at startup avoids unnecessary database setup while keeping queries instant. You can mention SQLite/PostgreSQL in your README as the natural next step for scaling to millions of MCA records. |

*Alternative if you want zero backend deployment hassle:* You can keep it **pure frontend (React + Vite + `Fuse.js`)** where the cleaned JSON from FileSure's CSV is bundled statically and deployed on Vercel/Netlify in seconds. We can decide which path suits your timeline and interview goals once we inspect the CSV.

---

### How We'll Build This Together
1. **Inspect the CSV** (columns, types, dirty/missing data, duplicate names, previous names).
2. **Design the architecture & UI** (exact search scoring rules, API endpoints, card/drawer layout for disambiguation).
3. **Build step by step** (data cleaning script → search backend → React frontend → responsive polish).
4. **Prepare for the interview** (clean README, edge-case testing, talking points).

Go ahead and **upload the CSV file** (or paste the header + a few sample rows) and let's start Step 1!

If you'd like to preview how a modern React + Vite frontend connects to a FastAPI backend before we start coding, check out [FastAPI + React Project Setup with UV & Vite](https://www.youtube.com/watch?v=5R8MiQ8DKK4) — it walks through setting up the two layers cleanly so you can see how the pieces talk to each other.

<FollowUp label="Want to start with inspecting the CSV right after you share it?" query="Here are the headers and sample rows from FileSure's CSV file — let's inspect the columns and plan the cleaning and architecture."/>

## User:

> 12/27/2026 13:48:50

- companies.csv (text/csv)

## Gemini:

> 12/27/2026 13:48:50 · Helium

```python?code_reference&code_event_index=2
import pandas as pd

df = pd.read_csv('companies.csv')
print("Shape:", df.shape)
print("\nColumns:")
for i, col in enumerate(df.columns):
    print(f"  {i+1}. {col!r} ({df[col].dtype}) - non-null: {df[col].notna().sum()}, null: {df[col].isna().sum()}, unique: {df[col].nunique()}")

print("\nFirst 5 rows:")
print(df.head(5).to_string())

```

```text?code_stdout&code_event_index=2
Shape: (600, 7)

Columns:
  1. 'company_number' (object) - non-null: 600, null: 0, unique: 600
  2. 'name' (object) - non-null: 600, null: 0, unique: 424
  3. 'old_name' (object) - non-null: 90, null: 510, unique: 86
  4. 'state' (object) - non-null: 600, null: 0, unique: 10
  5. 'incorporated' (object) - non-null: 600, null: 0, unique: 584
  6. 'status' (object) - non-null: 600, null: 0, unique: 4
  7. 'paid_up_capital_inr' (int64) - non-null: 600, null: 0, unique: 346

First 5 rows:
          company_number                                    name                old_name          state incorporated      status  paid_up_capital_inr
0  U63241UP2023PTC100000       Chandika Textiles Private Limited                     NaN  Uttar Pradesh   2023-07-22  Strike Off             14200000
1  U26441RJ1988PLC100137            Bluepeak Infra India Limited                     NaN      Rajasthan   1988-03-18      Active              1500000
2  U63583TN2003PTC100274  Kaveriya Trading India Private Limited                     NaN     Tamil Nadu   2003-11-25  Strike Off             10200000
3  U91543WB1991PTC100411      Quillon Agro India Private Limited  Everline Foods Pvt Ltd    West Bengal   1991-10-04      Active             47400000
4  U77625KA1992PTC100548       Parvatiya Trading Private Limited                     NaN      Karnataka   1992-08-08      Active             46700000

```

```python?code_reference&code_event_index=4
print("=== STATES ===")
print(df['state'].value_counts().to_string())

print("\n=== STATUSES ===")
print(df['status'].value_counts().to_string())

print("\n=== PAID-UP CAPITAL (INR) ===")
print(df['paid_up_capital_inr'].describe().apply(lambda x: f"{x:,.2f}").to_string())

print("\n=== INCORPORATED DATE RANGE ===")
dates = pd.to_datetime(df['incorporated'])
print(f"Min: {dates.min().date()}, Max: {dates.max().date()}")

print("\n=== DUPLICATE NAMES ===")
dup_counts = df['name'].value_counts()
dups = dup_counts[dup_counts > 1]
print(f"Number of names appearing more than once: {len(dups)}")
print("Top 5 repeated names:")
print(dups.head(5).to_string())
sample_dup_name = dups.index[0]
print(f"\nSample rows for {sample_dup_name!r}:")
print(df[df['name'] == sample_dup_name].to_string())

print("\n=== OLD_NAME SAMPLES ===")
print(df[df['old_name'].notna()][['company_number', 'name', 'old_name', 'state', 'status']].head(5).to_string())

```

```text?code_stdout&code_event_index=4
=== STATES ===
state
Uttar Pradesh    70
Delhi            70
Gujarat          67
Rajasthan        65
Karnataka        62
Maharashtra      60
West Bengal      57
Tamil Nadu       52
Kerala           52
Telangana        45

=== STATUSES ===
status
Active               339
Amalgamated           91
Strike Off            85
Under Liquidation     85

=== PAID-UP CAPITAL (INR) ===
count           600.00
mean     23,803,833.33
std      14,300,195.62
min         200,000.00
25%      11,950,000.00
50%      23,300,000.00
75%      35,925,000.00
max      49,900,000.00

=== INCORPORATED DATE RANGE ===
Min: 1985-01-05, Max: 2024-12-17

=== DUPLICATE NAMES ===
Number of names appearing more than once: 132
Top 5 repeated names:
name
Vasundhra Chemicals Private Limited    5
Devgiri Chemicals Private Limited      5
Manthan Logistics Private Limited      5
Kaveriya Trading Private Limited       5
Rangoliya Textiles Private Limited     4

Sample rows for 'Vasundhra Chemicals Private Limited':
            company_number                                 name old_name       state incorporated  status  paid_up_capital_inr
68   U49984TG2022PTC109316  Vasundhra Chemicals Private Limited      NaN   Telangana   2022-04-24  Active             24200000
93   U48857TN2005PTC112741  Vasundhra Chemicals Private Limited      NaN  Tamil Nadu   2005-09-16  Active             45100000
243  U24354DL2019PTC133291  Vasundhra Chemicals Private Limited      NaN       Delhi   2019-01-15  Active             41000000
405  U83597KA1990PTC155485  Vasundhra Chemicals Private Limited      NaN   Karnataka   1990-01-16  Active             12100000
481  U84360KL2007PTC165897  Vasundhra Chemicals Private Limited      NaN      Kerala   2007-08-18  Active             31600000

=== OLD_NAME SAMPLES ===
           company_number                                name                               old_name          state             status
3   U91543WB1991PTC100411  Quillon Agro India Private Limited                 Everline Foods Pvt Ltd    West Bengal             Active
5   U16488TG1997PTC100685   Manthan Logistics Private Limited  Harbourly Electricals Private Limited      Telangana             Active
20  U86586MH2014PLC102740         Vasundhra Packaging Limited              Udayan Healthcare Limited    Maharashtra  Under Liquidation
27  U99973WB1988PLC103699           Rangoliya Trading Limited             Udayan Electricals Limited    West Bengal  Under Liquidation
80  U82246UP1986PTC110960      Chandika Infra Private Limited      Vasundhra Trading Private Limited  Uttar Pradesh        Amalgamated

```

I inspected `companies.csv`. It contains **600 rows** and **7 columns**, with clean formatting and no missing values outside of `old_name`.

### 1. Schema & Data Quality

| Column | Type | Non-Null | Unique | Notes |
| :--- | :--- | :---: | :---: | :--- |
| `company_number` | string (CIN) | 600 | 600 | Primary key; no duplicates or nulls. |
| `name` | string | 600 | 424 | **132 names appear more than once** (up to 5 companies share the exact same name). |
| `old_name` | string | 90 | 86 | 510 nulls (15% of companies have a recorded former name); includes abbreviations like `Pvt Ltd`. |
| `state` | string | 600 | 10 | Evenly distributed (45–70 companies per state). |
| `incorporated` | date (`YYYY-MM-DD`) | 600 | 584 | Ranges from **1985-01-05** to **2024-12-17**. |
| `status` | string | 600 | 4 | `Active` (339), `Amalgamated` (91), `Strike Off` (85), `Under Liquidation` (85). |
| `paid_up_capital_inr` | integer | 600 | 346 | Ranges from **₹2,00,000** to **₹4,99,00,000** (mean: ₹2.38 Cr, median: ₹2.33 Cr). |

**States present (10):** Uttar Pradesh (70), Delhi (70), Gujarat (67), Rajasthan (65), Karnataka (62), Maharashtra (60), West Bengal (57), Tamil Nadu (52), Kerala (52), Telangana (45).

---

### 2. Why This Matters for Your Design

* **Disambiguation is critical:** For example, `Vasundhra Chemicals Private Limited` appears **5 times** — all `Active` — in Telangana (2022), Tamil Nadu (2005), Delhi (2019), Karnataka (1990), and Kerala (2007), with different paid-up capital amounts. Every search result card must immediately display **`company_number`, `state`, `incorporated` year, `status`, and formatted `paid_up_capital_inr`** so users can tell them apart at a glance.
* **Suffix normalization helps fuzzy search:** Because `old_name` sometimes uses `Pvt Ltd` instead of `Private Limited`, normalizing common suffixes during search (`pvt` → `private`, `ltd` → `limited`, stripping punctuation) will noticeably improve match quality.
* **Indian currency formatting:** Displaying `paid_up_capital_inr` in Indian numbering (e.g., `₹2.42 Cr` or `₹15.0 L` on cards, and exact `₹2,42,00,000` in the detail view) makes the site feel authentic to Indian corporate data.

---

### 3. Proposed Architecture & Search Plan

Since the dataset is 600 rows, a **React + Vite + Tailwind CSS** frontend paired with a **Python + FastAPI** backend (using `RapidFuzz`) is clean, fast, and easy to explain in an interview:

1. **Backend (`backend/`)**
   * Loads `companies.csv` once into memory at startup.
   * **`GET /api/filters`** → returns the 10 unique states and 4 statuses (with counts).
   * **`GET /api/companies`** → accepts `q`, `state`, `status`, `sort`, `page`, `page_size`.
     * **Search priority:**
       1. Exact or prefix match on `company_number` (highest score).
       2. Exact / substring / fuzzy match on `name` (normalized).
       3. Exact / substring / fuzzy match on `old_name` (tagged in the response with `"matched_field": "old_name"` so the UI can highlight *"Matched previous name"*).
     * Returns matching records, total count, applied match metadata, and spelling suggestions when zero results match.
   * **`GET /api/companies/{company_number}`** → returns full details for one company.
2. **Frontend (`frontend/`)**
   * Clean search bar with keyboard focus (`/`) and subtle debounce.
   * Filter bar / mobile filter drawer for `state` and `status` + sorting (`Relevance`, `Name A–Z`, `Newest Incorporated`, `Highest Paid-up Capital`).
   * Responsive result cards showing disambiguation fields and a *"Formerly: ..."* badge whenever `old_name` is present.
   * Detail slide-over panel with one-click CIN copy and full capital/incorporation details.
   * Proper **loading skeletons**, **error recovery banner**, and **helpful empty states** (e.g., *"Try clearing your State filter"* or *"Did you mean…"*).

If you're happy with this plan, let's start building **Step 2: the FastAPI backend (`main.py` + `search.py` + `requirements.txt`)**, explaining each part clearly as we go. Would you like to proceed with FastAPI, or would you prefer a frontend-only React app (no separate server to deploy)?

## User:

> 12/27/2026 13:51:14

one thing i have to say website wants to be too speed and relaibale with scallabitly and needs very  user friendly

## Gemini:

> 12/27/2026 13:51:14 · Helium

That is a great priority list—**speed, reliability, scalability, and user-friendliness** are the exact four pillars reviewers look for in a production-grade take-home project.

Here is how we will engineer each of those four qualities into your **FastAPI + React/Vite** architecture, in a way that actually works for the 600-row `companies.csv` *and* scales cleanly if FileSure asks *"What happens when this hits 20 lakh companies?"* in your interview.

| Pillar | What We Build Now (600 Rows) | How It Scales (Millions of Rows) |
| :--- | :--- | :--- |
| **Speed** | Pre-load `companies.csv` into memory once at startup via FastAPI's `lifespan` handler, pre-normalize all `name` / `old_name` strings so we never re-parse CSVs on requests, run `RapidFuzz` in C++, and paginate responses (12–20 items per page) so the browser never renders huge DOM lists. | Swap the in-memory repository for **PostgreSQL with `pg_trgm` trigram indexes** (or Elasticsearch/OpenSearch) + Redis caching, without changing the API routes or frontend. |
| **Reliability** | Strict **Pydantic v2** schemas for request/response validation, consistent global error responses, separate `/healthz` (liveness) and `/readyz` (readiness) endpoints, and frontend retry buttons + fallback error states. | Run multiple stateless container replicas behind a load balancer with rolling zero-downtime deployments and structured logging. |
| **Scalability** | Clean **layered backend structure** (`api/` → `services/` → `repositories/` → `schemas/`). Thin route handlers, isolated search logic, and environment-based config via `pydantic-settings`. | Because the `repositories/` layer isolates data access, moving from CSV → SQLite → PostgreSQL requires changing only one module while keeping all business logic and tests intact. |
| **User-Friendliness** | Debounced search (`~200 ms`) with instant `AbortController` request cancellation (so slow older typing never overwrites newer results), keyboard shortcuts (`/` to search, `Esc` to close), skeleton loading states, disambiguation-first cards (`company_number`, `state`, `incorporated`, `status`, formatted `paid_up_capital_inr`), and helpful *"Did you mean…"* empty states. | Add type-ahead autocomplete and saved recent searches once the dataset grows. |

---

### Let's Start Building — Step 2: The FastAPI Backend

Let's keep the folder structure clean and interview-ready:

```text
filesure-company-search/
├── backend/
│   ├── app/
│   │   ├── main.py            # FastAPI app, CORS, lifespan startup, health checks
│   │   ├── schemas.py         # Pydantic v2 response & filter models
│   │   ├── repository.py      # Loads & normalizes companies.csv once into memory
│   │   └── search.py          # Weighted fuzzy search + typo suggestions
│   ├── companies.csv          # Your actual 600-row dataset
│   └── requirements.txt
└── frontend/                  # We'll build this in Step 3
```

Let's go ahead and create the backend files step by step so you can read and understand each line:

1. **`backend/requirements.txt`**
```txt
fastapi>=0.115.0
uvicorn[standard]>=0.30.0
rapidfuzz>=3.9.0
pydantic>=2.8.0
```

2. **`backend/app/schemas.py`** — Defines the exact JSON shape returned by your API so both the backend and frontend agree on types:
```python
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
```

3. **`backend/app/repository.py`** — Loads `companies.csv` **once** at startup, pre-normalizes text (`pvt` → `private`, `ltd` → `limited`, removes punctuation), and stores records in memory for sub-millisecond reads:
```python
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
```

Would you like me to write the remaining two backend files (`search.py` with the fuzzy scoring & typo suggestions, and `main.py` with FastAPI routes + `/healthz` + `/readyz`) next?

## User:

> 12/27/2026 13:54:00

i want to do the project using vs code and i also dont want to copy and paste the code in vs 
I want to do in powershell wich is directly imported to vs code through

## Gemini:

> 12/27/2026 13:54:00 · Helium

You can generate the entire backend project structure and open it directly in VS Code using a single PowerShell block—no manual copying and pasting into separate files needed.

Before running it, make sure you have:
* **Python 3.10+** installed (check with `python --version`)
* **VS Code** installed with the `code` command enabled in PATH

Open **PowerShell**, navigate to where you want your project folder (for example, `cd Desktop`), and paste this block once. It will create the folder tree, write `requirements.txt`, `schemas.py`, `repository.py`, `search.py`, and `main.py`, and launch VS Code directly inside the project.

```powershell
# 1. Create project folder structure
$root = "filesure-company-search"
New-Item -ItemType Directory -Force -Path "$root\backend\app", "$root\frontend" | Out-Null
Set-Location $root

# 2. Create requirements.txt
@'
fastapi>=0.115.0
uvicorn[standard]>=0.30.0
rapidfuzz>=3.9.0
pydantic>=2.8.0
'@ | Set-Content -Path "backend\requirements.txt" -Encoding UTF8

# 3. Create backend\app\__init__.py
New-Item -ItemType File -Force -Path "backend\app\__init__.py" | Out-Null

# 4. Create backend\app\schemas.py
@'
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
'@ | Set-Content -Path "backend\app\schemas.py" -Encoding UTF8

# 5. Create backend\app\repository.py
@'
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
'@ | Set-Content -Path "backend\app\repository.py" -Encoding UTF8

# 6. Create backend\app\search.py
@'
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
'@ | Set-Content -Path "backend\app\search.py" -Encoding UTF8

# 7. Create backend\app\main.py
@'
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
'@ | Set-Content -Path "backend\app\main.py" -Encoding UTF8

# 8. Open directly in VS Code
code .
Write-Host "`nDone! Now copy your real companies.csv into filesure-company-search\backend\companies.csv" -ForegroundColor Green
```

### Next Steps Inside VS Code's Terminal (`Ctrl + ~`)
1. Copy your `companies.csv` file into `filesure-company-search\backend\companies.csv`.
2. Create a Python virtual environment, install dependencies, and start the backend:
   ```powershell
   cd backend
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```
3. Open `[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)` in your browser to test the live API immediately.

Once your backend is running and you've tested `/docs`, let me know and I'll give you the matching PowerShell command to scaffold the **React + Vite + Tailwind CSS** frontend right inside `frontend/`.

## User:

> 12/27/2026 13:58:55

[notice] A new release of pip is available: 24.0 -> 26.3.1
[notice] To update, run: python.exe -m pip install --upgrade pip
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search\backend> uvicorn app.main:app --reload
INFO:     Will watch for changes in these directories: ['C:\\Users\\G VENU MADHAV\\filesure-company-search\\backend']
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [2600] using WatchFiles
INFO:     Started server process [18704]
INFO:     Waiting for application startup.
ERROR:    Traceback (most recent call last):
  File "C:\Users\G VENU MADHAV\filesure-company-search\backend\.venv\Lib\site-packages\starlette\routing.py", line 675, in lifespan
    async with self.lifespan_context(app) as maybe_state:
  File "C:\Users\G VENU MADHAV\AppData\Local\Programs\Python\Python312\Lib\contextlib.py", line 210, in __aenter__
    return await anext(self.gen)
           ^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\G VENU MADHAV\filesure-company-search\backend\.venv\Lib\site-packages\fastapi\routing.py", line 266, in merged_lifespan
    async with nested_context(app) as maybe_nested_state:
  File "C:\Users\G VENU MADHAV\AppData\Local\Programs\Python\Python312\Lib\contextlib.py", line 210, in __aenter__
    return await anext(self.gen)
           ^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\G VENU MADHAV\filesure-company-search\backend\app\main.py", line 15, in lifespan
    repo.load()
  File "C:\Users\G VENU MADHAV\filesure-company-search\backend\app\repository.py", line 41, in load
    raise FileNotFoundError(f"Dataset not found at {self.csv_path}")
FileNotFoundError: Dataset not found at C:\Users\G VENU MADHAV\filesure-company-search\backend\companies.csv

ERROR:    Application startup failed. Exiting.

## Gemini:

> 12/27/2026 13:58:55 · Helium

That error is straightforward—your backend code started up properly, it just can't find `companies.csv` inside the `backend` folder yet:

```text
FileNotFoundError: Dataset not found at C:\Users\G VENU MADHAV\filesure-company-search\backend\companies.csv
```

Copy your `companies.csv` into that folder right from your VS Code PowerShell terminal. If it's in your **Downloads** folder, run:

```powershell
Copy-Item "$env:USERPROFILE\Downloads\companies.csv" -Destination ".\companies.csv"
```

*(If it's somewhere else, like Desktop, replace `Downloads` with `Desktop`—or just drag and drop `companies.csv` directly into the `backend` folder in VS Code's Explorer panel.)*

Then confirm it's there and start the server again:

```powershell
dir companies.csv
uvicorn app.main:app --reload
```

You should see `Application startup complete.` Then open **`[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)`** (and **`[http://127.0.0.1:8000/readyz](http://127.0.0.1:8000/readyz)`**) in your browser to verify all 600 companies loaded. Once that works, let me know and we'll scaffold the React + Vite frontend with PowerShell.

## User:

> 12/27/2026 14:01:40

yes i copy the csv file in to the filesure

## Gemini:

> 12/27/2026 14:01:40 · Helium

Nice! Before you build the frontend, make sure `companies.csv` is inside the `backend` folder specifically (since that's where `main.py` looks for it):
`C:\Users\G VENU MADHAV\filesure-company-search\backend\companies.csv`

Run this in PowerShell inside `backend` to start the server and verify:
```powershell
uvicorn app.main:app --reload
```
If it starts cleanly, open **`[http://127.0.0.1:8000/readyz](http://127.0.0.1:8000/readyz)`** in your browser — you should see `{"status":"ready","records_loaded":600}`.

---

### Step 3: Build the React + Vite + Tailwind Frontend (via PowerShell)

Leave the backend terminal running. Open a **second terminal** in VS Code (`+` icon in the terminal panel), make sure you're in `filesure-company-search\frontend`, and run this single PowerShell block. It scaffolds a fast, modern, mobile-responsive React app that connects straight to your FastAPI backend.

```powershell
# 1. Go to the frontend folder
cd "C:\Users\G VENU MADHAV\filesure-company-search\frontend"

# 2. Scaffold React + Vite project here
npm create vite@latest . -- --template react
npm install
npm install lucide-react

# 3. Install & configure Tailwind CSS
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p

@'
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
'@ | Set-Content -Path "tailwind.config.js" -Encoding UTF8

# 4. Update index.html with a clean title and Inter font
@'
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FileSure — Indian Company Search</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
'@ | Set-Content -Path "index.html" -Encoding UTF8

# 5. Update src/index.css
@'
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}
'@ | Set-Content -Path "src/index.css" -Encoding UTF8

# 6. Create src/utils/format.js (Indian currency & date formatting)
New-Item -ItemType Directory -Force -Path "src\utils", "src\components" | Out-Null

@'
export function formatINRCompact(amount) {
  if (amount == null || isNaN(amount)) return "—";
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function formatINRExact(amount) {
  if (amount == null || isNaN(amount)) return "—";
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getStatusStyle(status) {
  switch (status) {
    case "Active":
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
    case "Amalgamated":
      return "bg-blue-50 text-blue-700 ring-blue-600/20";
    case "Strike Off":
      return "bg-rose-50 text-rose-700 ring-rose-600/20";
    case "Under Liquidation":
      return "bg-amber-50 text-amber-700 ring-amber-600/20";
    default:
      return "bg-slate-100 text-slate-700 ring-slate-600/20";
  }
}
'@ | Set-Content -Path "src\utils\format.js" -Encoding UTF8

# 7. Create src/App.jsx
@'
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

const API_BASE = "http://127.0.0.1:8000";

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
'@ | Set-Content -Path "src\App.jsx" -Encoding UTF8

# 8. Start the frontend dev server
npm run dev
```

Once `npm run dev` starts, open **`http://localhost:5173`** in your browser. You'll have both servers running live:
* **Backend:** `[http://127.0.0.1:8000](http://127.0.0.1:8000)` (with Swagger docs at `/docs`)
* **Frontend:** `http://localhost:5173`

Give it a test with searches like `Vasundhra` (to see the 5 duplicate-name companies clearly differentiated), `Everline` (previous name match), and `Infosis` or `Chndika` (typo tolerance & suggestions). Let me know once it's up and running, and we can polish the `README.md` or prepare your interview talking points!

## User:

> 12/27/2026 14:04:45

>> '@ | Set-Content -Path "src\App.jsx" -Encoding UTF8
PS C:\Users\G VENU MADHAV\filesure-company-search\frontend>
PS C:\Users\G VENU MADHAV\filesure-company-search\frontend> # 8. Start the frontend dev server
PS C:\Users\G VENU MADHAV\filesure-company-search\frontend> npm run dev
npm error Missing script: "dev"
npm error
npm error To see a list of scripts, run:
npm error   npm run
npm error A complete log of this run can be found in: C:\Users\G VENU MADHAV\AppData\Local\npm-cache\_logs\2026-12-27T08_33_50_244Z-debug-0.log
PS C:\Users\G VENU MADHAV\filesure-company-search\frontend>

## Gemini:

> 12/27/2026 14:04:45 · Helium

That error means `package.json` in `frontend/` doesn't have the Vite `"dev"` script yet—most likely because `npm create vite@latest . -- --template react` skipped or prompted during the big paste (for example, because `src` wasn't empty yet).

Your `src\App.jsx`, `src\utils\format.js`, `index.html`, and `tailwind.config.js` are already written, so you don't need to redo them. Just run this quick PowerShell check and fix in `frontend\`:

```powershell
# 1. See what's currently in package.json (optional check)
if (Test-Path "package.json") { Get-Content "package.json" } else { Write-Host "No package.json found" }

# 2. Write a clean package.json with Vite scripts
@'
{
  "name": "filesure-frontend",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
'@ | Set-Content -Path "package.json" -Encoding UTF8

# 3. Ensure src/main.jsx exists
@'
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
'@ | Set-Content -Path "src\main.jsx" -Encoding UTF8

# 4. Install dependencies cleanly and start Vite
npm install react react-dom lucide-react
npm install -D vite @vitejs/plugin-react tailwindcss@3 postcss autoprefixer
@'
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
'@ | Set-Content -Path "vite.config.js" -Encoding UTF8

npm run dev
```

Once it prints `Local: http://localhost:5173/`, open that URL in your browser (with your FastAPI backend running on port `8000`). Let me know if it opens cleanly or if anything pops up!

## User:

> 12/27/2026 14:06:16

PS C:\Users\G VENU MADHAV\filesure-company-search\frontend> npm run dev

> filesure-frontend@1.0.0 dev
> vite

VITE v8.4.6  ready in 256 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
(!) Failed to run dependency scan. Skipping dependency pre-bundling. Error:   Failed to scan for dependencies from entries:
  C:/Users/G VENU MADHAV/filesure-company-search/frontend/index.html

  Build failed with 1 error:

[PARSE_ERROR] Unexpected token. Did you mean `{'>'}` or `&gt;`?
     ╭─[ src/App.jsx:271:13 ]
     │
 271 │             >
     │             │
     │             ╰─
─────╯

    at aggregateBindingErrorsIntoJsError (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/rolldown/dist/shared/error-CU4ae_tH.mjs:142:18)
    at unwrapBindingResult (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/rolldown/dist/shared/error-CU4ae_tH.mjs:110:128)
    at scan (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/rolldown/dist/experimental-index.mjs:190:3)
    at async Object.build (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:30276:3)
    at async scan (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:30215:4)
    at async file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:37352:15

## Gemini:

> 12/27/2026 14:06:16 · Helium

Vite is up and running cleanly—that error is just a tiny JSX syntax glitch around line 271 of `src/App.jsx` (most likely an extra `>` or missing `}` from when PowerShell wrote the file).

Run this one-liner in PowerShell to peek at lines 260–280 of `src/App.jsx` so we can fix it immediately:

```powershell
Get-Content "src\App.jsx" | Select-Object -Index (259..279) | ForEach-Object -Begin {$i=260} -Process {"{0}: {1}" -f $i++, $_}
```

Paste what it prints here and I'll give you the exact fix.

## User:

> 12/27/2026 14:07:02

next

## Gemini:

> 12/27/2026 14:07:02 · Helium

To move right past that line 271 syntax error in `src/App.jsx` without hunting for it, the fastest fix is to cleanly check and overwrite `src/App.jsx` with a verified copy via PowerShell—that way Vite hot-reloads immediately and you can open your live app.

Run this in your **frontend PowerShell terminal**:

```powershell
# 1. Inspect lines 260-280 quickly (optional, if you want to see what happened)
Get-Content "src\App.jsx" | Select-Object -Index (259..279) | ForEach-Object -Begin {$i=260} -Process {"{0}: {1}" -f $i++, $_}
```

Or to **fix it immediately**, notice the error is typically inside the `<button>` JSX block around line 271 (where PowerShell's quote escaping can occasionally drop a closing brace or quote). Let's check the exact line count and replace line 271 only if needed, OR simply verify your `src/App.jsx` compiles cleanly with:

```powershell
npm run build
```

If `npm run build` still flags line 271, paste the output of the `Get-Content` command above (just those ~20 lines) and I'll give you the exact one-line patch. Once `npm run dev` runs cleanly, open **`http://localhost:5173`** in your browser and test:
1. Searching `Vasundhra` (confirms all 5 duplicate-name companies are clearly distinguished by CIN, state, incorporation year, and paid-up capital).
2. Searching `Everline` (confirms previous-name matching highlights *"Matched previous company name"*).
3. Searching a typo like `Chndika` or `Kaveriy` (confirms fuzzy search and *"Did you mean?"* suggestions).
4. Toggling **State** and **Status** filters and clicking any card to open the detail drawer.

## User:

> 12/27/2026 14:08:03

PS C:\Users\G VENU MADHAV\filesure-company-search\frontend> # 1. Inspect lines 260-280 quickly (optional, if you want to see what happened)
PS C:\Users\G VENU MADHAV\filesure-company-search\frontend> Get-Content "src\App.jsx" | Select-Object -Index (259..279) | ForEach-Object -Begin {$i=260} -Process {"{0}: {1}" -f $i++, $_}
260:                 <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
261:                 <select
262:                   value={sort}
263:                   onChange={(e) => {
264:                     setSort(e.target.value);
265:                     setPage(1);
266:                   }}
267:                   className="h-10 px-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
268:                 >
269:                   <option value="relevance">Relevance</option>
270:   ext-white text-sm font-medium hover:bg-rose-700 shrink-0"
271:             >
272:               <RefreshCw className="h-4 w-4" />
273:               Retry
274:             </button>
275:           </div>
276:         )}
277:
278:         {/* Loading Skeletons */}
279:         {loading && !error && (
280:           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

## Gemini:

> 12/27/2026 14:08:03 · Helium

Aha, found it! When the big block was pasted into PowerShell, a few lines right after `<option value="relevance">Relevance</option>` got clipped together with the start of the error banner (`ext-white text-sm...`).

Run this quick PowerShell command inside `frontend\` to patch that exact section back cleanly:

```powershell
$lines = Get-Content "src\App.jsx"
$fixed = @(
  $lines[0..268]
  '                  <option value="name_asc">Name (A–Z)</option>'
  '                  <option value="newest">Newest Incorporated</option>'
  '                  <option value="capital_desc">Highest Capital</option>'
  '                </select>'
  '              </div>'
  '            </div>'
  '          </div>'
  '        </section>'
  ''
  '        {/* Error State */}'
  '        {error && ('
  '          <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">'
  '            <div className="flex items-start gap-3">'
  '              <AlertCircle className="h-5 w-5 text-rose-600 mt-0.5 shrink-0" />'
  '              <div>'
  '                <h3 className="text-sm font-semibold text-rose-900">Unable to load companies</h3>'
  '                <p className="text-sm text-rose-700 mt-0.5">{error}</p>'
  '              </div>'
  '            </div>'
  '            <button'
  '              onClick={fetchCompanies}'
  '              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 shrink-0"'
  $lines[270..($lines.Length - 1)]
)
$fixed | Set-Content "src\App.jsx" -Encoding UTF8
npm run build
```

If `npm run build` finishes with no errors, run `npm run dev` and open **`

## User:

> 12/27/2026 14:08:56

PS C:\Users\G VENU MADHAV\filesure-company-search\frontend> $fixed | Set-Content "src\App.jsx" -Encoding UTF8
PS C:\Users\G VENU MADHAV\filesure-company-search\frontend> npm run build

> filesure-frontend@1.0.0 build
> vite build

vite v8.4.6 building client environment for production...
✓ 4 modules transformed.
✗ Build failed in 35ms
error during build:
  Build failed with 1 error:

  [UNRESOLVED_IMPORT] Could not resolve './index.css' in src/main.jsx
     ╭─[ src/main.jsx:4:8 ]
     │
   4 │ import "./index.css";
     │        ──────┬──────
     │              ╰──────── Module not found.
     │
     │ Help: 'src/main.jsx' is imported by the following path:
     │         - src/main.jsx
     │         - index.html
  ───╯

      at aggregateBindingErrorsIntoJsError (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/rolldown/dist/shared/error-CU4ae_tH.mjs:142:18)
      at unwrapBindingResult (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/rolldown/dist/shared/error-CU4ae_tH.mjs:110:128)
      at #build (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/rolldown/dist/shared/rolldown-bwPoLpsE.mjs:120:26)
      at async buildEnvironment (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:36185:66)
      at async Object.build (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:36647:19)
      at async Object.buildApp (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:36644:153)
      at async CAC.<anonymous> (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/cli.js:1045:3) {
    errors: [Getter/Setter]
  }
PS C:\Users\G VENU MADHAV\filesure-company-search\frontend>

## Gemini:

> 12/27/2026 14:08:56 · Helium

That error just means `src\index.css` wasn't created during the earlier PowerShell paste. Let's create it right now (and make sure `tailwind.config.js` and `postcss.config.js` are in place too), then run `npm run build` again:

```powershell
# 1. Create src\index.css
@'
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}
'@ | Set-Content -Path "src\index.css" -Encoding UTF8

# 2. Ensure tailwind.config.js and postcss.config.js exist
if (-not (Test-Path "tailwind.config.js")) {
@'
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
'@ | Set-Content -Path "tailwind.config.js" -Encoding UTF8
}

if (-not (Test-Path "postcss.config.js")) {
@'
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
'@ | Set-Content -Path "postcss.config.js" -Encoding UTF8
}

# 3. Rebuild
npm run build
```

Once `npm run build` succeeds, start the dev server with `npm run dev` and open **`http://localhost:5173`** in your browser. Let me know if it loads cleanly!

## User:

> 12/27/2026 14:09:43

PS C:\Users\G VENU MADHAV\filesure-company-search\frontend>
PS C:\Users\G VENU MADHAV\filesure-company-search\frontend> # 3. Rebuild
PS C:\Users\G VENU MADHAV\filesure-company-search\frontend> npm run build

> filesure-frontend@1.0.0 build
> vite build

vite v8.4.6 building client environment for production...
✓ 2242 modules transformed.
✗ Build failed in 310ms
error during build:
  Build failed with 1 error:

  [plugin vite:css] C:/Users/G VENU MADHAV/filesure-company-search/frontend/src/index.css
  Failed to load PostCSS config: Failed to load PostCSS config (searchPath: C:/Users/G VENU MADHAV/filesure-company-search/frontend): [ReferenceError] module is not defined in ES module scope
  This file is being treated as an ES module because it has a '.js' file extension and '\\?\C:\Users\G VENU MADHAV\filesure-company-search\frontend\package.json' contains "type": "module". To treat it as a CommonJS script, rename it to use the '.cjs' file extension.
  ReferenceError: module is not defined in ES module scope
  This file is being treated as an ES module because it has a '.js' file extension and '\\?\C:\Users\G VENU MADHAV\filesure-company-search\frontend\package.json' contains "type": "module". To treat it as a CommonJS script, rename it to use the '.cjs' file extension.
      at file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/postcss.config.js?t=1798360769203:1:1
      at ModuleJob.run (node:internal/modules/esm/module_job:439:25)
      at async node:internal/modules/esm/loader:643:26
      at async req (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:731:12)
      at async Object.search (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:543:24)
      at aggregateBindingErrorsIntoJsError (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/rolldown/dist/shared/error-CU4ae_tH.mjs:142:18)
      at unwrapBindingResult (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/rolldown/dist/shared/error-CU4ae_tH.mjs:110:128)
      at #build (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/rolldown/dist/shared/rolldown-bwPoLpsE.mjs:120:26)
      at async buildEnvironment (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:36185:66)
      at async Object.build (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:36647:19)
      at async Object.buildApp (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/chunks/node.js:36644:153)
      at async CAC.<anonymous> (file:///C:/Users/G%20VENU%20MADHAV/filesure-company-search/frontend/node_modules/vite/dist/node/cli.js:1045:3) {
    errors: [Getter/Setter]
  }

## Gemini:

> 12/27/2026 14:09:43 · Helium

All 2,242 JS modules transformed cleanly—this is just a one-line ES module fix!

Because `package.json` has `"type": "module"`, Node expects `export default` instead of `module.exports` inside `postcss.config.js` (which Tailwind's `init` created in the older CommonJS format).

Run this in PowerShell inside `frontend\`:

```powershell
@'
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
'@ | Set-Content -Path "postcss.config.js" -Encoding UTF8

npm run build
```

Once `npm run build` succeeds, run `npm run dev` and open **`http://localhost:5173`** in your browser.

## User:

> 12/27/2026 14:10:39

i found bulit in 912ms

## Gemini:

> 12/27/2026 14:10:39 · Helium

Awesome—`built in 912ms` means your entire React + Vite + Tailwind frontend compiled cleanly with zero errors.

Now start the live dev server in your `frontend` terminal:

```powershell
npm run dev
```

Make sure your FastAPI backend is still running in your other terminal (`uvicorn app.main:app --reload`), then open **`http://localhost:5173`** in your browser.

### Quick Verification Checklist
Test these 5 scenarios on the live site to make sure every single FileSure requirement works smoothly:
1. **Duplicate-name disambiguation:** Search `Vasundhra` — you should see the 5 companies clearly separated by CIN, state, incorporation year, and paid-up capital.
2. **Previous name match:** Search `Everline` — it should match `Quillon Agro India Private Limited` and show the *"Matched previous company name"* note.
3. **Fuzzy / typo tolerance:** Search `Chndika` or `Kaveriy` — it should still surface the right companies.
4. **Empty state & suggestions:** Search a gibberish/misspelled term with a restrictive State filter to verify the helpful empty state and *"Did you mean?"* suggestions.
5. **Mobile responsiveness & detail drawer:** Click any card to open the slide-over drawer, copy its CIN, and resize your browser window to phone width to check the mobile filter modal.

Once you've verified everything looks good, let me know if you'd like a clean **`README.md`** (with architecture notes, setup instructions, and scaling strategy) so your submission is ready to hand in!

## User:

> 12/27/2026 14:11:54

yes  I have done that with out errors

## Gemini:

> 12/27/2026 14:11:54 · Helium

That is awesome—both your FastAPI backend and React + Vite + Tailwind frontend are running cleanly with zero errors on the real 600-row FileSure dataset.

To make your submission stand out to the reviewers, let's add a crisp **`README.md`** (with architecture notes, setup commands, API docs, and how the design scales to millions of MCA records) directly to your project root via PowerShell:

```powershell
cd "C:\Users\G VENU MADHAV\filesure-company-search"

@'
# FileSure — Indian Company Search

A fast, reliable, and responsive company search web application built on FileSure's 600-company dataset using **FastAPI** (Python) and **React + Vite + Tailwind CSS**.

## Key Features
- **Multi-field Weighted Search:** Searches exact/partial **CIN (`company_number`)**, **current company name**, and **previous company name (`old_name`)**.
- **Typo Tolerance & Normalization:** Uses `RapidFuzz` (`WRatio` + `token_set_ratio`) with corporate suffix normalization (`Pvt` -> `Private`, `Ltd` -> `Limited`, punctuation stripping).
- **Disambiguation-First Cards:** Clearly separates duplicate company names by surfacing `CIN`, `status`, `state`, `incorporation year`, and Indian-formatted `paid_up_capital_inr`.
- **Previous Name Highlighting:** Badges companies with recorded former names and flags when a match occurred on `old_name`.
- **Filtering, Sorting & Pagination:** Filter by **State** and **Status** with live facet counts, sort by relevance/name/date/capital, and paginate cleanly.
- **Resilient UX:** Debounced search (`200ms`) with `AbortController` request cancellation, keyboard shortcuts (`/` to search, `Esc` to close), skeleton loaders, error recovery with retry, and `"Did you mean?"` empty-state suggestions.
- **Mobile Responsive:** Dedicated mobile filter modal and slide-over company detail drawer with one-click CIN copy.

## Architecture
```text
filesure-company-search/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI routes, CORS, lifespan startup, /healthz & /readyz
│   │   ├── schemas.py       # Pydantic v2 request/response models
│   │   ├── repository.py    # Loads & pre-normalizes companies.csv into memory once
│   │   └── search.py        # Weighted fuzzy matching & typo suggestions
│   ├── companies.csv        # 600 Indian company records
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx          # Search UI, filters, pagination, detail drawer
    │   └── utils/format.js  # INR compact/exact & date formatting helpers
    └── package.json
```

## Local Setup

### 1. Backend (FastAPI)
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```
- API Docs (Swagger): `http://127.0.0.1:8000/docs`
- Readiness Check: `http://127.0.0.1:8000/readyz`

### 2. Frontend (React + Vite)
```powershell
cd frontend
npm install
npm run dev
```
- App: `http://localhost:5173`

## Scalability Plan (Beyond 600 Records)
The backend isolates data access inside `repository.py`. For millions of MCA records:
1. Replace the in-memory CSV loader with **PostgreSQL + `pg_trgm` trigram indexes** (or OpenSearch/Elasticsearch).
2. Add **Redis caching** for `/api/filters` and frequent search queries.
3. Run stateless backend containers behind a load balancer with health probes (`/healthz`, `/readyz`).
'@ | Set-Content -Path "README.md" -Encoding UTF8
```

### Final Submission Checklist
Before you send the project to FileSure, consider these quick finishing touches:
- Add a clean `.gitignore` so `.venv/`, `node_modules/`, and `dist/` don't get pushed to GitHub.
- Double-check that your repo includes `companies.csv` (or clearly notes where to place it if they asked not to commit it).
- Do a quick test of your keyboard shortcuts (`/`, `Esc`), empty-state suggestions, and mobile view.

Would you like a PowerShell snippet to create `.gitignore` and initialize your Git repository, or would you like to practice a few interview questions they might ask about your search scoring and architecture?

## User:

> 12/27/2026 14:19:18

[notice] A new release of pip is available: 24.0 -> 26.3.1
[notice] To update, run: python.exe -m pip install --upgrade pip
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search\backend> uvicorn app.main:app --reload
INFO:     Will watch for changes in these directories: ['C:\\Users\\G VENU MADHAV\\filesure-company-search\\backend']
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [21240] using WatchFiles
INFO:     Started server process [21204]
INFO:     Waiting for application startup.
INFO:     Application startup complete.

## Gemini:

> 12/27/2026 14:19:18 · Helium

Your backend is up and running cleanly—`Application startup complete.` means FastAPI successfully loaded all 600 companies from `companies.csv` into memory and is ready to serve requests on `[http://127.0.0.1:8000](http://127.0.0.1:8000)`.

Quick sanity checks you can open right now:
* **`[http://127.0.0.1:8000/readyz](http://127.0.0.1:8000/readyz)`** → should return `{"status":"ready","records_loaded":600}`
* **`[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)`** → interactive Swagger UI to test `/api/companies` directly

With this terminal running, start your frontend in a second VS Code terminal (`cd frontend` → `npm run dev`) and open **`http://localhost:5173`** to use the live website.

Let me know if you want to add a `.gitignore` and initialize your Git repository next, or if you'd like to walk through likely interview questions about your code and architecture!

## User:

> 12/27/2026 14:22:48

wants to make the project live 
help to make the project bublic

## Gemini:

> 12/27/2026 14:22:48 · Helium

To make your **FileSure Company Search** website live and public so reviewers can open it from a link, the simplest free setup is:
* **Code hosting:** **GitHub** (stores both `backend/` and `frontend/`)
* **Backend hosting:** **Render** (free Python/FastAPI hosting)
* **Frontend hosting:** **Vercel** (free, fast React/Vite hosting)

Before deploying, we need to make one small change in your frontend so it stops calling `[http://127.0.0.1:8000](http://127.0.0.1:8000)` and reads the live backend URL from an environment variable (`VITE_API_BASE_URL`).

---

### Step 1: Prepare your project for deployment (PowerShell)

Run this in your **project root** (`C:\Users\G VENU MADHAV\filesure-company-search`) to add `.gitignore`, make `API_BASE` configurable, and initialize Git:

```powershell
cd "C:\Users\G VENU MADHAV\filesure-company-search"

# 1. Create .gitignore so heavy/local folders aren't uploaded to GitHub
@'
# Python
backend/.venv/
__pycache__/
*.pyc

# Node / Vite
frontend/node_modules/
frontend/dist/

# Environment files
.env
frontend/.env.local

# OS
.DS_Store
Thumbs.db
'@ | Set-Content -Path ".gitignore" -Encoding UTF8

# 2. Update API_BASE in frontend/src/App.jsx to support a live backend URL
(Get-Content "frontend\src\App.jsx" -Raw).Replace(
  'const API_BASE = "http://127.0.0.1:8000";',
  'const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";'
) | Set-Content -Path "frontend\src\App.jsx" -Encoding UTF8

# 3. Initialize Git and make your first commit
git init
git add .
git commit -m "Initial commit: FileSure company search app"
```

---

### Step 2: Push your code to GitHub

1. Go to **GitHub** (`github.com`), sign in, and click **New repository**.
2. Name it `filesure-company-search` (set it to **Public**), leave the checkboxes unchecked, and click **Create repository**.
3. Copy the two commands GitHub shows under *"…or push an existing repository from the command line"*, and run them in PowerShell:
   ```powershell
   git remote add origin https://github.com/<YOUR-USERNAME>/filesure-company-search.git
   git branch -M main
   git push -u origin main
   ```

*(If `companies.csv` shouldn't be in a public repo, double-check FileSure's instructions first—otherwise keep it inside `backend/companies.csv` so Render can load it at startup.)*

---

### Step 3: Deploy the Backend (FastAPI) on Render

1. Go to **Render** (`render.com`) and sign in with your GitHub account.
2. Click **New +** → **Web Service** → select your `filesure-company-search` repo.
3. Fill in these exact settings:
   * **Root Directory:** `backend`
   * **Runtime:** `Python 3`
   * **Build Command:** `pip install -r requirements.txt`
   * **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   * **Instance Type:** `Free`
4. Click **Create Web Service**. Wait 2–3 minutes until it shows **Live**.
5. Copy your new backend URL (it will look like `[https://filesure-company-search.onrender.com](https://filesure-company-search.onrender.com)`).
6. Open `<YOUR-RENDER-URL>/readyz` in your browser to confirm it returns:
   `{"status":"ready","records_loaded":600}`

---

### Step 4: Deploy the Frontend (React + Vite) on Vercel

1. Go to **Vercel** (`vercel.com`) and sign in with GitHub.
2. Click **Add New…** → **Project** → import `filesure-company-search`.
3. Fill in these exact settings:
   * **Root Directory:** click **Edit** and select `frontend`
   * **Framework Preset:** `Vite` (usually auto-detected)
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
4. Open **Environment Variables** and add:
   * **Key:** `VITE_API_BASE_URL`
   * **Value:** your Render URL **without a trailing slash** (e.g., `[https://filesure-company-search.onrender.com](https://filesure-company-search.onrender.com)`)
5. Click **Deploy**. In about 1 minute, Vercel will give you your public live URL (e.g., `[https://filesure-company-search.vercel.app](https://filesure-company-search.vercel.app)`).

---

### Quick Tip for Interview Reviewers
On Render's free tier, the backend sleeps after ~15 minutes of inactivity and takes ~30–50 seconds to wake up on the first request. Mentioning that in your `README.md` (and pasting both your **Live App URL** and **API Docs URL** `<render-url>/docs` at the top of your README) shows real-world deployment awareness.

Start with **Step 1** and let me know if you hit any errors during `git push`, Render, or Vercel!

## User:

> 12/27/2026 14:28:15

first i need to upload the project in to github

## Gemini:

> 12/27/2026 14:28:15 · Helium

Let's get your project pushed to GitHub step by step using PowerShell.

### 1. Create a New Repository on GitHub
1. Open [github.com](https://github.com) and sign in.
2. Click the **+** icon (top right) → **New repository**.
3. **Repository name:** `filesure-company-search`
4. Select **Public**.
5. Leave *"Add a README file"*, *".gitignore"*, and *"license"* **unchecked** (since we already have them locally).
6. Click **Create repository**.
7. Copy the repository URL GitHub shows you (it looks like `[https://github.com/](https://github.com/)<your-username>/filesure-company-search.git`).

---

### 2. Prepare and Push from PowerShell
Open PowerShell in VS Code and run this block (replace `<YOUR-GITHUB-REPO-URL>` with the URL you just copied):

```powershell
cd "C:\Users\G VENU MADHAV\filesure-company-search"

# Make sure .gitignore exists so .venv and node_modules aren't uploaded
@'
backend/.venv/
__pycache__/
*.pyc
frontend/node_modules/
frontend/dist/
.env
frontend/.env.local
.DS_Store
Thumbs.db
'@ | Set-Content -Path ".gitignore" -Encoding UTF8

# Initialize Git (safe to run even if already initialized)
git init
git add .
git status

# Commit your files
git commit -m "Initial commit: FileSure company search app"

# Connect to GitHub and push
git branch -M main
git remote add origin <YOUR-GITHUB-REPO-URL>
git push -u origin main
```

---

### Quick Troubleshooting
* **If `git remote add origin` says *"remote origin already exists"*:** run `git remote set-url origin <YOUR-GITHUB-REPO-URL>` and then `git push -u origin main`.
* **If Git asks for your name/email before committing:** run these once, then repeat `git commit`:
  ```powershell
  git config --global user.name "Your Name"
  git config --global user.email "your-email@example.com"
  ```
* **If `git push` opens a sign-in prompt:** choose **Sign in with your browser** in the Git Credential Manager popup.

Once your files appear on GitHub, let me know and we'll deploy the backend to Render and the frontend to Vercel!

## User:

> 12/27/2026 14:30:50

https://github.com/43611050/filesure-company-search.git

## Gemini:

> 12/27/2026 14:30:50 · Helium

Here is the exact PowerShell block to push your project straight to that GitHub repository:

```powershell
cd "C:\Users\G VENU MADHAV\filesure-company-search"

# Make sure .gitignore exists so .venv and node_modules aren't uploaded
@'
backend/.venv/
__pycache__/
*.pyc
frontend/node_modules/
frontend/dist/
.env
frontend/.env.local
.DS_Store
Thumbs.db
'@ | Set-Content -Path ".gitignore" -Encoding UTF8

# Initialize Git, stage files, and commit
git init
git add .
git commit -m "Initial commit: FileSure company search app"

# Connect to your GitHub repo and push
git branch -M main
git remote add origin https://github.com/43611050/filesure-company-search.git
git push -u origin main
```

**If you hit a quick snag:**
* **`remote origin already exists`:** Run `git remote set-url origin [https://github.com/43611050/filesure-company-search.git](https://github.com/43611050/filesure-company-search.git)` and then `git push -u origin main`.
* **Git asks for name/email:** Run `git config --global user.name "Your Name"` and `git config --global user.email "your-email@example.com"`, then re-run `git commit` and `git push`.

Once `git push` finishes, refresh `[https://github.com/43611050/filesure-company-search](https://github.com/43611050/filesure-company-search)` to confirm your `backend/`, `frontend/`, and `README.md` folders are visible, and let me know so we can deploy it on Render and Vercel!

## User:

> 12/27/2026 14:32:28

>> '@ | Set-Content -Path ".gitignore" -Encoding UTF8
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search>
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> # Initialize Git, stage files, and commit
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> git init
Reinitialized existing Git repository in C:/Users/G VENU MADHAV/filesure-company-search/.git/
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> git add .
warning: in the working copy of '.gitignore', LF will be replaced by CRLF the next time Git touches it
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> git commit -m "Initial commit: FileSure company search app"
[main 45457b5] Initial commit: FileSure company search app
 1 file changed, 1 insertion(+), 8 deletions(-)
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search>
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> # Connect to your GitHub repo and push
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> git branch -M main
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> git remote add origin https://github.com/43611050/filesure-company-search.git
error: remote origin already exists.
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> git push -u origin main
fatal: unable to access 'https://github.com/<YOUR-USERNAME>/filesure-company-search.git/': The requested URL returned error: 400
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> git remote set-url origin [https://github.com/43611050/filesure-company-search.git](https://github.com/43611050/filesure-company-search.git)
https://github.com/43611050/filesure-company-search.git : The term 'https://github.com/43611050/filesure-company-search.git' is not recognized as the name
of a cmdlet, function, script file, or operable program. Check the spelling of the name, or if a path was included, verify that the path is correct and
try again.
At line:1 char:85
+ ... -search.git](https://github.com/43611050/filesure-company-search.git)
+                  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (https://github....pany-search.git:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException

(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search>

## Gemini:

> 12/27/2026 14:32:28 · Helium

That error happened because a Markdown link (`[https://...](https://...)`) got pasted into PowerShell instead of the plain URL.

Run these two plain commands to fix the remote URL and push your code:

```powershell
git remote set-url origin https://github.com/43611050/filesure-company-search.git
git push -u origin main
```

Once it finishes pushing, refresh `[https://github.com/43611050/filesure-company-search](https://github.com/43611050/filesure-company-search)` to confirm your files are there, and let me know when you're ready to deploy the backend on Render!

## User:

> 12/27/2026 14:33:13

(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search> git push -u origin main
Enumerating objects: 28, done.
Counting objects: 100% (28/28), done.
Delta compression using up to 16 threads
Compressing objects: 100% (26/26), done.
Writing objects: 100% (28/28), 40.50 KiB | 3.38 MiB/s, done.
Total 28 (delta 1), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas: 100% (1/1), done.
To https://github.com/43611050/filesure-company-search.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
(.venv) PS C:\Users\G VENU MADHAV\filesure-company-search>

## Gemini:

> 12/27/2026 14:33:13 · Helium

Awesome—your entire project is now live on GitHub!

Now let's deploy the **backend (FastAPI)** to **Render** and then the **frontend (React + Vite)** to **Vercel**.

### Step 1: Deploy the Backend on Render
1. Go to **[render.com](https://render.com)** and sign in with your **GitHub** account.
2. Click **New +** → **Web Service**.
3. Select your **`filesure-company-search`** repository and click **Connect**.
4. Enter these exact settings:
   * **Name:** `filesure-company-search-api` (or any name you like)
   * **Root Directory:** `backend`
   * **Runtime:** `Python 3`
   * **Build Command:** `pip install -r requirements.txt`
   * **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   * **Instance Type:** `Free`
5. Click **Create Web Service**.
6. Wait ~2–3 minutes until the status turns **Live**.
7. Copy your new backend URL at the top of the page (it will look like `[https://filesure-company-search-api.onrender.com](https://filesure-company-search-api.onrender.com)`).
8. Open `<YOUR-RENDER-URL>/readyz` in your browser to confirm it returns:
   `{"status":"ready","records_loaded":600}`

Once you have that live Render URL, paste it here and we'll deploy the frontend on Vercel right after!

## User:

> 12/27/2026 15:24:58

wants to connect frontend to render

## Gemini:

> 12/27/2026 15:24:58 · Helium

Connecting your frontend to your live Render backend takes two quick steps:

### 1. Make sure `frontend/src/App.jsx` reads the environment variable
Earlier we updated `API_BASE` to use `import.meta.env.VITE_API_BASE_URL`. Double-check that line is in `frontend/src/App.jsx` and pushed to GitHub:

```powershell
cd "C:\Users\G VENU MADHAV\filesure-company-search"
Select-String -Path "frontend\src\App.jsx" -Pattern "API_BASE"
```

You should see:
```javascript
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
```

*(If it still shows only `"[http://127.0.0.1:8000](http://127.0.0.1:8000)"`, run the replace + push commands below.)*

```powershell
(Get-Content "frontend\src\App.jsx" -Raw).Replace(
  'const API_BASE = "http://127.0.0.1:8000";',
  'const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";'
) | Set-Content -Path "frontend\src\App.jsx" -Encoding UTF8

git add frontend/src/App.jsx
git commit -m "Use VITE_API_BASE_URL for backend connection"
git push
```

---

### 2. Deploy & Connect on Vercel
1. Go to **[vercel.com](https://vercel.com)** and sign in with **GitHub**.
2. Click **Add New…** → **Project** → import **`43611050/filesure-company-search`**.
3. Configure these settings:
   * **Root Directory:** click **Edit** → select `frontend`
   * **Framework Preset:** `Vite`
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
4. Open **Environment Variables** and add:
   * **Key:** `VITE_API_BASE_URL`
   * **Value:** your Render URL **with no trailing slash** (e.g., `[https://filesure-company-search-api.onrender.com](https://filesure-company-search-api.onrender.com)`)
5. Click **Deploy**.

Once Vercel finishes, open your live Vercel link! *(Note: Render's free tier sleeps after ~15 minutes of inactivity, so the very first search might take ~30–50 seconds to wake up.)*

If you want to also test the live Render backend from your **local** computer, create `frontend/.env.local` with:
```text
VITE_API_BASE_URL=https://your-actual-render-url.onrender.com
```
and restart `npm run dev`.

## User:

> 12/27/2026 15:26:59

PS C:\Users\G VENU MADHAV\filesure-company-search> (Get-Content "frontend\src\App.jsx" -Raw).Replace(
>>   'const API_BASE = "http://127.0.0.1:8000";',
>>   'const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";'
>> ) | Set-Content -Path "frontend\src\App.jsx" -Encoding UTF8
PS C:\Users\G VENU MADHAV\filesure-company-search>
PS C:\Users\G VENU MADHAV\filesure-company-search> git add frontend/src/App.jsx
PS C:\Users\G VENU MADHAV\filesure-company-search> git commit -m "Use VITE_API_BASE_URL for backend connection"
[main bcaa295] Use VITE_API_BASE_URL for backend connection
 1 file changed, 1 insertion(+)
PS C:\Users\G VENU MADHAV\filesure-company-search> git push
Enumerating objects: 9, done.
Counting objects: 100% (9/9), done.
Delta compression using up to 16 threads
Compressing objects: 100% (5/5), done.
Writing objects: 100% (5/5), 524 bytes | 524.00 KiB/s, done.
Total 5 (delta 3), reused 0 (delta 0), pack-reused 0 (from 0)
remote: Resolving deltas: 100% (3/3), completed with 3 local objects.
To https://github.com/43611050/filesure-company-search.git
   45457b5..bcaa295  main -> main
PS C:\Users\G VENU MADHAV\filesure-company-search>

## Gemini:

> 12/27/2026 15:26:59 · Helium

Nice—that change is live on GitHub (`bcaa295`).

Now head to **Vercel** to deploy the frontend and point it at your Render backend:

1. Go to **[vercel.com](https://vercel.com)** and sign in with **GitHub**.
2. Click **Add New…** → **Project** → import **`43611050/filesure-company-search`**.
3. Set these options:
   * **Root Directory:** click **Edit** → choose `frontend`
   * **Framework Preset:** `Vite`
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
4. Open **Environment Variables** and add:
   * **Key:** `VITE_API_BASE_URL`
   * **Value:** your live Render URL **with no trailing slash** (e.g., `[https://filesure-company-search-api.onrender.com](https://filesure-company-search-api.onrender.com)`)
5. Click **Deploy**.

Once Vercel finishes, open the public URL it gives you and run a quick search (like `Vasundhra` or `Everline`) to confirm everything connects end-to-end. *(If you're using Render's free tier, the very first request after a period of inactivity can take ~30–50 seconds while the backend wakes up.)*

Let me know once it's live—or if you want to drop the live URL into your `README.md` before sending it to FileSure!

## User:

> 12/27/2026 15:29:41

team name

## Gemini:

> 12/27/2026 15:29:41 · Helium

It looks like you might be asking about the **Team Name** field on **Vercel** when importing your project, or you're looking for a name for your **FileSure take-home project**.

* **If Vercel is asking for a Team Name:** You can keep it simple and use your own name (e.g., `Madhav`), `madhav-dev`, or `filesure-project`—for a personal Hobby account, it doesn't affect how your site deploys or runs.
* **If you need a name for your project/repo:** `FileSure Company Search` or `filesure-directory` works cleanly and makes the purpose clear to reviewers.

Let me know if you meant a different form field or screen!

## User:

> 12/27/2026 15:31:55

- [image_a482d5.png](https://lh3.googleusercontent.com/gg/AATV_T6tV_igQuthUiWl8pUmp-tKxskYWy7sqzPz4OgN_lwxdFk-yxMB_dzayNfXZgf8QNjFhEslNRVcg-eCfAfK6NU6x5xOqgnQvoGWoEoRDFuBtPVRCG4NLJWdQVZzMBlWtdVZUojfz6wdcTHKfiz2CiuOF0bEtET00C5_oGFHgJ3NGEh0W5EUySI-BlUQGi8VG8SlatjV9X67ols33KuWQ5MG4oEWaF_rKEOaEh70d4NQKgoS6UMTearx_I5xBD38FCHxY60CQr_A9eZo-32Mhua8fmbJWFz66nI) (image/png)

## Gemini:

> 12/27/2026 15:31:55 · Helium

On that Vercel screen, you have two choices because Vercel detected both `backend` (FastAPI) and `frontend` (Vite) in your repo\[image\_a482d5.png\].

Since you already deployed (or are deploying) your backend on **Render**, you only want to deploy the **frontend** on Vercel:

1. Next to **`frontend` (Vite)**, click **`Import single project →`**\[image\_a482d5.png\].
2. On the next screen, open **Environment Variables** and add:
   * **Key:** `VITE_API_BASE_URL`
   * **Value:** your live Render backend URL (with **no** trailing slash, e.g., `[https://filesure-company-search-api.onrender.com](https://filesure-company-search-api.onrender.com)`)
3. Click **Deploy**.

*(Do not click "Import multi-service project" unless you want Vercel to try hosting the FastAPI backend too\[image\_a482d5.png\].)*

Let me know once it finishes deploying—or if you run into any build error on Vercel!

## User:

> 12/27/2026 15:33:42

i dont have env

## Gemini:

> 12/27/2026 15:33:42 · Helium

You don't need a `.env` file on your computer for Vercel. You type the variable directly into Vercel's website under the **Environment Variables** dropdown (you can see that expandable section in your screenshot right below `frontend`)\[image\_a482d5.png\].

Here is what to do:
1. Click **Environment Variables** to expand it\[image\_a482d5.png\].
2. In the **Key** box, type: `VITE_API_BASE_URL`
3. In the **Value** box, paste your **Render backend URL** (the link from your Render dashboard that ends in `.onrender.com`, with **no** trailing slash).
4. Click **Add**, then click **Deploy**.

If your Render backend isn't live yet, you can still click **Deploy** on Vercel right now to get your frontend link up. Once Render finishes building, just go to your Vercel project's **Settings → Environment Variables**, add `VITE_API_BASE_URL` with your Render URL, and trigger a **Redeploy**.

## User:

> 12/27/2026 15:36:02

how to get vite api base url

## Gemini:

> 12/27/2026 15:36:02 · Helium

`VITE_API_BASE_URL` is just the **name** of the setting you give Vercel—its **value** is your live backend URL from **Render**.

### How to get it:
1. Open **[dashboard.render.com](https://dashboard.render.com)** and log in.
2. Click on your deployed backend service (e.g., `filesure-company-search-api`).
3. Right at the top of the page, under the service name, you will see a link ending in **`.onrender.com`** (for example: `[https://filesure-company-search-api.onrender.com](https://filesure-company-search-api.onrender.com)`).
4. **Copy that link** (make sure there is **no `/` at the end**).

### Where to paste it in Vercel:
* **Key:** `VITE_API_BASE_URL`
* **Value:** paste the `.onrender.com` URL you just copied

Once you paste it and click **Add** → **Deploy**, Vercel will automatically connect your live frontend to your live FastAPI backend.

*(If you haven't finished deploying your backend on Render yet, just let me know and I'll walk you through it quickly!)*

## User:

> 12/27/2026 15:39:31

- [image_a4245b.jpg](https://lh3.googleusercontent.com/gg/AATV_T7Q6GkBrTnRR4e-joQc9iZcUWo4cLPRtjKibQvE4yQcBxwx-K1Bp08gNVF57tjDI2rHef71Gifd-pANezGvomH5G2Xl7mTaVl9REfA-H0YqJi4CFNpn6Hf9MBQpCgfUAaSYH3ToD1aV2tmsOKKB7z8RxbvUCAyltncgJLHllknGXj19Kasjq0NYDVlsUDUY6EaTvQ2IaaiLjTkg8PlY9APzN6S6mVgBrFhLysC_j6nXgg0BmOLQnXg5i3W3Vo--tjqy4HV1AJ44qsdDnF9cgm0_AsI-g22V5A) (image/jpeg)

## Gemini:

> 12/27/2026 15:39:31 · Helium

There it is! Your Render backend is **live** (`Deploy succeeded | Live`)\[image\_a4245b.jpg\]. Right in the logs at the bottom, your live backend URL is:

```text
https://filesure-company-search-zyrd.onrender.com
```
\[image\_a4245b.jpg\]

### Copy & paste this into Vercel
1. Go back to your **Vercel** tab (`New Project – Vercel`).
2. Click **`Import single project →`** next to **`frontend` (Vite)** (if you haven't already)\[image\_a482d5.png\].
3. Expand **Environment Variables** and add\[image\_a482d5.png\]:
   * **Key:** `VITE_API_BASE_URL`
   * **Value:** `[https://filesure-company-search-zyrd.onrender.com](https://filesure-company-search-zyrd.onrender.com)`\[image\_a4245b.jpg\]
4. Click **Add**, then click **Deploy**.

### Quick check
You can open **`[https://filesure-company-search-zyrd.onrender.com/readyz](https://filesure-company-search-zyrd.onrender.com/readyz)`** in a new tab right now to verify your live API returns `{"status":"ready","records_loaded":600}`\[image\_a4245b.jpg\].

Once Vercel finishes deploying, share your live Vercel link (or let me know if you run into anything) and we can add both URLs to your `README.md` before you submit!

## User:

> 12/27/2026 15:41:24

- [image_a42063.png](https://lh3.googleusercontent.com/gg/AATV_T6Dk4btzbtuLDkMfb1MLycl7kaoFt1kgBkpGK94W_hKePpgOUKjwoT3EW2ghDkyk1oaltPsfoqgkFN8MMIdoFMwkzURXBMlWfilaAbnVmEYxlrgebt8T5T4T8rf-9AuKkjtJ7h2naVRik5mwlEaBkINqZGG7AypfpmlIG7fpR3VTZXXCYtyjQpnvJ5D0vfc44Cj7du9jb1ka51JcCglF2zOvLz2seXnzAlQxoemFDj8V1hVSjVREujBKS9YegkQ2tpGlMyeknIbX-S1Py6CzxnnVzqHjpaoCg) (image/png)

## Gemini:

> 12/27/2026 15:41:24 · Helium

That setup looks right:
* **Key:** `VITE_API_BASE_URL`
* **Environments:** `Production and Preview`\[image\_a42063.png\]

Before hitting **Deploy**, click the little **eye icon** next to the `Value` box just to double-check there are no extra spaces or a trailing slash—it should read exactly `[https://filesure-company-search-zyrd.onrender.com](https://filesure-company-search-zyrd.onrender.com)`\[image\_a4245b.jpg\] \[image\_a42063.png\].

Once that looks good, click the white **Deploy** button! Vercel will typically finish building in about a minute and give you your live public URL\[image\_a42063.png\]. Let me know what happens once it's done!

## User:

> 12/27/2026 15:44:17

- [image_a4193c.png](https://lh3.googleusercontent.com/gg/AATV_T7SMuA7pKdVwDnNxV_3WeDUDvTNGjkv5gu9wxJOBC2Orw_ygdwnbRTPe7OTQ-vB2n2w7vKFNVbIy0jDp1R5dlscvPnasR0_LnLrN-A9iutUCr1e7MHt2Lnnuus0FWKcEv9D8ivCY13XxXcT7h8CicGlYGH0jhV0BN_ONfjIUcYgm7x_Pvrd70kegnjZSCN7Uvd4wMset6DRc0TPE1wUngCSGkIcwgxpEN8-frI9_gK_CxoNk6LkAI473MJbUpbf-Rv0Sia0Im84jDdtZMCmdwWCFMhH-OzjIi4) (image/png)

## Gemini:

> 12/27/2026 15:44:17 · Helium

It's live! Vercel deployed your project to production in 9 seconds\[image\_a4193c.png\].

Click **Visit** on that screen (or open the link directly) to test your public app\[image\_a4193c.png\]:
* **Live Frontend (Vercel):** `[https://filesure-company-search-one.vercel.app](https://filesure-company-search-one.vercel.app)`\[image\_a4193c.png\]
* **Live Backend API (Render):** `[https://filesure-company-search-zyrd.onrender.com](https://filesure-company-search-zyrd.onrender.com)`\[image\_a4245b.jpg\]
* **API Docs (Swagger):** `[https://filesure-company-search-zyrd.onrender.com/docs](https://filesure-company-search-zyrd.onrender.com/docs)`\[image\_a4245b.jpg\]

Notice the preview thumbnail briefly shows skeleton cards and *"Connecting..."*—that is normal on the first load while the frontend reaches your Render backend\[image\_a4193c.png\]. On Render's free tier, the server goes to sleep after a period of inactivity, so the very first request can take ~30–50 seconds before the 600 companies pop in.

### Quick Final Test
Once the companies load on the live URL, do a 30-second sanity check:
1. Search **`Vasundhra`** to confirm duplicate-name disambiguation works.
2. Search **`Everline`** to confirm previous-name matching works.
3. Click a company card to open the detail drawer and test copying the CIN.

Would you like a quick PowerShell snippet to add your **Live App** and **API Docs** URLs to the top of your `README.md` and push that final polish to GitHub before you send it to FileSure?

## User:

> 12/27/2026 15:46:18

i have done

## Gemini:

> 12/27/2026 15:46:18 · Helium

Awesome—your **FileSure Company Search** project is officially live, tested, and ready to submit!

Here are your three public links in one place so you can easily paste them into your job application or email:
* **Live App (Vercel):** `[https://filesure-company-search-one.vercel.app](https://filesure-company-search-one.vercel.app)`
* **API Docs (Swagger):** `[https://filesure-company-search-zyrd.onrender.com/docs](https://filesure-company-search-zyrd.onrender.com/docs)`
* **GitHub Repository:** `[https://github.com/43611050/filesure-company-search](https://github.com/43611050/filesure-company-search)`\[image\_a4245b.jpg\] \[image\_a4193c.png\]

### Optional Final Polish: Add Live Links to `README.md`
If you want reviewers who open your GitHub repo to see the live app immediately, run this quick snippet in PowerShell to put the links right at the top of `README.md` and push it:

```powershell
cd "C:\Users\G VENU MADHAV\filesure-company-search"

$header = @"
## Live Demo
- **Web App:** https://filesure-company-search-one.vercel.app
- **API Docs (Swagger):** https://filesure-company-search-zyrd.onrender.com/docs
- **Health / Readiness:** https://filesure-company-search-zyrd.onrender.com/readyz

> **Note:** The backend is hosted on Render's free tier, so the very first search after a period of inactivity may take ~30–50 seconds to wake up.

"@

$existing = Get-Content "README.md" -Raw
($header + $existing) | Set-Content "README.md" -Encoding UTF8

git add README.md
git commit -m "Add live deployment links to README"
git push
```

Good luck with your FileSure application! If you'd like help drafting a short, sharp submission message or practicing a few interview questions about your search scoring and architecture, just say the word.

## User:

> 12/28/2026 15:25:25

PS C:\Users\G VENU MADHAV\filesure-company-search>
PS C:\Users\G VENU MADHAV\filesure-company-search> $existing = Get-Content "README.md" -Raw
Get-Content : Cannot find path 'C:\Users\G VENU MADHAV\filesure-company-search\README.md' because it does not exist.
At line:1 char:13
+ $existing = Get-Content "README.md" -Raw
+             ~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (C:\Users\G VENU...earch\README.md:String) [Get-Content], ItemNotFoundEx
   ception
    + FullyQualifiedErrorId : PathNotFound,Microsoft.PowerShell.Commands.GetContentCommand

PS C:\Users\G VENU MADHAV\filesure-company-search> ($header + $existing) | Set-Content "README.md" -Encoding UTF8
PS C:\Users\G VENU MADHAV\filesure-company-search>
PS C:\Users\G VENU MADHAV\filesure-company-search> git add README.md
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
PS C:\Users\G VENU MADHAV\filesure-company-search> git commit -m "Add live deployment links to README"
[main 75543d1] Add live deployment links to README
 1 file changed, 7 insertions(+)
 create mode 100644 README.md
PS C:\Users\G VENU MADHAV\filesure-company-search> git push
Enumerating objects: 4, done.
Counting objects: 100% (4/4), done.
Delta compression using up to 16 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (3/3), 616 bytes | 616.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/43611050/filesure-company-search.git
   bcaa295..75543d1  main -> main
PS C:\Users\G VENU MADHAV\filesure-company-search>

## Gemini:

> 12/28/2026 15:25:25 · Helium

That error just meant `README.md` wasn't created yet, so PowerShell created a new one containing only the 7-line live links header (`75543d1`) and pushed it.

Run this in PowerShell to replace it with the **complete** `README.md` (live links + features, architecture, setup, and scalability plan) and push it to GitHub:

```powershell
cd "C:\Users\G VENU MADHAV\filesure-company-search"

@'
# FileSure — Indian Company Search

A fast, reliable, and responsive company search web application built on FileSure's 600-company dataset using **FastAPI** (Python) and **React + Vite + Tailwind CSS**.

## Live Demo
- **Web App:** https://filesure-company-search-one.vercel.app
- **API Docs (Swagger):** https://filesure-company-search-zyrd.onrender.com/docs
- **Health / Readiness:** https://filesure-company-search-zyrd.onrender.com/readyz

> **Note:** The backend is hosted on Render's free tier, so the very first search after a period of inactivity may take ~30–50 seconds to wake up.

## Key Features
- **Multi-field Weighted Search:** Searches exact/partial **CIN (`company_number`)**, **current company name**, and **previous company name (`old_name`)**.
- **Typo Tolerance & Normalization:** Uses `RapidFuzz` (`WRatio` + `token_set_ratio`) with corporate suffix normalization (`Pvt` -> `Private`, `Ltd` -> `Limited`, punctuation stripping).
- **Disambiguation-First Cards:** Clearly separates duplicate company names by surfacing `CIN`, `status`, `state`, `incorporation year`, and Indian-formatted `paid_up_capital_inr`.
- **Previous Name Highlighting:** Badges companies with recorded former names and flags when a match occurred on `old_name`.
- **Filtering, Sorting & Pagination:** Filter by **State** and **Status** with live facet counts, sort by relevance/name/date/capital, and paginate cleanly.
- **Resilient UX:** Debounced search (`200ms`) with `AbortController` request cancellation, keyboard shortcuts (`/` to search, `Esc` to close), skeleton loaders, error recovery with retry, and `"Did you mean?"` empty-state suggestions.
- **Mobile Responsive:** Dedicated mobile filter modal and slide-over company detail drawer with one-click CIN copy.

## Architecture
```text
filesure-company-search/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI routes, CORS, lifespan startup, /healthz & /readyz
│   │   ├── schemas.py       # Pydantic v2 request/response models
│   │   ├── repository.py    # Loads & pre-normalizes companies.csv into memory once
│   │   └── search.py        # Weighted fuzzy matching & typo suggestions
│   ├── companies.csv        # 600 Indian company records
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx          # Search UI, filters, pagination, detail drawer
    │   └── utils/format.js  # INR compact/exact & date formatting helpers
    └── package.json
```

## Local Setup

### 1. Backend (FastAPI)
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```
- API Docs (Swagger): `http://127.0.0.1:8000/docs`
- Readiness Check: `http://127.0.0.1:8000/readyz`

### 2. Frontend (React + Vite)
```powershell
cd frontend
npm install
npm run dev
```
- App: `http://localhost:5173`

## Scalability Plan (Beyond 600 Records)
The backend isolates data access inside `repository.py`. For millions of MCA records:
1. Replace the in-memory CSV loader with **PostgreSQL + `pg_trgm` trigram indexes** (or OpenSearch/Elasticsearch).
2. Add **Redis caching** for `/api/filters` and frequent search queries.
3. Run stateless backend containers behind a load balancer with health probes (`/healthz`, `/readyz`).
'@ | Set-Content -Path "README.md" -Encoding UTF8

git add README.md
git commit -m "Add complete README with architecture and setup docs"
git push
```

Once that finishes, refresh your GitHub repo and your project is completely wrapped up and ready to share with FileSure!

## User:

> 12/28/2026 15:43:34

i need to change because it is  not open to any one .I need to send chat for recruiters.
Open Environment Variables and add:

Key: VITE_API_BASE_URL

Value: your Render URL with no trailing slash (e.g., [https://filesure-company-search-api.onrender.com](https://filesure-company-search-api.onrender.com))

## Gemini:

> 12/28/2026 15:43:34 · Helium

It sounds like you ran into two things:
1. You want to **update `VITE_API_BASE_URL` on Vercel** to your actual Render URL (`[https://filesure-company-search-zyrd.onrender.com](https://filesure-company-search-zyrd.onrender.com)`)\[image\_a4245b.jpg\] — without any trailing slash.
2. You noticed your live link might **not be open to everyone** (Vercel sometimes enables *Deployment Protection / Vercel Authentication* by default, which asks visitors to log in).

Let's fix both in under two minutes, and then here is a clean message you can send directly to the recruiters.

---

### Step 1: Update `VITE_API_BASE_URL` on Vercel
1. Open your project on **[vercel.com](https://vercel.com)** → **`filesure-company-search`**\[image\_a482d5.png\].
2. Go to **Settings** → **Environment Variables**.
3. Find **`VITE_API_BASE_URL`** and click **Edit** (or add it if it's missing)\[image\_a42063.png\].
4. Set:
   * **Key:** `VITE_API_BASE_URL`
   * **Value:** `[https://filesure-company-search-zyrd.onrender.com](https://filesure-company-search-zyrd.onrender.com)`\[image\_a4245b.jpg\] *(no `/` at the end)*
5. Click **Save**.

---

### Step 2: Make sure the site is public (no login wall)
1. Still in Vercel **Settings**, click **Deployment Protection** in the left menu.
2. Turn **OFF** **Vercel Authentication** (or set it to **Disabled**) so recruiters can open your link without a Vercel account.
3. Click **Save**.
4. Go to the **Deployments** tab → click the **⋯** menu on your latest deployment → **Redeploy** (so the updated environment variable takes effect).

---

### Step 3: Message to send to recruiters
Once you test the link in an **Incognito/Private browser window** and confirm it opens without asking for a login, you can copy and send this:

Hi [Recruiter Name],

Here is my completed FileSure Company Search project:

- **Live Web App:** [https://filesure-company-search-one.vercel.app](https://filesure-company-search-one.vercel.app)
- **API Docs (Swagger):** [https://filesure-company-search-zyrd.onrender.com/docs](https://filesure-company-search-zyrd.onrender.com/docs)
- **GitHub Repository:** [https://github.com/43611050/filesure-company-search](https://github.com/43611050/filesure-company-search)

It's built with **FastAPI + RapidFuzz** on the backend and **React + Vite + Tailwind CSS** on the frontend, featuring weighted fuzzy search, previous-name matching, duplicate-name disambiguation, state/status filtering, and mobile responsiveness.

*(Note: The backend is hosted on Render's free tier, so the very first search after a period of inactivity may take ~30–50 seconds to wake up.)*

Looking forward to your feedback!

Best regards,  
Gudlavalleti Venu Madhav

*(Let me know if you see any login screen or error when testing the link in an Incognito window!)*

## User:

> 12/28/2026 15:45:08

i think these makes any problem

Key: VITE_API_BASE_URLValue: [https://filesure-company-search-zyrd.onrender.com](https://filesure-company-search-zyrd.onrender.com) (no / at the end)

## Gemini:

> 12/28/2026 15:45:08 · Helium

Yes—if the **Markdown link** (`[https://...](https://...)`) was accidentally pasted into Vercel's `Value` field instead of the plain URL, that **will** break your frontend's API calls.

Also, make sure `(no / at the end)` isn't inside the box either.

It should look like this **exact plain text** inside Vercel:
* **Key:** `VITE_API_BASE_URL`
* **Value:** `[https://filesure-company-search-zyrd.onrender.com](https://filesure-company-search-zyrd.onrender.com)`

### How to fix it in 30 seconds:
1. Open your project on **Vercel** → **Settings** → **Environment Variables**.
2. Click **Edit** on `VITE_API_BASE_URL`.
3. Clear the **Value** box completely and paste **only**:
   ```text
   https://filesure-company-search-zyrd.onrender.com
   ```
4. Click **Save**.
5. Go to the **Deployments** tab → click **⋯** on the latest deployment → **Redeploy** (environment variable changes only take effect after a new deploy).

Once it finishes redeploying, open `[https://filesure-company-search-one.vercel.app](https://filesure-company-search-one.vercel.app)` in an **Incognito** window and verify that searching loads results cleanly.

## User:

> 12/28/2026 15:46:40

i know that but i need to send chat to recruiters they may see these key ,value

## Gemini:

> 12/28/2026 15:46:40 · Helium

You're totally right to double-check that—when you send a message to recruiters, you don't want to include `VITE_API_BASE_URL` or any setup instructions. They won't see your Vercel environment variables anyway, and they just need your clean, working links.

Here is a clean, ready-to-send message with no extra keys or values:

---

Hi [Recruiter Name],

I've completed the FileSure Company Search project and deployed it live:

- **Live Web App:** [https://filesure-company-search-one.vercel.app](https://filesure-company-search-one.vercel.app)
- **API Docs (Swagger):** [https://filesure-company-search-zyrd.onrender.com/docs](https://filesure-company-search-zyrd.onrender.com/docs)
- **GitHub Repository:** [https://github.com/43611050/filesure-company-search](https://github.com/43611050/filesure-company-search)

It is built with **FastAPI + RapidFuzz** on the backend and **React + Vite + Tailwind CSS** on the frontend, featuring weighted fuzzy search, previous-name matching, duplicate-name disambiguation, state/status filtering, and mobile responsiveness.

*(Note: The backend runs on Render's free tier, so the very first search after a period of inactivity may take ~30–50 seconds to wake up.)*

Looking forward to your feedback!

Best regards,  
Gudlavalleti Venu Madhav

---

*(Tip: Do one quick click on the Live Web App link in an **Incognito** tab before hitting send to make sure it opens cleanly without asking for a login.)*

## User:

> 12/28/2026 15:47:48

I am saying that these gemini ai chats

## Gemini:

> 12/28/2026 15:47:48 · Helium

Got it—if you mean **sharing this Gemini chat link** with recruiters, it's better **not** to share the chat link itself, because anyone with a Gemini share link can read the entire conversation (including pasted code, screenshots, and uploaded files).

Instead, just copy and send the clean message with your **Live Web App**, **API Docs**, and **GitHub** links—no Gemini chat link needed.

### If you already created a public link for this chat, here's how to remove it:
1. On your computer, go to **gemini.google.com**.
2. At the bottom left, click **Settings** → **Your public links**.
3. Click the **Delete** (trash can) icon next to the chat link you want to remove (or click **Delete all links**).

Once deleted, anyone opening that old link will see a message that the chat no longer exists, while the chat stays private in your own Gemini history. *(Note: If someone already opened the link and clicked "Continue this chat" before you deleted it, their copied version stays in their own history.)*

## User:

> 12/28/2026 15:49:13

no they mentioned that thwy need chats how we prompted with you in this chart  we have key and values

## Gemini:

> 12/28/2026 15:49:13 · Helium

You are totally safe to share this chat with recruiters—**that key and value are not a secret.**

* **`VITE_API_BASE_URL`** is just a configuration variable name that tells your React frontend where to find your backend.
* **`[https://filesure-company-search-zyrd.onrender.com](https://filesure-company-search-zyrd.onrender.com)`** is simply your **public API URL**, which is already visible inside your website's browser code anyway (Vite automatically embeds `VITE_*` variables into the public frontend bundle).

It is **not** a password, database credential, or secret API key—there is no security risk in recruiters seeing it in this chat. You can share your Gemini chat link confidently alongside your live Vercel URL and GitHub repo!

## User:

> 12/28/2026 15:50:00

Thank you

## Gemini:

> 12/28/2026 15:50:00 · Helium

You're very welcome! Best of luck with your FileSure application—your app looks great and is completely ready to share. Feel free to reach out anytime if you want help prepping for the interview or tweaking anything later.

Powered by Gemini Exporter (https://www.ai-chat-exporter.com)
