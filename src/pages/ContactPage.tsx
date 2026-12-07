import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Copy,
  Check,
  CheckCircle2,
  Phone,
  Mail,
  Wallet,
  MapPin,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  COVERAGE_AREAS,
  PRACTICE_INFO,
  SERVICES,
} from '../data/compassData';
import { buildWhatsAppUrl, copyToClipboard } from '../utils/clipboard';
import { ParklandsMap } from '../components/ParklandsMap';

type FormMode = 'schedule' | 'quick';

interface LocationState {
  preselectedService?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.name),
  'International student package',
];

const TIME_SLOTS: string[] = (() => {
  const slots: string[] = [];
  for (let h = 8; h <= 20; h++) {
    for (const m of ['00', '30']) {
      if (h === 20 && m === '30') continue;
      const hh = h > 12 ? h - 12 : h;
      const ap = h >= 12 ? 'pm' : 'am';
      slots.push(`${hh}:${m} ${ap}`);
    }
  }
  return slots;
})();

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatReadableDate(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function ContactPage() {
  const location = useLocation();
  const state = (location.state as LocationState | null) ?? null;

  const [mode, setMode] = useState<FormMode>('schedule');
  const [name, setName] = useState('');
  const [service, setService] = useState(state?.preselectedService || '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedChannel, setCopiedChannel] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const serviceRef = useRef<HTMLSelectElement | null>(null);
  const dateRef = useRef<HTMLInputElement | null>(null);
  const timeRef = useRef<HTMLSelectElement | null>(null);

  useEffect(() => {
    if (state?.preselectedService) {
      setService(state.preselectedService);
      setMode('schedule');
    }
  }, [state?.preselectedService]);

  const formattedMessage = useMemo(() => {
    if (mode === 'quick') {
      let msg = 'Hello Lucas, ';
      if (name.trim()) msg += `my name is ${name.trim()}. `;
      msg += `I need help with: ${service || 'my research project'}.`;
      if (phone.trim()) msg += ` My number: ${phone.trim()}.`;
      return msg;
    }

    const lines = ['Hello Lucas, I’d like to book a consultation.'];
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (service) lines.push(`Service: ${service}`);
    if (date) lines.push(`Preferred date: ${formatReadableDate(date)}`);
    if (time) lines.push(`Preferred time: ${time} EAT`);
    if (phone.trim()) lines.push(`Phone: ${phone.trim()}`);
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
    return lines.join('\n');
  }, [mode, name, service, date, time, phone, notes]);

  const waHref = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);

  function validateForm(): boolean {
    setErrorMsg('');
    setStatusMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your full name first.');
      nameRef.current?.focus();
      return false;
    }
    if (!service) {
      setErrorMsg('Please choose a service.');
      serviceRef.current?.focus();
      return false;
    }
    if (mode === 'schedule') {
      if (!date) {
        setErrorMsg('Please select your preferred consultation date.');
        dateRef.current?.focus();
        return false;
      }
      if (!time) {
        setErrorMsg('Please select a preferred time slot.');
        timeRef.current?.focus();
        return false;
      }
    }
    return true;
  }

  function handleWhatsAppClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!validateForm()) {
      e.preventDefault();
      return;
    }
    setStatusMsg(
      'WhatsApp opens in a new tab with your summary pre-filled. Press send there to confirm.'
    );
  }

  async function handleCopyBrief() {
    const ok = await copyToClipboard(formattedMessage);
    if (ok) {
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 1800);
    }
  }

  async function handleCopyChannel(key: string, value: string) {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedChannel(key);
      setTimeout(() => setCopiedChannel(null), 1800);
    }
  }

  const directChannels = [
    {
      key: 'whatsapp',
      label: 'WhatsApp / Safaricom',
      display: PRACTICE_INFO.whatsappDisplay,
      copyValue: PRACTICE_INFO.whatsappRaw,
      href: buildWhatsAppUrl("Hello Lucas, I'd like help with my research."),
      isExternal: true,
      iconColor: 'text-[#157A3B]',
      icon: WhatsAppIcon,
    },
    {
      key: 'airtel',
      label: 'Airtel Line',
      display: PRACTICE_INFO.airtelDisplay,
      copyValue: PRACTICE_INFO.airtelRaw,
      href: `tel:${PRACTICE_INFO.airtelRaw}`,
      icon: Phone,
    },
    {
      key: 'mpesa',
      label: 'M-Pesa / Pochi la Biashara',
      display: PRACTICE_INFO.mpesaDisplay,
      copyValue: PRACTICE_INFO.whatsappRaw,
      icon: Wallet,
    },
    {
      key: 'email-primary',
      label: 'Primary Email',
      display: PRACTICE_INFO.emailPrimary,
      copyValue: PRACTICE_INFO.emailPrimary,
      href: `mailto:${PRACTICE_INFO.emailPrimary}`,
      icon: Mail,
    },
    {
      key: 'email-alt',
      label: 'Alternative Email',
      display: PRACTICE_INFO.emailAlt,
      copyValue: PRACTICE_INFO.emailAlt,
      href: `mailto:${PRACTICE_INFO.emailAlt}`,
      icon: Mail,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Header */}
      <div className="pb-8 border-b border-[#DFDBD0] max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
          Consultation &amp; Contact
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0D1B2A] leading-tight">
          Reserve a slot or start on WhatsApp.
        </h1>
        <p className="text-base text-[#4E5D6C] leading-relaxed">
          Free 15-minute discovery consultation before you commit. Replies arrive within ~10 minutes daily between 8am and 9pm EAT, online or in person in Parklands, Nairobi.
        </p>
      </div>

      {/* Main 2-Column Layout: Unified Scheduler + Direct Channels & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left 6 Columns: Unified Consultation Scheduler & Quick Dispatch */}
        <section aria-labelledby="scheduler-heading" className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-[#DFDBD0] rounded-md p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="scheduler-heading"
                  className="font-serif text-xl sm:text-2xl font-semibold text-[#0D1B2A]"
                >
                  Consultation Desk
                </h2>

                <div
                  className="inline-flex border border-[#DFDBD0] rounded-md p-0.5 bg-[#F2EFE7]"
                  role="group"
                  aria-label="Contact form mode"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMode('schedule');
                      setErrorMsg('');
                    }}
                    aria-pressed={mode === 'schedule'}
                    className={`min-h-[38px] px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      mode === 'schedule'
                        ? 'bg-[#0A2342] text-[#FAF8F3]'
                        : 'text-[#4E5D6C] hover:text-[#0D1B2A]'
                    }`}
                  >
                    Book Date &amp; Time
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('quick');
                      setErrorMsg('');
                    }}
                    aria-pressed={mode === 'quick'}
                    className={`min-h-[38px] px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      mode === 'quick'
                        ? 'bg-[#0A2342] text-[#FAF8F3]'
                        : 'text-[#4E5D6C] hover:text-[#0D1B2A]'
                    }`}
                  >
                    10-Sec Quick Chat
                  </button>
                </div>
              </div>

              {state?.preselectedService && (
                <div className="bg-[#F2EFE7] border border-[#DFDBD0] rounded-md px-3.5 py-2.5 text-xs text-[#0A2342] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    Pre-selected service: <strong>{state.preselectedService}</strong>
                  </span>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-[#4E5D6C] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Jane Wanjiru"
                  className="min-h-[44px] w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFDBD0] rounded-md text-sm text-[#0D1B2A] placeholder:text-[#4E5D6C]/70"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block font-mono text-xs uppercase tracking-wider text-[#4E5D6C] mb-1.5"
                >
                  Service Needed
                </label>
                <select
                  ref={serviceRef}
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="min-h-[44px] w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFDBD0] rounded-md text-sm text-[#0D1B2A]"
                >
                  <option value="">Choose a service</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {mode === 'schedule' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block font-mono text-xs uppercase tracking-wider text-[#4E5D6C] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      ref={dateRef}
                      id="contact-date"
                      type="date"
                      min={getTodayIso()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="min-h-[44px] w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFDBD0] rounded-md text-sm text-[#0D1B2A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-time"
                      className="block font-mono text-xs uppercase tracking-wider text-[#4E5D6C] mb-1.5"
                    >
                      Preferred Time (EAT)
                    </label>
                    <select
                      ref={timeRef}
                      id="contact-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="min-h-[44px] w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFDBD0] rounded-md text-sm text-[#0D1B2A]"
                    >
                      <option value="">Choose a time</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block font-mono text-xs uppercase tracking-wider text-[#4E5D6C] mb-1.5"
                >
                  WhatsApp / Phone Number (optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +254 7XX XXX XXX"
                  className="min-h-[44px] w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFDBD0] rounded-md text-sm text-[#0D1B2A] placeholder:text-[#4E5D6C]/70"
                />
              </div>

              {mode === 'schedule' && (
                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block font-mono text-xs uppercase tracking-wider text-[#4E5D6C] mb-1.5"
                  >
                    Topic, Deadline, or Notes (optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your study topic, university stage, or website goals"
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#DFDBD0] rounded-md text-sm text-[#0D1B2A] placeholder:text-[#4E5D6C]/70 resize-y"
                  />
                </div>
              )}

              {/* Live Formatted Summary Preview */}
              <div className="bg-[#F2EFE7] border border-[#DFDBD0] rounded-md p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#4E5D6C]">
                    Formatted Dispatch Brief
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#DFDBD0] hover:border-[#0A2342] rounded text-xs font-mono text-[#0D1B2A] transition-colors cursor-pointer"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#157A3B]" strokeWidth={2} aria-hidden="true" />
                        <span>Copied Brief</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy Summary Brief</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="font-mono text-xs text-[#0D1B2A] whitespace-pre-wrap break-words leading-relaxed">
                  {formattedMessage}
                </pre>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#157A3B] hover:bg-[#116430] text-white text-sm font-medium px-5 py-3 rounded-md transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>
                    {mode === 'schedule'
                      ? 'Send Booking on WhatsApp'
                      : 'Send Quick Inquiry on WhatsApp'}
                  </span>
                </a>
              </div>

              {/* Validation & Status Output */}
              <div role="status" aria-live="polite" className="min-h-[20px]">
                {errorMsg && (
                  <p className="text-xs font-medium text-[#9F1D1D]">{errorMsg}</p>
                )}
                {!errorMsg && statusMsg && (
                  <p className="text-xs text-[#0A2342]">{statusMsg}</p>
                )}
              </div>
            </form>
          </div>

          {/* Consultation Guarantees */}
          <ul className="bg-[#F2EFE7] border border-[#DFDBD0] rounded-md p-6 space-y-2.5 text-sm text-[#0D1B2A]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0A2342] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Free 15-minute discovery call before you commit</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0A2342] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Online via Zoom or Google Meet, or in person in Parklands</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0A2342] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Flexible scheduling across Kenyan and international time zones</span>
            </li>
          </ul>
        </section>

        {/* Right 6 Columns: Direct Channels + Interactive Leaflet Map */}
        <section aria-labelledby="channels-map-heading" className="lg:col-span-6 space-y-8">
          <div className="bg-white border border-[#DFDBD0] rounded-md p-6 sm:p-7 space-y-4">
            <h2
              id="channels-map-heading"
              className="font-serif text-xl font-semibold text-[#0D1B2A]"
            >
              Direct Contact &amp; Payment Channels
            </h2>

            <ul className="border-t-2 border-[#0D1B2A] divide-y divide-[#DFDBD0]">
              {directChannels.map((ch) => {
                const Icon = ch.icon;
                const isCopied = copiedChannel === ch.key;
                return (
                  <li
                    key={ch.key}
                    className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 mt-1 shrink-0 ${
                          'iconColor' in ch && ch.iconColor ? ch.iconColor : 'text-[#0A2342]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#4E5D6C]">
                          {ch.label}
                        </p>
                        {ch.href ? (
                          <a
                            href={ch.href}
                            target={'isExternal' in ch && ch.isExternal ? '_blank' : undefined}
                            rel={
                              'isExternal' in ch && ch.isExternal
                                ? 'noopener noreferrer'
                                : undefined
                            }
                            className="font-mono text-sm font-medium text-[#0D1B2A] hover:text-[#0A2342] hover:underline break-all"
                          >
                            {ch.display}
                          </a>
                        ) : (
                          <p className="font-mono text-sm font-medium text-[#0D1B2A] break-all">
                            {ch.display}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyChannel(ch.key, ch.copyValue)}
                      className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1 border border-[#DFDBD0] hover:border-[#0A2342] rounded text-xs font-mono text-[#0D1B2A] transition-colors cursor-pointer shrink-0"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#157A3B]" strokeWidth={2} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Interactive Leaflet Map */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0A2342]" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-serif text-xl font-semibold text-[#0D1B2A]">
                  Parklands Consultation Area
                </h2>
              </div>
              <span className="font-mono text-xs text-[#4E5D6C]">
                {PRACTICE_INFO.location}
              </span>
            </div>

            <ParklandsMap />

            <p className="text-xs text-[#4E5D6C] leading-relaxed">
              <strong className="text-[#0D1B2A] font-medium">Areas served:</strong>{' '}
              {COVERAGE_AREAS.join(' · ')} — plus remote online guidance anywhere in Kenya and abroad.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
