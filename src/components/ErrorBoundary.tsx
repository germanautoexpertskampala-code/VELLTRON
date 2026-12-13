import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-20 max-w-2xl rounded-xl border border-amber-500/30 bg-[#0e1015] p-8 text-center">
          <h2 className="font-display text-2xl font-semibold text-amber-400">
            Service Interruption
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            We encountered an error while loading this view. Please refresh the page or return to the
            home overview.
          </p>
          <p className="mt-3 font-mono text-xs text-slate-500 break-all">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-lg bg-[#d4af37] px-5 py-2.5 text-xs font-semibold text-black transition hover:bg-[#e5c158]"
          >
            Reload Application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
