"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { ShoppingCart, AlertCircle, CheckCircle2 } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";

interface DispenseMedicineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  preSelectedMedicine?: any;
}

export function DispenseMedicineModal({
  isOpen,
  onClose,
  onSuccess,
  preSelectedMedicine,
}: DispenseMedicineModalProps) {
  const [medicines, setMedicines] = useState<any[]>([]);
  const [selectedMedId, setSelectedMedId] = useState(preSelectedMedicine?.id || "");
  const [selectedBatch, setSelectedBatch] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadMeds() {
      try {
        const res = await fetch("/api/pharmacy");
        const data = await res.json();
        if (data.success) {
          setMedicines(data.medicines || []);
          if (data.medicines?.length > 0 && !selectedMedId) {
            setSelectedMedId(data.medicines[0].id);
          }
        }
      } catch (e) {
        console.error("Failed to load medicines:", e);
      }
    }
    if (isOpen) loadMeds();
  }, [isOpen]);

  const currentMed = medicines.find((m) => m.id === selectedMedId) || preSelectedMedicine;
  const currentBatches = currentMed?.inventories || [];
  const activeBatch = selectedBatch
    ? currentBatches.find((b: any) => b.batchNumber === selectedBatch)
    : currentBatches[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedMedId || quantity <= 0) {
      setError("Please select a medicine and valid quantity.");
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/pharmacy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          medicineId: selectedMedId,
          batchNumber: activeBatch?.batchNumber,
          quantity: Number(quantity),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to dispense medicine");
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
      title="Dispense Pharmacy Prescription / OTC"
      description="Atomic stock decrement with immediate inventory tracking and invoice sync."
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
          <label className="font-semibold text-slate-700 block mb-1">Select Medicine</label>
          <select
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800"
            value={selectedMedId}
            onChange={(e) => {
              setSelectedMedId(e.target.value);
              setSelectedBatch("");
            }}
          >
            {medicines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.strength}) • {m.category} — {formatCurrency(m.unitPrice)}
              </option>
            ))}
          </select>
        </div>

        {activeBatch && (
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-800">Batch Code:</span>
              <span className="font-mono font-bold text-slate-900">{activeBatch.batchNumber}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-800">Available Stock:</span>
              <span className="font-mono font-bold text-emerald-700">{activeBatch.quantityInStock} Units</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-800">Expiry Date:</span>
              <span className="font-mono text-slate-600">{formatDate(activeBatch.expiryDate)}</span>
            </div>
          </div>
        )}

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Quantity to Dispense</label>
          <input
            type="number"
            min="1"
            max={activeBatch?.quantityInStock || 999}
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800 font-mono text-sm"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </div>

        {currentMed && (
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">Total Payable:</span>
            <span className="font-mono font-bold text-base text-slate-900">
              {formatCurrency(quantity * (currentMed.unitPrice || 0))}
            </span>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={isLoading}
            disabled={!activeBatch || activeBatch.quantityInStock < quantity}
            className="gap-1.5"
          >
            <ShoppingCart className="h-4 w-4" /> Confirm Dispensing
          </Button>
        </div>
      </form>
    </Modal>
  );
}
