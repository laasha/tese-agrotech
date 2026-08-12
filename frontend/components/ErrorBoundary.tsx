import React, { Component, ErrorInfo, ReactNode } from 'react';
import GlassCard from './GlassCard';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('💥 Uncaught error in React lifecycle:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))]" />
          <GlassCard className="max-w-md w-full p-8 text-center relative z-10">
            <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500 text-3xl">
              ⚠️
            </div>
            <h1 className="text-2xl font-bold mb-4 text-white">შეცდომა აპლიკაციაში</h1>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed">
              აპლიკაციის მუშაობისას მოხდა გაუთვალისწინებელი შეცდომა. გთხოვთ სცადოთ გვერდის განახლება.
            </p>
            {this.state.error && (
              <pre className="bg-black/40 text-left p-3 rounded-lg text-xs font-mono overflow-auto max-h-32 mb-6 text-red-300 border border-white/5">
                {this.state.error.toString()}
              </pre>
            )}
            <button
              onClick={this.handleReset}
              className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition duration-200"
            >
              განახლება
            </button>
          </GlassCard>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
