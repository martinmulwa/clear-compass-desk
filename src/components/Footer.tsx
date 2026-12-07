// Developed by MULWA
import { Link } from 'react-router-dom';
import { Phone, Wallet, Mail } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';
import { COVERAGE_AREAS, PRACTICE_INFO } from '../data/compassData';
import { buildWhatsAppUrl } from '../utils/clipboard';

export function Footer() {
  return (
    <footer className="bg-[#0A2342] text-[#FAF8F3] border-t border-[#06172C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-serif text-lg font-semibold text-[#FAF8F3] whitespace-nowrap"
            >
              <BrandMark className="w-8 h-8" tone="gold-on-dark" />
              <span>{PRACTICE_INFO.brand}</span>
            </Link>
            <p className="text-sm text-[#D8E0EA] max-w-sm leading-relaxed">
              Your research partner for proposals, theses, Kobo/SPSS/R data analysis, and SME website development—built for Kenyan students and international scholars.
            </p>
            <p className="font-mono text-xs text-[#9FB0C4] tabular-nums">
              {PRACTICE_INFO.hours} · Replies in {PRACTICE_INFO.replyTime}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D2A74E]">
              Directory
            </h2>
            <ul className="space-y-2 text-sm text-[#E5EBF2]">
              <li>
                <Link to="/services" className="hover:text-[#D2A74E] transition-colors">
                  Services &amp; Rate Card
                </Link>
              </li>
              <li>
                <Link to="/credentials" className="hover:text-[#D2A74E] transition-colors">
                  Founder &amp; Credentials
                </Link>
              </li>
              <li>
                <Link to="/outcomes" className="hover:text-[#D2A74E] transition-colors">
                  Client Wins &amp; Stories
                </Link>
              </li>
              <li>
                <Link to="/publications" className="hover:text-[#D2A74E] transition-colors">
                  Publications &amp; OSF Protocol
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D2A74E] transition-colors">
                  Book Consultation &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D2A74E]">
              Direct Desk &amp; Coverage
            </h2>
            <ul className="space-y-2.5 text-sm text-[#E5EBF2] font-mono tabular-nums">
              <li>
                <a
                  href={buildWhatsAppUrl("Hello Lucas, I'd like help with my research.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-[#D2A74E] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#5FD68A] shrink-0 mt-[3px]" />
                  <span>
                    WhatsApp / Safaricom:{' '}
                    <span className="whitespace-nowrap">{PRACTICE_INFO.whatsappDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#9FB0C4] shrink-0 mt-[3px]" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  Airtel:{' '}
                  <span className="whitespace-nowrap">{PRACTICE_INFO.airtelDisplay}</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Wallet className="w-4 h-4 text-[#9FB0C4] shrink-0 mt-[3px]" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  M-Pesa (Pochi):{' '}
                  <span className="whitespace-nowrap">{PRACTICE_INFO.mpesaDisplay}</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5 font-sans">
                <Mail className="w-4 h-4 text-[#9FB0C4] shrink-0 mt-[3px]" strokeWidth={1.75} aria-hidden="true" />
                <a
                  href={`mailto:${PRACTICE_INFO.emailPrimary}`}
                  className="hover:text-[#D2A74E] transition-colors break-all"
                >
                  {PRACTICE_INFO.emailPrimary}
                </a>
              </li>
            </ul>
            <p className="text-xs text-[#9FB0C4] pt-2 leading-relaxed">
              In-person &amp; field coverage: {COVERAGE_AREAS.join(' · ')} · Online worldwide.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1A385C] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#9FB0C4]">
          <p>
            &copy; 2026 Clear Compass Desk. Founded by Lucas Ruwah, BSN, MPH Candidate.
          </p>
          <p className="font-mono text-[11px] text-[#889BB2]">
            Developed by MULWA
          </p>
        </div>
      </div>
    </footer>
  );
}
