"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { CreditCard, AlertCircle, CheckCircle2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  invoice: any;
}

export function PaymentModal({
  isOpen,
  onClose,
  onSuccess,
  invoice,
}: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [amount, setAmount] = useState(
    invoice ? Math.max(0, invoice.totalAmount - invoice.paidAmount) : 0
  );
  const [transactionId, setTransactionId] = useState("");
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!invoice) return null;

  const remainingBalance = Math.max(0, invoice.totalAmount - invoice.paidAmount);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (amount <= 0 || amount > remainingBalance) {
      setError(`Payment amount must be between ₹1 and ₹${remainingBalance}.`);
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/billing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "RECORD_PAYMENT",
          invoiceId: invoice.id,
          amount: Number(amount),
          paymentMethod,
          transactionId: transactionId || `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to record payment");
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
      title="Collect Cashier Payment"
      description={`Invoice ${invoice.invoiceNumber} • Patient: ${invoice.patient?.firstName} ${invoice.patient?.lastName}`}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-600">Total Invoice Amount:</span>
            <span className="font-mono font-bold text-slate-900">{formatCurrency(invoice.totalAmount)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-600">Already Collected:</span>
            <span className="font-mono text-emerald-700 font-semibold">{formatCurrency(invoice.paidAmount)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 pt-1">
            <span className="font-bold text-slate-900">Outstanding Balance:</span>
            <span className="font-mono font-bold text-rose-700 text-sm">
              {formatCurrency(remainingBalance)}
            </span>
          </div>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Payment Amount to Collect (₹) <span className="text-rose-500">*</span>
          </label>
          <input
            type="number"
            min="1"
            max={remainingBalance}
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 font-mono font-bold text-sm"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Payment Method / Gateway</label>
          <select
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="UPI">UPI (Google Pay / PhonePe / Paytm)</option>
            <option value="CARD">Credit / Debit Card (POS)</option>
            <option value="CASH">Cash Counter Receipt</option>
            <option value="NET_BANKING">Net Banking / IMPS / NEFT</option>
            <option value="RAZORPAY">Razorpay Online Gateway (Configured)</option>
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Transaction / UTR Reference Number
          </label>
          <input
            type="text"
            placeholder="e.g. UPI/20261128/99812481 or POS-8812"
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 font-mono"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
          />
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Cashier Remarks</label>
          <input
            type="text"
            placeholder="e.g. Advance collected against discharge clearance"
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" isLoading={isLoading} className="gap-1.5 font-bold">
            <CheckCircle2 className="h-4 w-4" /> Issue Receipt & Settle
          </Button>
        </div>
      </form>
    </Modal>
  );
}
