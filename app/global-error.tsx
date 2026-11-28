"use client";

import React from "react";
import { HeartPulse, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-slate-50 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8 text-center space-y-5">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-teal-50 border border-teal-200 text-teal-600 mx-auto">
            <HeartPulse className="h-7 w-7 text-teal-600" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-slate-900">
              Smart Hospital Management System
            </h1>
            <p className="text-xs text-slate-500">
              Initializing application environment. Please reload to resume your clinical session.
            </p>
          </div>

          {error.digest && (
            <div className="px-3 py-1.5 rounded-lg bg-slate-100 text-[11px] font-mono text-slate-500 break-all">
              Digest: {error.digest}
            </div>
          )}

          <button
            onClick={() => reset()}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
