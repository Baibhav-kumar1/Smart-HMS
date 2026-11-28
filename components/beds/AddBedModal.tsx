"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { BedDouble, AlertCircle, Building, Layers } from "lucide-react";

interface AddBedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  wards: any[];
}

export function AddBedModal({ isOpen, onClose, onSuccess, wards }: AddBedModalProps) {
  const [wardId, setWardId] = useState("");
  const [bedNumber, setBedNumber] = useState("");
  const [bedType, setBedType] = useState("STANDARD");
  const [dailyCharge, setDailyCharge] = useState(1500);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && wards.length > 0 && !wardId) {
      setWardId(wards[0].id);
      // Auto-suggest next bed number
      const prefix = wards[0].code || "BED";
      setBedNumber(`${prefix}-${Math.floor(10 + Math.random() * 89)}`);
    }
  }, [isOpen, wards]);

  const handleWardChange = (newWardId: string) => {
    setWardId(newWardId);
    const targetWard = wards.find((w) => w.id === newWardId);
    if (targetWard) {
      const prefix = targetWard.code || "BED";
      setBedNumber(`${prefix}-${Math.floor(10 + Math.random() * 89)}`);
      if (prefix.includes("ICU")) {
        setBedType("ICU");
        setDailyCharge(4500);
      } else {
        setBedType("STANDARD");
        setDailyCharge(1500);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wardId || !bedNumber) {
      setError("Please select a ward and provide a bed number.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/beds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "CREATE_BED",
          wardId,
          bedNumber: bedNumber.trim().toUpperCase(),
          bedType,
          dailyCharge: Number(dailyCharge) || 1500,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to create bed");
      }

      setBedNumber("");
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred while creating the bed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Inpatient Bed"
      description="Expand hospital capacity by registering a new clinical bed in an active ward."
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
          <label className="block font-semibold text-slate-700 mb-1">
            Target Ward <span className="text-rose-500">*</span>
          </label>
          <select
            value={wardId}
            onChange={(e) => handleWardChange(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
            required
          >
            {wards.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} ({w.code} - {w.floor})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">
            Bed Identifier / Tag <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. ICU-009 or GEN-A-12"
            value={bedNumber}
            onChange={(e) => setBedNumber(e.target.value.toUpperCase())}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-mono font-bold"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Bed Classification</label>
            <select
              value={bedType}
              onChange={(e) => setBedType(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
            >
              <option value="STANDARD">Standard Care Bed</option>
              <option value="ICU">Intensive Care (ICU)</option>
              <option value="VENTILATOR">Ventilator Equipped</option>
              <option value="CRITICAL_CARE">Critical Care</option>
              <option value="ELECTRIC">Electric Adjustable</option>
              <option value="PEDIATRIC">Pediatric Cot</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Daily Charge (₹)</label>
            <input
              type="number"
              min="0"
              step="100"
              value={dailyCharge}
              onChange={(e) => setDailyCharge(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>
        </div>

        <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-slate-600 flex items-start gap-2 text-[11px]">
          <BedDouble className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
          <span>
            Upon creation, this bed will immediately transition to <strong>AVAILABLE</strong> status and become selectable for emergency rapid intake and routine inpatient admissions.
          </span>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={isLoading} className="gap-1.5 shadow-sm">
            {isLoading ? "Adding Bed..." : "Add Bed"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
