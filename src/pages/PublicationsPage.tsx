import { useState } from 'react';
import {
  BookOpen,
  Copy,
  Check,
  ExternalLink,
  FlaskConical,
} from 'lucide-react';
import { PUBLICATIONS } from '../data/compassData';
import { copyToClipboard } from '../utils/clipboard';

export function PublicationsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedDoi, setCopiedDoi] = useState(false);

  async function handleCopyCitation(id: string, citation: string) {
    const ok = await copyToClipboard(citation);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  }

  async function handleCopyDoi(doi: string) {
    const ok = await copyToClipboard(doi);
    if (ok) {
      setCopiedDoi(true);
      setTimeout(() => setCopiedDoi(false), 1800);
    }
  }

  const osfWork = PUBLICATIONS.find((p) => p.doi);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      {/* Header */}
      <div className="pb-8 border-b border-[#DFDBD0] max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
          Publications &amp; Registered Protocols
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0D1B2A] leading-tight">
          Peer-reviewed work and registered research.
        </h1>
        <p className="text-base text-[#4E5D6C] leading-relaxed">
          Academic output by Lucas K. Ruwah across nursing education, institutional public health mitigation, and open science registration. Copy any APA citation or verify records directly.
        </p>
      </div>

      {/* OSF Protocol Highlight Dossier */}
      {osfWork && osfWork.doi && (
        <section
          aria-label="Open Science Framework registered protocol"
          className="bg-[#0A2342] text-[#FAF8F3] border border-[#06172C] rounded-md p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-[#D2A74E]">
              <FlaskConical className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-widest">
                OSF Registered MPH Protocol · Ethics Approved
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF8F3]">
              {osfWork.title}
            </h2>
            <p className="text-sm text-[#D8E0EA] leading-relaxed">
              {osfWork.citation}
            </p>
          </div>

          <div className="flex flex-col sm:items-start lg:items-end gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-[#9FB0C4] tabular-nums">
                DOI: {osfWork.doi}
              </span>
              <button
                type="button"
                onClick={() => handleCopyDoi(osfWork.doi!)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#06172C] border border-[#2B4E78] hover:border-[#D2A74E] rounded-md text-xs font-mono text-[#FAF8F3] transition-colors cursor-pointer"
              >
                {copiedDoi ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#D2A74E]" strokeWidth={2} aria-hidden="true" />
                    <span>Copied DOI</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy OSF DOI</span>
                  </>
                )}
              </button>
            </div>
            <a
              href={osfWork.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-medium text-[#D2A74E] hover:underline"
            >
              <span>Open DOI Resolver (doi.org)</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </section>
      )}

      {/* Numbered Academic Bibliography */}
      <section aria-labelledby="bibliography-heading" className="space-y-4">
        <h2
          id="bibliography-heading"
          className="font-mono text-xs uppercase tracking-widest text-[#4E5D6C]"
        >
          Complete Bibliography ({PUBLICATIONS.length} records)
        </h2>

        <ol className="border-t-2 border-[#0D1B2A] divide-y divide-[#DFDBD0]">
          {PUBLICATIONS.map((pub) => {
            const isCopied = copiedId === pub.id;
            return (
              <li
                key={pub.id}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
              >
                <div className="sm:col-span-1">
                  <span className="font-mono text-sm font-semibold text-[#4E5D6C] tabular-nums">
                    {pub.index}
                  </span>
                </div>

                <div className="sm:col-span-11 space-y-3">
                  {/* Quiet unboxed metadata separated by typographic middots */}
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#87631D]">
                    <BookOpen className="w-3.5 h-3.5 text-[#0A2342]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{pub.kind}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.venue}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{pub.year}</span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#0D1B2A] leading-snug">
                    {pub.title}
                  </h3>

                  <p className="text-sm text-[#4E5D6C] leading-relaxed">
                    {pub.citation}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCopyCitation(pub.id, pub.apaCitation)}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DFDBD0] hover:border-[#0A2342] rounded-md text-xs font-mono text-[#0D1B2A] transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#157A3B]" strokeWidth={2} aria-hidden="true" />
                          <span>Copied APA Citation</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                          <span>Copy APA Citation</span>
                        </>
                      )}
                    </button>

                    <a
                      href={pub.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium text-[#0A2342] hover:underline"
                    >
                      <span>{pub.externalLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
