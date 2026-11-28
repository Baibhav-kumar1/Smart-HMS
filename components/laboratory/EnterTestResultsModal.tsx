"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FlaskConical, AlertCircle, CheckCircle } from "lucide-react";

interface EnterTestResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  labRequest: any;
}

export function EnterTestResultsModal({
  isOpen,
  onClose,
  onSuccess,
  labRequest,
}: EnterTestResultsModalProps) {
  const [resultSummary, setResultSummary] = useState(
    "All tested clinical parameters evaluated in accordance with standard diagnostic protocols."
  );
  const [conclusion, setConclusion] = useState("Values consistent with patient clinical recovery.");
  const [status, setStatus] = useState("APPROVED");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!labRequest) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      setIsLoading(true);
      const res = await fetch("/api/laboratory", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          labRequestId: labRequest.id,
          newStatus: status,
          resultSummary,
          conclusion,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to update lab results");
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Diagnostic Result Entry: ${labRequest.test?.name}`}
      description={`Patient: ${labRequest.patient?.firstName} ${labRequest.patient?.lastName} (${labRequest.patient?.patientNumber})`}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
          <span className="font-semibold text-slate-700 block">Reference Range Standard:</span>
          <p className="font-mono text-[11px] text-slate-800">{labRequest.test?.normalRange}</p>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Result Summary & Findings</label>
          <textarea
            rows={2}
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800 resize-none"
            value={resultSummary}
            onChange={(e) => setResultSummary(e.target.value)}
          />
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Pathologist Conclusion / Clinical Advice</label>
          <input
            type="text"
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800"
            value={conclusion}
            onChange={(e) => setConclusion(e.target.value)}
          />
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Investigation Final Status</label>
          <select
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="APPROVED">Approved & Sign-off by Pathologist</option>
            <option value="COMPLETED">Completed (Pending Final Review)</option>
            <option value="PROCESSING">Sample In Machine Processing</option>
          </select>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" isLoading={isLoading} className="gap-1.5">
            <CheckCircle className="h-4 w-4" /> Save & Dispatch Report
          </Button>
        </div>
      </form>
    </Modal>
  );
}
