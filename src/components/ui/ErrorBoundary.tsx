import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled rendering error:', error, info.componentStack);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#07110F] text-white flex items-center justify-center px-6">
          <div className="max-w-md w-full bg-[#101C18] border border-[#1D3029] rounded-xl p-8 text-center">
            <h1 className="font-display text-2xl font-bold mb-3">Something went wrong</h1>
            <p className="text-sm text-[#A7B5AF] mb-6 leading-relaxed">
              An unexpected display issue occurred. Please reload the page to continue exploring the portfolio.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#064E3B] hover:bg-[#047857] text-white text-sm font-medium rounded-lg transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
