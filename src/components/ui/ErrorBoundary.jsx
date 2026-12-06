import React from "react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("UI ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="min-h-[45vh] flex flex-col items-center justify-center p-8 text-center bg-[var(--surface)] border border-[var(--border)] rounded-[20px] m-6">
          <p className="font-mono text-xs text-[var(--highlight-text)] mb-2">
            Display Recovery
          </p>
          <h2 className="font-display text-2xl font-medium text-[var(--text)] mb-3">
            Section safely recovered
          </h2>
          <p className="text-sm text-[var(--secondary)] max-w-md mb-5">
            A component encountered an unexpected state. Reloading restores the full notebook layout.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-primary text-xs"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
