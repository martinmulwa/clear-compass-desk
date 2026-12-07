import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BookOpenCheck,
  Mic,
  ShieldCheck,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  COVERAGE_AREAS,
  CREDENTIALS,
  PRACTICE_INFO,
} from '../data/compassData';
import { buildWhatsAppUrl } from '../utils/clipboard';
import { BrandMark } from '../components/BrandMark';
import { FOUNDER_PORTRAIT_DATA_URI } from '../assets/founderPortrait';

const CREDENTIAL_ICONS = [GraduationCap, BookOpenCheck, Mic, ShieldCheck];

export function CredentialsPage() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <div>
      {/* High-Contrast Deep Midnight Navy Founder Section */}
      <section className="bg-[#0A2342] text-[#FAF8F3] border-b border-[#06172C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Aspect-Square Founder Portrait Frame */}
            <div className="lg:col-span-4 max-w-[300px] w-full">
              <div className="aspect-square w-full rounded-md bg-[#06172C] border border-[#1A385C] relative overflow-hidden">
                {!portraitFailed ? (
                  <img
                    src={FOUNDER_PORTRAIT_DATA_URI}
                    alt="Lucas Ruwah, BSN, MPH Candidate — Founder of Clear Compass Desk"
                    width={480}
                    height={480}
                    decoding="sync"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-top block"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative"
                    role="img"
                    aria-label="Editorial monogram portrait for Lucas Ruwah, BSN, MPH Candidate"
                  >
                    <BrandMark className="w-36 h-36 opacity-15 absolute" tone="subtle-light" />
                    <span className="relative z-10 font-mono text-5xl font-semibold tracking-widest text-[#D2A74E]">
                      LR
                    </span>
                    <span className="relative z-10 mt-3 font-mono text-[11px] uppercase tracking-widest text-[#9FB0C4]">
                      Lucas Ruwah
                    </span>
                    <span className="relative z-10 mt-1 text-xs text-[#D8E0EA]">
                      BSN · MPH Candidate · OSF Researcher
                    </span>
                  </div>
                )}
              </div>
              <p className="font-mono text-xs text-[#9FB0C4] mt-3">
                Parklands, Nairobi · TVET Certified Trainer &amp; Assessor
              </p>
            </div>

            {/* Founder Quote & Dossier Summary */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#D2A74E] mb-2">
                  Meet the Founder
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F3] leading-tight">
                  Lucas Ruwah, BSN, MPH Candidate
                </h1>
                <p className="font-mono text-xs sm:text-sm text-[#9FB0C4] mt-2">
                  Published researcher and Nairobi Hospital Nursing Symposium 2026 speaker
                </p>
              </div>

              <blockquote className="font-serif text-xl sm:text-2xl leading-relaxed text-[#FAF8F3] max-w-3xl">
                “I don’t just ‘help with research’. I’ve done it. From OSF-registered protocols to peer-reviewed articles, I guide students using methods that actually get approved.{' '}
                <span className="text-[#D2A74E] font-medium">
                  Your Grade A is my reputation.
                </span>
                ”
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#1A385C]">
                <div>
                  <p className="font-serif text-3xl font-semibold text-[#FAF8F3] tabular-nums">
                    {PRACTICE_INFO.projectsCompleted}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#9FB0C4] mt-1">
                    Projects Completed
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-semibold text-[#FAF8F3] tabular-nums">
                    {PRACTICE_INFO.replyTime}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#9FB0C4] mt-1">
                    WhatsApp Reply Time
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-semibold text-[#FAF8F3] tabular-nums">
                    8am–9pm
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#9FB0C4] mt-1">
                    Daily EAT Availability
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Lucas, I'd like to start a research project."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 bg-[#157A3B] hover:bg-[#116430] text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp to Start</span>
                </a>
                <Link
                  to="/publications"
                  className="min-h-[44px] inline-flex items-center gap-2 border border-[#2B4E78] text-[#FAF8F3] hover:bg-[#06172C] text-sm font-medium px-5 py-2.5 rounded-md transition-colors"
                >
                  <span>Read Published Work</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic & Professional Dossier */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
              Academic Dossier
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D1B2A]">
              Why trust Clear Compass Desk?
            </h2>
            <p className="text-sm text-[#4E5D6C] leading-relaxed">
              Every methodology and instrument is anchored in peer-reviewed health science standards and practical supervisory scrutiny.
            </p>
            <p className="font-mono text-xs text-[#4E5D6C] pt-2">
              Certificate of Appreciation available on request.
            </p>
          </div>

          <div className="lg:col-span-8">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {CREDENTIALS.map((cred, index) => {
                const Icon = CREDENTIAL_ICONS[index % CREDENTIAL_ICONS.length];
                return (
                  <div
                    key={cred.id}
                    className="bg-white border border-[#DFDBD0] rounded-md p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#87631D]">
                        {cred.institution}
                      </span>
                      <Icon
                        className="w-5 h-5 text-[#0A2342] shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <dt className="font-serif text-lg font-semibold text-[#0D1B2A]">
                      {cred.title}
                    </dt>
                    <dd className="text-sm text-[#4E5D6C] leading-relaxed">
                      {cred.detail}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </section>

      {/* Geographic & Online Coverage Areas */}
      <section className="bg-[#F2EFE7] border-t border-[#DFDBD0] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
                Coverage Areas
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D1B2A]">
                In-person in Nairobi &amp; environs, online anywhere.
              </h2>
              <p className="text-sm sm:text-base text-[#4E5D6C] leading-relaxed">
                Consultations and fieldwork coordination span Nairobi County, Kiambu, and Kajiado corridors—while online Zoom and Google Meet sessions serve Kenyan and international candidates worldwide.
              </p>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#DFDBD0] rounded-md p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#0A2342]">
                <MapPin className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider font-semibold">
                  Active Regions Served
                </span>
              </div>
              <p className="font-mono text-sm text-[#0D1B2A] leading-loose">
                {COVERAGE_AREAS.join(' · ')}
              </p>
              <div className="pt-3 border-t border-[#DFDBD0] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#4E5D6C]">
                  Primary hub: {PRACTICE_INFO.location}
                </span>
                <Link
                  to="/contact"
                  className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#0A2342] hover:underline"
                >
                  <span>View Parklands Map &amp; Book</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
