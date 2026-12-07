import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  ChevronUp,
  CalendarCheck,
  Copy,
  Check,
  Globe,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  INTERNATIONAL_RATES,
  PRACTICE_INFO,
  SERVICES,
  USD_RATE,
  type ServiceCategory,
  type ServiceItem,
} from '../data/compassData';
import { buildWhatsAppUrl, copyToClipboard } from '../utils/clipboard';

type Currency = 'KES' | 'USD';

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Proposals',
  'Data & Analysis',
  'Thesis & Lectures',
  'Web SME',
];

function formatNumber(n: number): string {
  return n.toLocaleString('en-US');
}

export function ServicesPage() {
  const navigate = useNavigate();
  const [currency, setCurrency] = useState<Currency>('KES');
  const [category, setCategory] = useState<ServiceCategory>('All');
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'full-proposal': true,
  });
  const [copiedMpesa, setCopiedMpesa] = useState(false);

  const featuredServices = useMemo(
    () => SERVICES.filter((s) => s.featured),
    []
  );

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      const matchesCat = category === 'All' || svc.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.summary.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q) ||
        svc.deliverables.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  function toggleExpand(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handlePreBook(serviceName: string) {
    navigate('/contact', { state: { preselectedService: serviceName } });
  }

  async function handleCopyMpesa() {
    const ok = await copyToClipboard(PRACTICE_INFO.whatsappRaw);
    if (ok) {
      setCopiedMpesa(true);
      setTimeout(() => setCopiedMpesa(false), 1800);
    }
  }

  function renderPrice(svc: ServiceItem) {
    if (svc.kes === null) {
      return (
        <div className="text-left sm:text-right">
          <span className="font-mono text-sm font-semibold text-[#0A2342]">
            {svc.customLabel}
          </span>
        </div>
      );
    }
    const usd = Math.round(svc.kes / USD_RATE);
    return (
      <div className="text-left sm:text-right font-mono tabular-nums">
        {currency === 'KES' ? (
          <>
            <span className="text-[11px] uppercase tracking-wider text-[#4E5D6C] mr-1.5">
              From
            </span>
            <span className="text-base font-semibold text-[#0D1B2A]">
              KES {formatNumber(svc.kes)}
            </span>
            <span className="block text-xs text-[#4E5D6C]">
              approx. ${formatNumber(usd)} USD
            </span>
          </>
        ) : (
          <>
            <span className="text-[11px] uppercase tracking-wider text-[#4E5D6C] mr-1.5">
              From
            </span>
            <span className="text-base font-semibold text-[#0D1B2A]">
              ${formatNumber(usd)} USD
            </span>
            <span className="block text-xs text-[#4E5D6C]">
              approx. KES {formatNumber(svc.kes)}
            </span>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Page Header & Currency Switcher */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-[#DFDBD0]">
        <div className="lg:col-span-8 space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
            Services &amp; Rate Card
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0D1B2A] leading-tight">
            Research services with clear, honest pricing.
          </h1>
          <p className="text-base text-[#4E5D6C] max-w-2xl leading-relaxed">
            Inspect deliverables, toggle between Kenyan Shillings and US Dollars, or pre-book a service directly into the consultation scheduler.
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col sm:items-start lg:items-end gap-2">
          <div
            className="inline-flex border border-[#0A2342] rounded-md overflow-hidden bg-white"
            role="group"
            aria-label="Currency switcher"
          >
            <button
              type="button"
              onClick={() => setCurrency('KES')}
              aria-pressed={currency === 'KES'}
              className={`min-h-[44px] px-4 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                currency === 'KES'
                  ? 'bg-[#0A2342] text-[#FAF8F3]'
                  : 'text-[#0D1B2A] hover:bg-[#F2EFE7]'
              }`}
            >
              KES
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              aria-pressed={currency === 'USD'}
              className={`min-h-[44px] px-4 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                currency === 'USD'
                  ? 'bg-[#0A2342] text-[#FAF8F3]'
                  : 'text-[#0D1B2A] hover:bg-[#F2EFE7]'
              }`}
            >
              USD
            </button>
          </div>
          <p className="font-mono text-[11px] text-[#4E5D6C] tabular-nums">
            Converted at approx. KES {USD_RATE} per USD
          </p>
        </div>
      </div>

      {/* Tier 1: Two Featured Core Engagements */}
      <section aria-labelledby="featured-engagements-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="featured-engagements-heading"
            className="font-serif text-xl sm:text-2xl font-semibold text-[#0D1B2A]"
          >
            Featured Core Engagements
          </h2>
          <p className="font-mono text-xs text-[#4E5D6C]">
            Most requested by postgraduate candidates
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredServices.map((svc) => (
            <article
              key={svc.id}
              className="bg-white border border-[#DFDBD0] rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-mono text-xs text-[#87631D]">
                      {svc.category} · Turnaround: {svc.turnaround}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#0D1B2A]">
                      {svc.name}
                    </h3>
                  </div>
                  {renderPrice(svc)}
                </div>

                <p className="text-sm text-[#4E5D6C] leading-relaxed">
                  {svc.summary}
                </p>

                <ul className="space-y-2 pt-2 border-t border-[#DFDBD0] text-sm text-[#0D1B2A]">
                  {svc.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="font-mono text-xs text-[#87631D] mt-0.5"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handlePreBook(svc.name)}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0A2342] hover:bg-[#06172C] text-[#FAF8F3] text-sm font-medium px-4 py-2.5 rounded-md transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#D2A74E]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Pre-Book This Service</span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Lucas, I’d like to ask about: ${svc.name}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#DFDBD0] hover:border-[#157A3B] text-[#157A3B] text-sm font-medium px-4 py-2.5 rounded-md transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Filter & Search Toolbar + Tier 2 Hairline Index List */}
      <section aria-labelledby="complete-ledger-heading" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <h2
            id="complete-ledger-heading"
            className="font-serif text-xl sm:text-2xl font-semibold text-[#0D1B2A]"
          >
            Complete Service Ledger
          </h2>

          {/* Search Bar */}
          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-[#4E5D6C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by keyword (e.g. SPSS, Kobo)..."
              aria-label="Filter services by keyword"
              className="min-h-[44px] w-full pl-10 pr-9 py-2 bg-white border border-[#DFDBD0] rounded-md text-sm text-[#0D1B2A] placeholder:text-[#4E5D6C]/75"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] inline-flex items-center justify-center text-[#4E5D6C] hover:text-[#0D1B2A] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter services by category"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`min-h-[44px] px-4 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0A2342] text-[#FAF8F3] border-[#0A2342]'
                    : 'bg-white text-[#4E5D6C] border-[#DFDBD0] hover:text-[#0D1B2A] hover:border-[#0A2342]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Hairline-Divided Index List */}
        {filteredServices.length === 0 ? (
          <div className="border-y border-[#DFDBD0] py-12 text-center space-y-3 bg-white rounded-md px-4">
            <p className="font-serif text-lg text-[#0D1B2A]">
              No services match “{query}” in {category}.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="min-h-[44px] inline-flex items-center px-4 py-2 border border-[#0A2342] text-sm font-medium text-[#0A2342] rounded-md hover:bg-[#0A2342] hover:text-[#FAF8F3] transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="border-t-2 border-[#0D1B2A] divide-y divide-[#DFDBD0]">
            {filteredServices.map((svc) => {
              const isExpanded = !!expandedIds[svc.id];
              return (
                <li key={svc.id} className="py-5 sm:py-6">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                    <div className="sm:col-span-8 space-y-1.5">
                      <p className="font-mono text-xs text-[#87631D] tabular-nums">
                        {svc.code} · {svc.category} · {svc.turnaround}
                      </p>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0D1B2A]">
                        {svc.name}
                      </h3>
                      <p className="text-sm text-[#4E5D6C] max-w-2xl leading-relaxed">
                        {svc.summary}
                      </p>
                    </div>

                    <div className="sm:col-span-4 flex flex-col sm:items-end gap-3">
                      {renderPrice(svc)}
                      <button
                        type="button"
                        onClick={() => toggleExpand(svc.id)}
                        aria-expanded={isExpanded}
                        className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#0A2342] hover:underline cursor-pointer self-start sm:self-end"
                      >
                        <span>
                          {isExpanded ? 'Hide deliverables' : 'View deliverables'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-dashed border-[#DFDBD0] bg-[#F2EFE7]/70 rounded-md p-4 sm:p-5 space-y-4">
                      <ul className="space-y-1.5 text-sm text-[#0D1B2A]">
                        {svc.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="font-mono text-xs text-[#87631D] mt-0.5"
                              aria-hidden="true"
                            >
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handlePreBook(svc.name)}
                          className="min-h-[44px] inline-flex items-center gap-2 bg-[#0A2342] hover:bg-[#06172C] text-[#FAF8F3] text-xs sm:text-sm font-medium px-4 py-2 rounded-md transition-colors cursor-pointer"
                        >
                          <CalendarCheck className="w-4 h-4 text-[#D2A74E]" strokeWidth={1.75} aria-hidden="true" />
                          <span>Pre-Book This Service</span>
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Lucas, I’d like to ask about: ${svc.name}`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#157A3B] hover:underline px-2 py-2"
                        >
                          <WhatsAppIcon className="w-4 h-4 shrink-0" />
                          <span>Ask about this on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Payment Terms & International Student Desk */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Local Payment Terms */}
        <div className="lg:col-span-5 bg-[#F2EFE7] border border-[#DFDBD0] rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
              Payment Terms
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#0D1B2A]">
              Clear local &amp; global settlement
            </h2>
            <p className="text-sm text-[#4E5D6C] leading-relaxed">
              Rates reflect academic complexity and sample scope. You receive a confirmed final quote after a free 15-minute discovery consultation.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#DFDBD0]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#4E5D6C]">
                  M-Pesa / Pochi la Biashara
                </p>
                <p className="font-mono text-base font-semibold text-[#0D1B2A] tabular-nums">
                  {PRACTICE_INFO.mpesaDisplay}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyMpesa}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DFDBD0] hover:border-[#0A2342] rounded-md text-xs font-mono text-[#0D1B2A] transition-colors cursor-pointer"
              >
                {copiedMpesa ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#157A3B]" strokeWidth={2} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy M-Pesa</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-[#4E5D6C]">
              International clients: settled via PayPal or Wise.
            </p>
          </div>
        </div>

        {/* International Student Desk with Subtle Vector Meridian Graphic */}
        <div className="lg:col-span-7 relative overflow-hidden bg-[#0A2342] text-[#FAF8F3] border border-[#06172C] rounded-md p-6 sm:p-8 flex flex-col justify-between gap-6">
          {/* Subtle vector meridian graphic */}
          <svg
            viewBox="0 0 260 260"
            className="absolute -right-10 -bottom-10 w-64 h-64 text-[#FAF8F3] opacity-[0.07] pointer-events-none"
            aria-hidden="true"
            fill="none"
          >
            <circle cx="130" cy="130" r="110" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="130" cy="130" rx="58" ry="110" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="130" cy="130" rx="110" ry="42" stroke="currentColor" strokeWidth="1.5" />
            <line x1="20" y1="130" x2="240" y2="130" stroke="currentColor" strokeWidth="1.5" />
            <line x1="130" y1="20" x2="130" y2="240" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 space-y-5">
            <div className="flex items-center gap-2 text-[#D2A74E]">
              <Globe className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-widest">
                International Student Desk
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              <dl className="space-y-3">
                {INTERNATIONAL_RATES.map((rate) => (
                  <div
                    key={rate.label}
                    className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[#1A385C]"
                  >
                    <dt className="text-sm text-[#D8E0EA]">{rate.label}</dt>
                    <dd className="font-mono text-base font-semibold text-[#FAF8F3] tabular-nums">
                      {rate.price}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="space-y-2.5 text-sm text-[#D8E0EA] leading-relaxed">
                <p>
                  <span className="font-semibold text-[#FAF8F3]">Payment:</span> PayPal or Wise.
                </p>
                <p>
                  <span className="font-semibold text-[#FAF8F3]">Plan:</span> Two instalments—50% deposit to begin, clearing the balance as completed work is delivered.
                </p>
                <p className="text-xs text-[#9FB0C4]">
                  Same Grade A standards at a global rate.
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => handlePreBook('International student package')}
              className="min-h-[44px] inline-flex items-center gap-2 bg-[#FAF8F3] text-[#0A2342] hover:bg-[#F2EFE7] text-sm font-medium px-4 py-2.5 rounded-md transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Pre-Book International Package</span>
            </button>
            <a
              href={buildWhatsAppUrl(
                "Hello Lucas, I'm an international student and would like help with my research."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 bg-[#157A3B] hover:bg-[#116430] text-white text-sm font-medium px-4 py-2.5 rounded-md transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp {PRACTICE_INFO.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
