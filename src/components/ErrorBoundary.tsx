import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<any, any> {
  state: any;
  props: any;
  constructor(props: any) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let errorMessage = "দুঃখিত, একটি সমস্যা হয়েছে। (Sorry, something went wrong.)";
      
      try {
        const parsedError = JSON.parse(this.state.error?.message || "");
        if (parsedError.error && parsedError.error.includes("Missing or insufficient permissions")) {
          errorMessage = "আপনার এই তথ্য দেখার অনুমতি নেই। (You don't have permission to view this.)";
        }
      } catch (e) {
        // Not a JSON error
      }

      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 text-center">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
            <span className="text-4xl">!</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">সমস্যা হয়েছে (Error)</h1>
          <p className="text-slate-600 mb-6">{errorMessage}</p>
          <button
            className="px-6 py-3 bg-green-700 text-white rounded-2xl font-bold shadow-lg active:scale-95 transition-all"
            onClick={() => window.location.reload()}
          >
            আবার চেষ্টা করুন (Try Again)
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
