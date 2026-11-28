"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, AlertCircle } from "lucide-react";

interface BedDischargeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  admission: any;
}

export function BedDischargeModal({
  isOpen,
  onClose,
  onSuccess,
  admission,
}: BedDischargeModalProps) {
  const [dischargeType, setDischargeType] = useState("NORMAL");
  const [summaryNotes, setSummaryNotes] = useState("");
  const [followUpInstructions, setFollowUpInstructions] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!admission) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!summaryNotes) {
      setError("Please provide a clinical discharge summary.");
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/beds", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          admissionId: admission.id,
          dischargeType,
          summaryNotes,
          followUpInstructions,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to discharge patient");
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
      title="Discharge Patient & Release Bed"
      description={`Discharge ${admission.patient?.firstName} ${admission.patient?.lastName} and restore Bed ${admission.bed?.bedNumber} to available status.`}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Discharge Classification</label>
          <select
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800"
            value={dischargeType}
            onChange={(e) => setDischargeType(e.target.value)}
          >
            <option value="NORMAL">Standard Clinical Discharge (Cured / Stabilized)</option>
            <option value="REFERRAL">Tertiary Hospital Transfer / Referral</option>
            <option value="AMA">Against Medical Advice (LAMA / AMA)</option>
            <option value="EXPIRED">Deceased / Expired</option>
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Discharge Clinical Summary <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            required
            placeholder="Clinical course during hospital stay, final vitals, medications on discharge..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800 resize-none"
            value={summaryNotes}
            onChange={(e) => setSummaryNotes(e.target.value)}
          />
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Follow-up Instructions for Patient</label>
          <input
            type="text"
            placeholder="Review in Cardiology OPD after 14 days, continue antiplatelet..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800"
            value={followUpInstructions}
            onChange={(e) => setFollowUpInstructions(e.target.value)}
          />
        </div>

        <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 text-[11px]">
          ℹ️ Upon confirmation, Bed {admission.bed?.bedNumber} will automatically update to <strong>AVAILABLE</strong> and Billing will be notified for financial reconciliation.
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" isLoading={isLoading} className="gap-1.5">
            <CheckCircle2 className="h-4 w-4" /> Finalize Discharge
          </Button>
        </div>
      </form>
    </Modal>
  );
}
