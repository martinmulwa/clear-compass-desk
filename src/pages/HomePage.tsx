import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileSpreadsheet,
  Award,
  CheckCircle2,
  BookOpen,
  Compass,
  MapPin,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { FOUNDER_AVATAR_DATA_URI } from '../assets/founderAvatar';
import {
  LEDGER_METRICS,
  PRACTICE_INFO,
  WORKFLOW_STEPS,
  COVERAGE_AREAS,
} from '../data/compassData';
import { buildWhatsAppUrl } from '../utils/clipboard';

const DIRECTORY_CARDS = [
  {
    to: '/services',
    kicker: '01 · Rate Card & Packages',
    title: 'Services & Transparent Pricing',
    description:
      'Proposals, single chapters, KoboToolbox deployment, SPSS/R data analysis, thesis tiers, online nursing lectures, and SME websites in KES or USD.',
    cta: 'View full rate card',
    icon: FileSpreadsheet,
  },
  {
    to: '/credentials',
    kicker: '02 · Academic Dossier',
    title: 'Founder & Credentials',
    description:
      'Led by Lucas Ruwah (BSN, MPH Candidate, TVET Certified Trainer & Assessor, OSF Researcher, and 2026 Nairobi Hospital Symposium speaker).',
    cta: 'Inspect credentials',
    icon: Award,
  },
  {
    to: '/outcomes',
    kicker: '03 · Evidence & Testimonials',
    title: 'Client Wins & Stories',
    description:
      'Filterable postgraduate approvals across Nursing Education, MPH, Bioethics, and Maternal & Child Health—alongside client reflections.',
    cta: 'Browse approvals',
    icon: CheckCircle2,
  },
  {
    to: '/publications',
    kicker: '04 · Scholarly Record',
    title: 'Publications & OSF Protocol',
    description:
      'Peer-reviewed co-authored studies, 2026 scoping review, APA citation copier, and ethics-cleared MPH protocol reference.',
    cta: 'Open bibliography',
    icon: BookOpen,
  },
];

