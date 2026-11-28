"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Pill, AlertCircle, PackagePlus, Calendar } from "lucide-react";

interface AddMedicineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddMedicineModal({ isOpen, onClose, onSuccess }: AddMedicineModalProps) {
  const [name, setName] = useState("");
  const [genericName, setGenericName] = useState("");
  const [manufacturer, setManufacturer] = useState("Cipla Pharmaceuticals");
  const [category, setCategory] = useState("Antibiotic");
  const [dosageForm, setDosageForm] = useState("TABLET");
  const [strength, setStrength] = useState("500mg");
  const [unitPrice, setUnitPrice] = useState(120);
  const [purchasePrice, setPurchasePrice] = useState(85);
  const [batchNumber, setBatchNumber] = useState("");
  const [initialStock, setInitialStock] = useState(100);
  const [reorderLevel, setReorderLevel] = useState(25);
  const [expiryDate, setExpiryDate] = useState("");
  const [rackLocation, setRackLocation] = useState("Rack B-2");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setBatchNumber(`BAT-${Math.floor(1000 + Math.random() * 9000)}`);
      // Default expiry date: 18 months from now
      const d = new Date();
      d.setMonth(d.getMonth() + 18);
      setExpiryDate(d.toISOString().split("T")[0]);
      setError(null);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !genericName || !strength) {
      setError("Please provide Brand Name, Generic Compound, and Strength.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/pharmacy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "ADD_MEDICINE",
          name: name.trim(),
          genericName: genericName.trim(),
          manufacturer: manufacturer.trim(),
          category,
          dosageForm,
          strength: strength.trim(),
          unitPrice: Number(unitPrice) || 50,
          purchasePrice: Number(purchasePrice) || 35,
          batchNumber: batchNumber.trim(),
          initialStock: Number(initialStock) || 50,
          reorderLevel: Number(reorderLevel) || 20,
          expiryDate,
          rackLocation: rackLocation.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to catalog medicine");
      }

      setName("");
      setGenericName("");
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred while adding the medicine.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Drug to Pharmacy Formulary"
      description="Register a new pharmaceutical product with initial inventory batch and expiry monitoring."
      maxWidth="2xl"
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
              Brand / Commercial Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Azithromycin 500 or Augmentin 625"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-medium"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Generic Chemical Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Azithromycin Dihydrate"
              value={genericName}
              onChange={(e) => setGenericName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Therapeutic Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
            >
              <option value="Antibiotic">Antibiotic / Antimicrobial</option>
              <option value="Analgesic">Analgesic & Antipyretic</option>
              <option value="Antihypertensive">Antihypertensive (Cardio)</option>
              <option value="Antidiabetic">Antidiabetic & Insulin</option>
              <option value="Antihistamine">Antihistamine & Allergy</option>
              <option value="Gastrointestinal">Gastrointestinal / Antacid</option>
              <option value="Respiratory">Respiratory & Bronchodilator</option>
              <option value="Sedative">Sedative / Neuro</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Dosage Form</label>
            <select
              value={dosageForm}
              onChange={(e) => setDosageForm(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
            >
              <option value="TABLET">Oral Tablet</option>
              <option value="CAPSULE">Gelatin Capsule</option>
              <option value="INJECTION">Intravenous (IV/IM) Injection</option>
              <option value="SYRUP">Oral Suspension / Syrup</option>
              <option value="OINTMENT">Topical Ointment / Gel</option>
              <option value="INHALER">Metered Dose Inhaler</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Strength / Dosage <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. 500mg, 100ml, 5mg/ml"
              value={strength}
              onChange={(e) => setStrength(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Manufacturer</label>
            <input
              type="text"
              placeholder="e.g. Cipla Ltd / Sun Pharma / Pfizer"
              value={manufacturer}
              onChange={(e) => setManufacturer(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Cost Price (₹)</label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Selling MRP (₹)</label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={unitPrice}
                onChange={(e) => setUnitPrice(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Storage Rack Location</label>
            <input
              type="text"
              placeholder="e.g. Rack B-3, Shelf 2"
              value={rackLocation}
              onChange={(e) => setRackLocation(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>
        </div>

        {/* Initial Batch Information */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
          <span className="font-semibold text-slate-800 flex items-center gap-1.5 text-xs">
            <PackagePlus className="h-4 w-4 text-navy-700" /> Initial Stock Batch Setup
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Batch Code</label>
              <input
                type="text"
                value={batchNumber}
                onChange={(e) => setBatchNumber(e.target.value.toUpperCase())}
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 focus:outline-none focus:border-navy-700 font-mono text-xs uppercase"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Initial Quantity (Units)</label>
              <input
                type="number"
                min="1"
                value={initialStock}
                onChange={(e) => setInitialStock(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 focus:outline-none focus:border-navy-700 text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">Batch Expiry Date</label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 focus:outline-none focus:border-navy-700 text-xs"
                required
              />
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={isLoading} className="gap-1.5 shadow-sm">
            {isLoading ? "Cataloging..." : "Add to Inventory"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
