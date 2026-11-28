"use client";

import React, { useEffect } from "react";
import { HeartPulse, RefreshCw, Home, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Smart HMS Unhandled Exception:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-8 text-center space-y-5">
        {/* Hospital Brand Badge */}
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 mx-auto">
          <AlertCircle className="h-8 w-8 text-rose-600" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700">
            <HeartPulse className="h-3 w-3 text-teal-600" />
            Smart Hospital Management System
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Temporary System Notice
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            The application encountered a transient server exception. The database or serverless runtime is initializing.
          </p>
        </div>

        {error.digest && (
          <div className="px-3 py-1.5 rounded-lg bg-slate-100 text-[11px] font-mono text-slate-500 break-all">
            Digest: {error.digest}
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
          <button
            onClick={() => reset()}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try Again
          </button>
          <Link
            href="/dashboard"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs transition-all"
          >
            <Home className="h-3.5 w-3.5" />
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
