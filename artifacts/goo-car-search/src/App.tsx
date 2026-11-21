import { type ReactNode, useMemo, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { useListFaults, type Fault, type ListFaultsParams } from '@workspace/api-client-react';
import {
  AlertTriangle, ArrowRight, CarFront, ChevronRight, CircleDot, Clock3,
  Cog, HelpCircle, Search, ShieldCheck, SlidersHorizontal, Thermometer, Wrench, X, Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Home() {
  const [term, setTerm] = useState('');
  const [submittedTerm, setSubmittedTerm] = useState('');
  const [category, setCategory] = useState('All topics');
  const [urgency, setUrgency] = useState('Any urgency');
  const [selected, setSelected] = useState<Fault | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories: { name: string; icon: LucideIcon }[] = [
    { name: 'Engine', icon: Cog },
    { name: 'Brakes', icon: CircleDot },
    { name: 'Electrical', icon: Zap },
    { name: 'Cooling', icon: Thermometer },
    { name: 'Tyres & wheels', icon: CarFront },
    { name: 'Transmission', icon: Wrench },
  ];
  const normalized = submittedTerm.trim().toLowerCase();
  const hasFilters = Boolean(submittedTerm.trim()) || category !== 'All topics' || urgency !== 'Any urgency';
  const searchFilters: ListFaultsParams = {
    ...(submittedTerm.trim() ? { q: submittedTerm.trim() } : {}),
    ...(category !== 'All topics' ? { category: category as ListFaultsParams['category'] } : {}),
    ...(urgency !== 'Any urgency' ? { urgency: urgency as ListFaultsParams['urgency'] } : {}),
  };
  const allFaultsQuery = useListFaults();
  const filteredFaultsQuery = useListFaults(searchFilters, {
    query: { enabled: hasFilters },
  });
  const allFaults = allFaultsQuery.data ?? [];
  const filteredFaults = filteredFaultsQuery.data ?? [];
  const results = useMemo(() => {
    const list = hasFilters ? filteredFaults : allFaults;
    if (!hasFilters) {
      const featured = ['engine-misfire', 'check-engine', 'battery-no-start', 'brake-noise', 'overheating', 'flat-tire'];
      return list.filter((fault) => featured.includes(fault.id));
    }
    return list;
  }, [allFaults, filteredFaults, hasFilters]);
  const resultsLoading = hasFilters
    ? filteredFaultsQuery.isLoading
    : allFaultsQuery.isLoading;
  const resultsError = hasFilters
    ? filteredFaultsQuery.isError
    : allFaultsQuery.isError;
  const retryResults = () => {
    if (hasFilters) {
      void filteredFaultsQuery.refetch();
    } else {
      void allFaultsQuery.refetch();
    }
  };

  const submitSearch = (value = term) => {
    setTerm(value);
    setSubmittedTerm(value);
    setCategory('All topics');
    window.setTimeout(() => document.getElementById('reference-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  };

  const pickCategory = (value: string) => {
    setCategory(value);
    setSubmittedTerm('');
    setTerm('');
    setUrgency('Any urgency');
    window.setTimeout(() => document.getElementById('reference-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  };

  const clearSearch = () => {
    setTerm('');
    setSubmittedTerm('');
    setCategory('All topics');
    setUrgency('Any urgency');
  };

  return (
    <main className="goo-shell min-h-[100dvh]">
      <section className="mx-auto max-w-[1000px] px-5 pb-10 pt-8 text-center sm:px-8 sm:pt-12">
        <button
          onClick={clearSearch}
          className="enter goo-wordmark mx-auto block text-[68px] leading-none text-[#194e42] sm:text-[88px]"
          aria-label="goo home"
          data-testid="button-goo-home"
        >
          <span aria-hidden="true">g<span className="goo-wheel" /><span className="goo-wheel" /></span>
        </button>
        <div className="enter-delay mt-3 text-[11px] font-medium text-[#5e6b67] sm:text-xs">
          A practical reference library
        </div>
        <div className="enter-delay mt-4 inline-flex items-center gap-2 rounded-full border border-[#dcd8cd] bg-[#f9f7ef] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[.13em] text-[#507063] sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e39a56]" /> Car trouble, made clearer
        </div>
        <h1 className="enter mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-.045em] text-[#193b35] sm:text-[44px]">
          Something’s up<br className="sm:hidden" /> with your car?
        </h1>
        <p className="enter-delay mx-auto mt-3 max-w-[550px] text-[14px] leading-6 text-[#61716c] sm:text-[15px]">
          Start with what you’ve noticed. Get a clearer idea of what it could mean and what to do next.
        </p>
        <form
          className="enter-delay mx-auto mt-6 flex max-w-[720px] items-center rounded-[19px] border border-[#d6d7cc] bg-[#fffefa] p-2 shadow-[0_12px_36px_rgba(39,63,53,.09)] transition focus-within:border-[#67907f] focus-within:shadow-[0_12px_40px_rgba(39,93,73,.13)]"
          onSubmit={(event) => { event.preventDefault(); submitSearch(); }}
          role="search"
        >
          <Search className="ml-3 h-5 w-5 shrink-0 text-[#71827a]" strokeWidth={2} />
          <input
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Describe a symptom or enter a code (e.g. P0301)"
            aria-label="Search car symptoms or fault codes"
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-left text-[14px] text-[#193b35] outline-none placeholder:text-[#98a29d] sm:text-[15px]"
            data-testid="input-car-search"
          />
          {term && <button type="button" onClick={() => { setTerm(''); setSubmittedTerm(''); }} aria-label="Clear search" className="mr-1 rounded-full p-2 text-[#77837d] hover:bg-[#f0efe7]" data-testid="button-clear-search"><X size={16} /></button>}
          <button type="submit" className="flex shrink-0 items-center gap-2 rounded-[13px] bg-[#205b4c] px-4 py-3 text-[13px] font-semibold text-[#f9f8f2] transition hover:bg-[#18483d] sm:px-5" data-testid="button-search">
            <span className="hidden sm:inline">Search</span><ArrowRight size={17} />
          </button>
        </form>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[12px] text-[#73817a]">
          <span className="mr-1">Try</span>
          {['engine shaking', 'battery light', 'P0301'].map((suggestion) => (
            <button key={suggestion} onClick={() => submitSearch(suggestion)} className="rounded-full border border-[#dddcd2] bg-[#f8f6ee] px-3 py-1.5 text-[#53665e] transition hover:border-[#9cad9f] hover:bg-[#efefe6]" data-testid={`button-suggestion-${suggestion.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{suggestion}</button>
          ))}
        </div>
        <div className="mx-auto mt-7 flex max-w-[680px] items-start justify-center gap-2.5 rounded-xl bg-[#e9efe8]/75 px-4 py-3 text-left text-[12px] leading-5 text-[#50665b]">
          <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#39715c]" />
          <span><strong className="font-semibold text-[#304f41]">A starting point, not a diagnosis.</strong> goo uses a curated reference library—not live web search. A qualified mechanic can confirm what’s really going on.</span>
        </div>
        <a href="#about" className="mt-4 inline-block text-[11px] font-medium text-[#64756b] underline decoration-[#c5cec3] underline-offset-4 transition hover:text-[#2b705b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b705b]" data-testid="link-about">About goo</a>
      </section>

      <section className="mx-auto max-w-[1160px] px-5 pb-12 pt-4 sm:px-8 lg:px-10">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#9b7956]">Browse by system</p>
            <h2 className="mt-1 text-[22px] font-semibold tracking-[-.035em] text-[#203d36]">What are you noticing?</h2>
          </div>
          <span className="hidden text-[12px] text-[#89918a] sm:block">Choose a topic to explore the library</span>
        </div>
        <div className="hide-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {categories.map(({ name, icon: Icon }) => {
            const count = allFaults.filter((fault) => fault.category === name).length;
            const countLabel = allFaultsQuery.isLoading || allFaultsQuery.isError
              ? 'guides'
              : `${count} ${count === 1 ? 'guide' : 'guides'}`;
            return (
            <button key={name} onClick={() => pickCategory(name)} className={`group min-w-[148px] rounded-[17px] border px-4 py-4 text-left transition hover:-translate-y-0.5 hover:border-[#b7c4b7] hover:bg-[#fffefa] sm:min-w-0 ${category === name ? 'border-[#6d9580] bg-[#f3f5ec]' : 'border-[#e0ddd3] bg-[#f9f7f0]'}`} data-testid={`button-category-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
              <div className={`mb-3 grid h-9 w-9 place-items-center rounded-xl ${category === name ? 'bg-[#dce9dd] text-[#2d674f]' : 'bg-[#eeeee5] text-[#587167]'}`}><Icon size={18} strokeWidth={1.8} /></div>
              <div className="text-[13px] font-semibold text-[#344e45]">{name}</div>
              <div className="mt-1 text-[11px] text-[#8b938b]">{countLabel}</div>
            </button>
          )})}
        </div>
      </section>

      <section id="reference-results" className="mx-auto max-w-[1160px] scroll-mt-8 px-5 pb-20 sm:px-8 lg:px-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#dedbd1] pt-7">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[#9b7956]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e39a56]" /> Fault reference library
            </div>
            <h2 className="mt-2 text-[24px] font-semibold tracking-[-.04em] text-[#203d36]">
              {normalized ? `Results for “${submittedTerm}”` : category !== 'All topics' ? category : 'Common things to check'}
            </h2>
            <p className="mt-1 text-[13px] text-[#78857e]">{resultsLoading ? 'Loading guides…' : `${results.length} ${results.length === 1 ? 'guide' : 'guides'} in this view`}</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setFiltersOpen(!filtersOpen)} className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-semibold transition ${filtersOpen || urgency !== 'Any urgency' ? 'border-[#8ba08e] bg-[#eaf0e8] text-[#305c48]' : 'border-[#d8d9ce] bg-[#fbfaf5] text-[#53665e]'}`} aria-expanded={filtersOpen} data-testid="button-toggle-filters">
              <SlidersHorizontal size={15} /> Refine{urgency !== 'Any urgency' ? ' · 1' : ''}
            </button>
            {(normalized || category !== 'All topics' || urgency !== 'Any urgency') && <button onClick={clearSearch} className="rounded-full px-2 py-2 text-[12px] font-medium text-[#718078] hover:text-[#264f40]" data-testid="button-reset-results">Reset</button>}
          </div>
        </div>

        {filtersOpen && <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#deddd2] bg-[#f8f7f0] p-4 enter">
          <span className="mr-1 text-[12px] font-semibold text-[#586a61]">Urgency</span>
          {['Any urgency', 'Stop safely', 'Address soon', 'Monitor'].map((option) => (
            <button key={option} onClick={() => setUrgency(option)} className={`rounded-full border px-3 py-1.5 text-[12px] transition ${urgency === option ? 'border-[#2f6a52] bg-[#2f6a52] text-white' : 'border-[#d9d9cd] bg-[#fbfaf5] text-[#596b62] hover:border-[#94a697]'}`} data-testid={`filter-urgency-${option.toLowerCase().replaceAll(' ', '-')}`}>{option}</button>
          ))}
        </div>}

        {resultsLoading ? (
          <div className="rounded-[22px] border border-[#e0ddd3] bg-[#fffefa] px-6 py-12 text-center text-[13px] text-[#718078]" role="status" aria-live="polite">
            Loading fault guides…
          </div>
        ) : resultsError ? (
          <div className="rounded-[22px] border border-[#e4c7ba] bg-[#fbf1eb] px-6 py-10 text-center" role="alert">
            <h3 className="text-[17px] font-semibold text-[#704a3d]">Fault guides could not be loaded</h3>
            <p className="mt-2 text-[13px] leading-5 text-[#806b61]">Check the database connection and try again.</p>
            <button onClick={retryResults} className="mt-4 rounded-full bg-[#205b4c] px-4 py-2.5 text-[12px] font-semibold text-white hover:bg-[#18483d]" data-testid="button-retry-guides">Try again</button>
          </div>
        ) : results.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {results.map((fault, index) => (
              <button key={fault.id} onClick={() => setSelected(fault)} className={`group flex min-h-[164px] flex-col rounded-[18px] border border-[#e0ddd3] bg-[#fffefa] p-5 text-left transition hover:-translate-y-0.5 hover:border-[#b7c6b8] hover:shadow-[0_12px_28px_rgba(39,63,53,.07)] enter ${index > 1 ? 'enter-delay' : ''}`} data-testid={`card-fault-${fault.id}`}>
                <div className="flex w-full items-center justify-between gap-3">
                  <span className="rounded-full bg-[#edf1e9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.09em] text-[#55705f]">{fault.category}</span>
                  <span className={`flex items-center gap-1.5 text-[11px] font-medium ${fault.urgency === 'Stop safely' ? 'text-[#a34d36]' : fault.urgency === 'Address soon' ? 'text-[#9b7443]' : 'text-[#687d69]'}`}>
                    {fault.urgency === 'Stop safely' ? <AlertTriangle size={13} /> : <Clock3 size={13} />}{fault.urgency}
                  </span>
                </div>
                <div className="mt-4 flex w-full items-start justify-between gap-4">
                  <span className="text-[17px] font-semibold tracking-[-.025em] text-[#24443a]">{fault.title}</span>
                  <ChevronRight className="mt-0.5 shrink-0 text-[#92a098] transition group-hover:translate-x-0.5 group-hover:text-[#2d6752]" size={18} />
                </div>
                <p className="mt-2 line-clamp-2 text-[13px] leading-5 text-[#78847d]">{fault.summary}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {fault.codes.length > 0 ? fault.codes.slice(0, 2).map((code) => <span key={code} className="rounded-md bg-[#f2f1e9] px-2 py-1 font-mono text-[10px] text-[#62736b]">{code}</span>) : fault.symptoms.slice(0, 1).map((symptom) => <span key={symptom} className="rounded-md bg-[#f2f1e9] px-2 py-1 text-[10px] text-[#62736b]">{symptom}</span>)}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-[22px] border border-dashed border-[#cfd4c9] bg-[#f8f7f0] px-6 py-12 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#e9eee6] text-[#587567]"><HelpCircle size={22} /></div>
            <h3 className="mt-4 text-[18px] font-semibold text-[#304b41]">No close matches yet</h3>
            <p className="mx-auto mt-2 max-w-[400px] text-[13px] leading-6 text-[#77837b]">Try a shorter symptom, another word, or an OBD-II code such as P0301. This local library covers common issues, not every vehicle fault.</p>
            <button onClick={clearSearch} className="mt-5 rounded-full bg-[#205b4c] px-4 py-2.5 text-[12px] font-semibold text-white hover:bg-[#18483d]" data-testid="button-empty-reset">Show common guides</button>
          </div>
        )}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#e1ddd0] bg-[#f4f1e7] p-4 text-[12px] leading-5 text-[#6b746d]">
          <AlertTriangle size={17} className="mt-0.5 shrink-0 text-[#a57946]" />
          <p><strong className="font-semibold text-[#4c5e53]">Please put safety first.</strong> If your vehicle feels unsafe, a red warning light is on, or you notice smoke, fire, or loss of braking or steering, stop somewhere safe and contact local roadside assistance. This library is general information only.</p>
        </div>
      </section>

      <footer id="about" className="border-t border-[#ddd9ce] bg-[#eeece2]">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-4 px-5 py-7 text-[12px] text-[#748079] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div className="flex items-center gap-2 text-[#476456]">
            <span className="text-[19px] goo-wordmark" aria-hidden="true">g<span className="goo-wheel" /><span className="goo-wheel" /></span>
            <span>Plain-language car fault references, wherever you drive.</span>
          </div>
          <span>Curated library · English-language information · Not a live search engine</span>
        </div>
      </footer>

      {selected && <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#172d27]/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-6" onClick={() => setSelected(null)}>
        <section role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(event) => event.stopPropagation()} className="max-h-[92dvh] w-full max-w-[700px] overflow-y-auto rounded-t-[26px] border border-[#e0ded3] bg-[#fbfaf5] p-6 shadow-[0_24px_80px_rgba(20,42,34,.25)] enter sm:rounded-[24px] sm:p-8">
          <div className="flex items-start justify-between gap-5">
            <div>
              <span className="rounded-full bg-[#eaf0e8] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.1em] text-[#50715e]">{selected.category}</span>
              <h2 id="detail-title" className="mt-4 text-[26px] font-semibold tracking-[-.04em] text-[#203d36] sm:text-[30px]">{selected.title}</h2>
              <p className="mt-2 max-w-[550px] text-[14px] leading-6 text-[#707e76]">{selected.summary}</p>
            </div>
            <button onClick={() => setSelected(null)} aria-label="Close details" className="rounded-full bg-[#efeee6] p-2.5 text-[#63736a] transition hover:bg-[#e3e5da]" data-testid="button-close-detail"><X size={18} /></button>
          </div>
          <div className={`mt-5 flex items-start gap-3 rounded-xl px-4 py-3 text-[13px] leading-5 ${selected.urgency === 'Stop safely' ? 'bg-[#f5e9df] text-[#844a36]' : 'bg-[#edf0e7] text-[#4d6657]'}`}>
            {selected.urgency === 'Stop safely' ? <AlertTriangle size={17} className="mt-0.5 shrink-0" /> : <Clock3 size={17} className="mt-0.5 shrink-0" />}
            <span><strong className="font-semibold">Suggested urgency: {selected.urgency}.</strong> This is general guidance; your vehicle’s manual and local conditions take priority.</span>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <DetailList title="What you may notice" items={selected.symptoms} />
            <DetailList title="Possible causes" items={selected.causes} />
          </div>
          <div className="mt-6 rounded-2xl border border-[#e0ddd2] bg-[#f5f3eb] p-5">
            <h3 className="flex items-center gap-2 text-[14px] font-semibold text-[#345346]"><Wrench size={16} /> Practical checks</h3>
            <ol className="mt-3 space-y-3">
              {selected.checks.map((check, index) => <li key={check} className="flex gap-3 text-[13px] leading-5 text-[#65746c]"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e2e9de] text-[10px] font-bold text-[#496653]">{index + 1}</span>{check}</li>)}
            </ol>
          </div>
          {selected.codes.length > 0 && <div className="mt-5 flex flex-wrap items-center gap-2 text-[12px] text-[#77837c]"><span className="font-semibold text-[#53685b]">Related codes</span>{selected.codes.map((code) => <span key={code} className="rounded-md bg-[#eeede4] px-2 py-1 font-mono text-[11px] text-[#52675b]">{code}</span>)}</div>}
          <div className="mt-5 flex items-start gap-2.5 border-t border-[#e1ded3] pt-5 text-[12px] leading-5 text-[#78817a]">
            <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#4e8067]" />
            <p><strong className="text-[#53675a]">Safety note:</strong> Do not work under an unsupported vehicle, touch hot or moving parts, or continue driving if control or braking is affected. These checks are not a substitute for a qualified mechanic’s inspection.</p>
          </div>
          <button onClick={() => setSelected(null)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#205b4c] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#18483d]" data-testid="button-done-detail">Back to guides <ArrowRight size={16} /></button>
        </section>
      </div>}
    </main>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-[13px] font-semibold text-[#345346]">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => <li key={item} className="flex gap-2.5 text-[13px] leading-5 text-[#69776f]"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d59054]" />{item}</li>)}
      </ul>
    </div>
  );
}

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