export function HomePage() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const defaultWaUrl = buildWhatsAppUrl(
    "Hello Lucas, I'd like help with my research."
  );

  return (
    <div>
      {/* Hero Section: Asymmetric 12-column editorial spread */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 6 Columns */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-7">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
                Parklands, Nairobi · Serving Kenya &amp; Online Worldwide
              </p>

              <h1 className="font-serif font-semibold text-[#0D1B2A] tracking-tight leading-[1.06] text-[clamp(2.15rem,4.1vw,3.5rem)]">
                Your research partner for proposals, theses and data.
              </h1>

              <p className="text-base sm:text-lg text-[#4E5D6C] max-w-xl leading-relaxed">
                Proposals, thesis support, and website development for Kenyan students and SMEs. Methods that faculty panels approve—from a researcher who publishes his own work.
              </p>
            </div>

            {/* Founder Identity Row */}
            <div className="py-4 border-y border-[#DFDBD0] flex items-center gap-4">
              {!avatarFailed ? (
                <img
                  src={FOUNDER_AVATAR_DATA_URI}
                  alt="Lucas Ruwah"
                  width={48}
                  height={48}
                  decoding="sync"
                  onError={() => setAvatarFailed(true)}
                  className="w-12 h-12 rounded-full object-cover object-top shrink-0 border border-[#D2A74E]/60 bg-[#0A2342]"
                />
              ) : (
                <div
                  className="w-12 h-12 rounded-full bg-[#0A2342] text-[#D2A74E] font-mono font-semibold text-sm flex items-center justify-center shrink-0 tracking-wider border border-[#D2A74E]/40"
                  aria-hidden="true"
                >
                  LR
                </div>
              )}
              <div className="min-w-0">
                <p className="font-semibold text-[#0D1B2A] text-sm sm:text-base">
                  {PRACTICE_INFO.founder}, Founder
                </p>
                <p className="text-xs sm:text-sm text-[#4E5D6C] leading-snug">
                  {PRACTICE_INFO.credentialsLine}
                </p>
              </div>
            </div>

            {/* Primary Action Row */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#157A3B] hover:bg-[#116430] text-white text-sm font-medium px-5 py-3 rounded-md transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Chat on WhatsApp Now</span>
              </a>

              <Link
                to="/services"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#0A2342] text-[#0A2342] hover:bg-[#0A2342] hover:text-[#FAF8F3] text-sm font-medium px-5 py-3 rounded-md transition-colors whitespace-nowrap"
              >
                <span>See Services &amp; Rates</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right 6 Columns: Official Clear Compass Desk Branded Visual */}
          <div className="lg:col-span-6">
            <div className="w-full rounded-md overflow-hidden border border-[#DFDBD0] bg-[#0A2342] shadow-sm">
              {!heroImgFailed ? (
                <picture>
                  <source
                    srcSet="/hero-compass-640.webp 640w, /hero-compass.webp 1200w"
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    type="image/webp"
                  />
                  <img
                    src="/hero-compass.jpg"
                    srcSet="/hero-compass-640.jpg 640w, /hero-compass.jpg 1200w"
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    alt="Clear Compass Desk — Research, Proposals, and Thesis advisory for Kenyan students and SMEs, featuring a brass compass on research texts"
                    width={1200}
                    height={800}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[3/2] object-cover block"
                  />
                </picture>
              ) : (
                <div className="w-full aspect-[3/2] bg-[#0A2342] text-[#FAF8F3] p-8 flex flex-col items-center justify-center text-center gap-4">
                  <BrandMark className="w-20 h-20" tone="gold-on-dark" />
                  <div>
                    <p className="font-serif text-2xl font-semibold">
                      Clear <span className="text-[#D2A74E]">Compass</span> Desk
                    </p>
                    <p className="font-mono text-xs uppercase tracking-widest text-[#9FB0C4] mt-2">
                      Research · Proposals · Thesis
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4-Column Practice Ledger Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DFDBD0] bg-white rounded-md divide-y sm:divide-y-0 sm:divide-x divide-[#DFDBD0]">
          {LEDGER_METRICS.map((item) => (
            <div key={item.label} className="p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#4E5D6C]">
                {item.label}
              </p>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#0A2342] mt-1 tabular-nums">
                {item.value}
              </p>
              <p className="text-xs text-[#4E5D6C] mt-1">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4-Step Advisory Workflow Strip */}
      <section className="bg-[#F2EFE7] border-y border-[#DFDBD0] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-[#87631D] mb-2">
              Advisory Workflow
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D1B2A]">
              From initial topic to panel clearance in four structured steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((wf) => (
              <div
                key={wf.step}
                className="bg-white border border-[#DFDBD0] rounded-md p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold text-[#87631D] tabular-nums">
                      Step {wf.step}
                    </span>
                    <Compass
                      className="w-4 h-4 text-[#0A2342]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base font-semibold text-[#0D1B2A] mb-2">
                    {wf.title}
                  </h3>
                  <p className="text-sm text-[#4E5D6C] leading-relaxed">
                    {wf.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Directory Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#87631D] mb-2">
              Practice Index
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D1B2A]">
              Explore services, verifiable credentials, and published work.
            </h2>
          </div>
          <Link
            to="/contact"
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#0A2342] hover:underline whitespace-nowrap"
          >
            <MapPin className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Parklands Map &amp; Booking</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DIRECTORY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group bg-white border border-[#DFDBD0] hover:border-[#0A2342] rounded-md p-6 sm:p-7 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#87631D]">
                      {card.kicker}
                    </span>
                    <Icon
                      className="w-5 h-5 text-[#0A2342]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0D1B2A] group-hover:text-[#0A2342] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#4E5D6C] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#DFDBD0] flex items-center justify-between text-sm font-medium text-[#0A2342]">
                  <span>{card.cta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Quiet Coverage Strip */}
        <div className="mt-10 pt-6 border-t border-[#DFDBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#4E5D6C]">
          <p>
            <span className="font-medium text-[#0D1B2A]">Field &amp; Consultation Areas:</span>{' '}
            {COVERAGE_AREAS.join(' · ')} · Online across Kenya &amp; internationally.
          </p>
          <Link
            to="/contact"
            className="font-medium text-[#0A2342] hover:underline whitespace-nowrap"
          >
            Schedule a slot &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
