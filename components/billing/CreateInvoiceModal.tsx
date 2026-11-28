"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Receipt, AlertCircle, Plus, Trash2, Calculator } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface CreateInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface InvoiceItemRow {
  id: string;
  itemType: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export function CreateInvoiceModal({ isOpen, onClose, onSuccess }: CreateInvoiceModalProps) {
  const [patients, setPatients] = useState<any[]>([]);
  const [patientId, setPatientId] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");
  const [discount, setDiscount] = useState(0);
  const [taxPercent, setTaxPercent] = useState(5);

  const [items, setItems] = useState<InvoiceItemRow[]>([
    {
      id: "1",
      itemType: "CONSULTATION",
      description: "Super Specialist OPD Consultation",
      quantity: 1,
      unitPrice: 800,
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetch("/api/patients")
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.patients?.length > 0) {
            setPatients(data.patients);
            if (!patientId) setPatientId(data.patients[0].id);
          }
        })
        .catch((err) => console.error("Error loading patients:", err));

      const d = new Date();
      d.setDate(d.getDate() + 7);
      setDueDate(d.toISOString().split("T")[0]);
      setError(null);
    }
  }, [isOpen]);

  const addItemRow = (type = "MISC", desc = "Medical Procedure / Charge", price = 500) => {
    setItems((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        itemType: type,
        description: desc,
        quantity: 1,
        unitPrice: price,
      },
    ]);
  };

  const removeItemRow = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateItem = (id: string, field: keyof InvoiceItemRow, value: any) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, [field]: value } : i))
    );
  };

  const subtotal = items.reduce((acc, item) => acc + (Number(item.quantity) || 1) * (Number(item.unitPrice) || 0), 0);
  const taxAmount = (subtotal * Number(taxPercent)) / 100;
  const netTotal = Math.max(0, subtotal - Number(discount) + taxAmount);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientId) {
      setError("Please select a patient.");
      return;
    }

    if (items.some((i) => !i.description.trim() || i.unitPrice <= 0)) {
      setError("All line items must have a description and a valid unit price.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/billing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          dueDate,
          notes: notes.trim() || "Hospital service invoice",
          discount: Number(discount) || 0,
          tax: taxAmount,
          items: items.map((i) => ({
            itemType: i.itemType,
            description: i.description.trim(),
            quantity: Number(i.quantity) || 1,
            unitPrice: Number(i.unitPrice) || 0,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to generate invoice");
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred while generating the invoice.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Inpatient / OPD Invoice"
      description="Issue an itemized billing statement with dynamic charges, institutional discounts, and taxes."
      maxWidth="3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Select Patient <span className="text-rose-500">*</span>
            </label>
            <select
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700 font-medium"
              required
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.firstName} {p.lastName} ({p.patientNumber}) - {p.phone}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Payment Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              required
            />
          </div>
        </div>

        {/* Line Items */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-800 flex items-center gap-1.5">
              <Receipt className="h-4 w-4 text-navy-700" /> Itemized Hospital Charges
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => addItemRow("ROOM_CHARGE", "Inpatient Bed & Nursing Charge", 1800)}
                className="text-[10px] px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
              >
                + Bed Charge
              </button>
              <button
                type="button"
                onClick={() => addItemRow("LAB_TEST", "Pathology Diagnostics Panel", 750)}
                className="text-[10px] px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
              >
                + Lab Test
              </button>
              <button
                type="button"
                onClick={() => addItemRow("PHARMACY", "IV Fluids & Infusion Set", 450)}
                className="text-[10px] px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
              >
                + Pharmacy
              </button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addItemRow()}
                className="h-6 text-[10px] px-2 ml-1 gap-1"
              >
                <Plus className="h-3 w-3" /> Custom Item
              </Button>
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 text-[11px]">
                <tr>
                  <th className="py-2 px-3">Type</th>
                  <th className="py-2 px-3">Description</th>
                  <th className="py-2 px-3 w-16 text-center">Qty</th>
                  <th className="py-2 px-3 w-28 text-right">Unit Rate (₹)</th>
                  <th className="py-2 px-3 w-28 text-right">Amount (₹)</th>
                  <th className="py-2 px-2 w-10 text-center"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50">
                    <td className="py-2 px-3">
                      <select
                        value={item.itemType}
                        onChange={(e) => updateItem(item.id, "itemType", e.target.value)}
                        className="text-xs px-2 py-1 rounded border border-slate-200 bg-white"
                      >
                        <option value="CONSULTATION">Doctor Fee</option>
                        <option value="ROOM_CHARGE">Room / Bed</option>
                        <option value="LAB_TEST">Lab Test</option>
                        <option value="PHARMACY">Pharmacy</option>
                        <option value="PROCEDURE">Procedure</option>
                        <option value="SURGERY">Surgery</option>
                        <option value="MISC">Misc / Other</option>
                      </select>
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateItem(item.id, "description", e.target.value)}
                        className="w-full px-2 py-1 rounded border border-slate-200 text-xs"
                        placeholder="Item description"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, "quantity", Number(e.target.value))}
                        className="w-full px-1.5 py-1 rounded border border-slate-200 text-center text-xs"
                      />
                    </td>
                    <td className="py-2 px-3 text-right">
                      <input
                        type="number"
                        min="0"
                        step="10"
                        value={item.unitPrice}
                        onChange={(e) => updateItem(item.id, "unitPrice", Number(e.target.value))}
                        className="w-full px-2 py-1 rounded border border-slate-200 text-right text-xs"
                      />
                    </td>
                    <td className="py-2 px-3 text-right font-mono font-semibold text-slate-800">
                      {formatCurrency(item.quantity * item.unitPrice)}
                    </td>
                    <td className="py-2 px-2 text-center">
                      <button
                        type="button"
                        onClick={() => removeItemRow(item.id)}
                        disabled={items.length <= 1}
                        className="p-1 text-slate-400 hover:text-rose-600 transition-colors disabled:opacity-30"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Calculations and Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Billing Notes / Settlement Instructions</label>
            <textarea
              rows={3}
              placeholder="e.g. Includes OPD visit, emergency triage observations, and diagnostic screening."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>

          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal Charges:</span>
              <span className="font-mono font-medium">{formatCurrency(subtotal)}</span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span className="flex items-center gap-1">Institutional Discount (₹):</span>
              <input
                type="number"
                min="0"
                step="50"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="w-24 px-2 py-0.5 rounded border border-slate-200 text-right font-mono"
              />
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span className="flex items-center gap-1">Healthcare GST ({taxPercent}%):</span>
              <span className="font-mono">{formatCurrency(taxAmount)}</span>
            </div>

            <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900 text-sm">
              <span>Net Billed Amount:</span>
              <span className="text-emerald-700 font-mono">{formatCurrency(netTotal)}</span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={isLoading} className="gap-1.5 shadow-sm">
            {isLoading ? "Generating..." : "Generate Invoice"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
