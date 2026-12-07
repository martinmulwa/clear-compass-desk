import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 lg:py-28 text-center space-y-6">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#F2EFE7] border border-[#DFDBD0] text-[#0A2342] mx-auto">
        <Compass className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
      </div>
      <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
        404 · Page Not Found
      </p>
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D1B2A]">
        This desk route does not exist.
      </h1>
      <p className="text-base text-[#4E5D6C] max-w-md mx-auto leading-relaxed">
        The page you requested may have moved. Return to the Clear Compass Desk overview or browse the full rate card.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center gap-2 bg-[#0A2342] hover:bg-[#06172C] text-[#FAF8F3] text-sm font-medium px-5 py-2.5 rounded-md transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/services"
          className="min-h-[44px] inline-flex items-center gap-2 border border-[#DFDBD0] hover:border-[#0A2342] text-[#0D1B2A] text-sm font-medium px-5 py-2.5 rounded-md transition-colors bg-white"
        >
          <span>View Services</span>
        </Link>
      </div>
    </div>
  );
}
