import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F3] text-[#0D1B2A] flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white border border-[#DFDBD0] rounded-md p-8 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#87631D]">
              Recovery Notice
            </p>
            <h1 className="font-serif text-2xl font-semibold text-[#0D1B2A]">
              Something interrupted this view.
            </h1>
            <p className="text-sm text-[#4E5D6C] leading-relaxed">
              Please reload the page or return to the Clear Compass Desk overview to continue.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="min-h-[44px] px-4 py-2 bg-[#0A2342] text-[#FAF8F3] text-sm font-medium rounded-md hover:bg-[#06172C] transition-colors cursor-pointer"
              >
                Reload page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false })}
                className="min-h-[44px] inline-flex items-center px-4 py-2 border border-[#DFDBD0] text-[#0D1B2A] text-sm font-medium rounded-md hover:bg-[#F2EFE7] transition-colors"
              >
                Return home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
