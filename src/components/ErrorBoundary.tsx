import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Flight Deck ErrorBoundary caught:', error, info);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flight-deck-canvas flex min-h-screen items-center justify-center p-8">
          <div className="max-w-md rounded-[20px] bg-white/[0.04] p-8 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-3 text-[#F43F5E]">
              <AlertTriangle className="h-5 w-5" strokeWidth={1.5} />
              <h2 className="text-[18px] font-medium tracking-[-0.02em] text-white">
                Telemetry Render Interrupted
              </h2>
            </div>
            <p className="mb-6 text-[14px] leading-relaxed text-[#A1A1AA]">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.45)] transition hover:bg-[#5558E6]"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
              Reload Flight Deck
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

