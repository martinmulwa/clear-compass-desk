import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileCheck, Globe, ArrowRight } from 'lucide-react';
import { OUTCOMES, TESTIMONIALS, type OutcomeItem } from '../data/compassData';

type OutcomeFilter = 'All' | OutcomeItem['category'];

const FILTERS: OutcomeFilter[] = [
  'All',
  'Approved',
  'Concept approved',
  'Live',
];

function StatusIndicator({ status }: { status: OutcomeItem['status'] }) {
  if (status === 'Live') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#0A2342]">
        <Globe className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        <span>Live</span>
      </span>
    );
  }
  if (status === 'Concept approved') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#87631D]">
        <FileCheck className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        <span>Concept approved</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#157A3B]">
      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
      <span>Approved</span>
    </span>
  );
}

export function OutcomesPage() {
  const [filter, setFilter] = useState<OutcomeFilter>('All');

  const visibleOutcomes = useMemo(() => {
    if (filter === 'All') return OUTCOMES;
    return OUTCOMES.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div>
      {/* Institutional Approvals Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFDBD0]">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
              Client Wins &amp; Approvals
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0D1B2A] leading-tight">
              Real approvals. Real results.
            </h1>
            <p className="text-base text-[#4E5D6C] leading-relaxed">
              Verified academic clearances and commercial web launches delivered for postgraduate scholars and small businesses.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter outcomes by approval status"
          >
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0A2342] text-[#FAF8F3] border-[#0A2342]'
                      : 'bg-white text-[#4E5D6C] border-[#DFDBD0] hover:text-[#0D1B2A] hover:border-[#0A2342]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Table & Mobile Stacked Rows */}
        <div className="hidden md:block overflow-x-auto border-t-2 border-[#0D1B2A]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#DFDBD0]">
                <th className="py-3.5 pr-4 font-mono text-xs uppercase tracking-wider text-[#4E5D6C]">
                  Programme / Engagement
                </th>
                <th className="py-3.5 pr-4 font-mono text-xs uppercase tracking-wider text-[#4E5D6C]">
                  Discipline
                </th>
                <th className="py-3.5 pr-4 font-mono text-xs uppercase tracking-wider text-[#4E5D6C]">
                  Outcome
                </th>
                <th className="py-3.5 font-mono text-xs uppercase tracking-wider text-[#4E5D6C]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFDBD0]">
              {visibleOutcomes.map((item) => (
                <tr key={item.id} className="align-top">
                  <td className="py-5 pr-4 font-semibold text-[#0D1B2A] w-1/4">
                    {item.programme}
                  </td>
                  <td className="py-5 pr-4 font-mono text-xs text-[#4E5D6C] w-1/5">
                    {item.discipline}
                  </td>
                  <td className="py-5 pr-4 text-sm text-[#4E5D6C] leading-relaxed">
                    {item.outcome}
                  </td>
                  <td className="py-5 whitespace-nowrap">
                    <StatusIndicator status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked List */}
        <ul className="md:hidden border-t-2 border-[#0D1B2A] divide-y divide-[#DFDBD0]">
          {visibleOutcomes.map((item) => (
            <li key={item.id} className="py-5 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#4E5D6C]">
                  {item.discipline}
                </span>
                <StatusIndicator status={item.status} />
              </div>
              <h2 className="font-serif text-lg font-semibold text-[#0D1B2A]">
                {item.programme}
              </h2>
              <p className="text-sm text-[#4E5D6C] leading-relaxed">
                {item.outcome}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Client Success Stories */}
      <section className="bg-[#F2EFE7] border-y border-[#DFDBD0] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
              Client Success Stories
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D1B2A]">
              In their own words.
            </h2>
            <p className="text-sm sm:text-base text-[#4E5D6C]">
              Reflections from postgraduate candidates whose proposals, Kobo tools, and analyses cleared institutional panels with Clear Compass Desk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0 border-t-2 border-[#0D1B2A]">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.id}
                className="py-7 border-b border-[#DFDBD0] flex flex-col justify-between gap-5"
              >
                <blockquote className="font-serif text-lg sm:text-xl leading-relaxed text-[#0D1B2A]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="text-[#0D1B2A]">
                    <strong className="font-semibold text-sm">{t.name}</strong>
                    <span className="text-[#4E5D6C] ml-2">· {t.role}</span>
                  </span>
                  <span className="font-mono uppercase tracking-wider text-[#87631D]">
                    {t.milestone}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <p className="font-mono text-xs text-[#4E5D6C]">
              Names shortened for client privacy. Full academic references available on request.
            </p>
            <Link
              to="/contact"
              className="min-h-[44px] inline-flex items-center gap-2 bg-[#0A2342] hover:bg-[#06172C] text-[#FAF8F3] text-sm font-medium px-5 py-2.5 rounded-md transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>Book Your Discovery Slot</span>
              <ArrowRight className="w-4 h-4 text-[#D2A74E]" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
