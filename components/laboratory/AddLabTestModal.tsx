"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { TestTube2, AlertCircle, FileSpreadsheet, Clock } from "lucide-react";

interface AddLabTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddLabTestModal({ isOpen, onClose, onSuccess }: AddLabTestModalProps) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [category, setCategory] = useState("BIOCHEMISTRY");
  const [normalRange, setNormalRange] = useState("");
  const [unit, setUnit] = useState("");
  const [price, setPrice] = useState(550);
  const [sampleType, setSampleType] = useState("Blood / Serum");
  const [turnaroundHours, setTurnaroundHours] = useState(4);
  const [description, setDescription] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !code || !normalRange) {
      setError("Please provide Test Name, Code, and Normal Reference Range.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/laboratory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "CREATE_TEST",
          name: name.trim(),
          code: code.trim().toUpperCase(),
          category,
          normalRange: normalRange.trim(),
          unit: unit.trim() || null,
          price: Number(price) || 500,
          sampleType: sampleType.trim(),
          turnaroundHours: Number(turnaroundHours) || 4,
          description: description.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to create lab test");
      }

      setName("");
      setCode("");
      setNormalRange("");
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred while creating the lab test.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Test to Diagnostic Catalog"
      description="Define a new pathology, biochemistry, or radiology test with physiological reference boundaries."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Test Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Thyroid Profile (T3, T4, TSH)"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!code && e.target.value.length >= 3) {
                  setCode(e.target.value.slice(0, 3).toUpperCase() + "-01");
                }
              }}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-medium"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Test Code (Unique) <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. THY-01"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-mono"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Laboratory Department</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
            >
              <option value="BIOCHEMISTRY">Clinical Biochemistry</option>
              <option value="HEMATOLOGY">Hematology & Coagulation</option>
              <option value="MICROBIOLOGY">Microbiology & Serology</option>
              <option value="PATHOLOGY">Histopathology</option>
              <option value="RADIOLOGY">Radiology & Imaging</option>
              <option value="CARDIOLOGY">Cardiology Diagnostics (ECG/Echo)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Specimen / Sample Matrix</label>
            <input
              type="text"
              placeholder="e.g. Venous Blood (EDTA / Plain Tube) or Urine"
              value={sampleType}
              onChange={(e) => setSampleType(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Physiological Reference Range <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. TSH: 0.40 - 4.20 mIU/L, Free T4: 0.8 - 1.8 ng/dL"
              value={normalRange}
              onChange={(e) => setNormalRange(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Standard Unit</label>
              <input
                type="text"
                placeholder="e.g. mg/dL, g/dL"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Standard Fee (₹)</label>
              <input
                type="number"
                min="0"
                step="50"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Expected Turnaround (Hours)</label>
            <input
              type="number"
              min="1"
              max="72"
              value={turnaroundHours}
              onChange={(e) => setTurnaroundHours(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Clinical Scope / Description</label>
            <input
              type="text"
              placeholder="e.g. Assessment of hyperthyroidism, hypothyroidism, and endocrine status."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={isLoading} className="gap-1.5 shadow-sm">
            {isLoading ? "Saving..." : "Add to Catalog"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
