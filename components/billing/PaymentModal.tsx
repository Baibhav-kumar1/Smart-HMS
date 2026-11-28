"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { CreditCard, AlertCircle, CheckCircle2, QrCode, Smartphone, ShieldCheck, Building2, Sparkles, X } from "lucide-react";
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
  const [paymentMethod, setPaymentMethod] = useState("RAZORPAY");
  const [amount, setAmount] = useState(
    invoice ? Math.max(0, invoice.totalAmount - invoice.paidAmount) : 0
  );
  const [transactionId, setTransactionId] = useState("");
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Zero-KYC Interactive Simulator States
  const [showSimulator, setShowSimulator] = useState(false);
  const [simulatorTab, setSimulatorTab] = useState<"UPI" | "CARD" | "NETBANKING">("UPI");
  const [isSimulatingPayment, setIsSimulatingPayment] = useState(false);
  const [simulationSuccess, setSimulationSuccess] = useState(false);
  const [simulatedTxnId, setSimulatedTxnId] = useState("");

  if (!invoice) return null;

  const remainingBalance = Math.max(0, invoice.totalAmount - invoice.paidAmount);

  // Helper to load Razorpay checkout script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined" && (window as any).Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRazorpayOnlinePayment = async () => {
    setError(null);
    setIsLoading(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Unable to load Razorpay Checkout SDK. Please check your internet connection.");
      }

      // Step 1: Create Order via server route
      const orderRes = await fetch("/api/billing/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoiceId: invoice.id,
          amount: Number(amount),
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.success) {
        throw new Error(orderData.error || "Failed to create Razorpay Order");
      }

      // Step 2: Open Razorpay interactive checkout modal
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Smart HMS",
        description: `Hospital Invoice #${invoice.invoiceNumber}`,
        order_id: orderData.orderId.startsWith("order_") && !orderData.isDemo ? orderData.orderId : undefined,
        prefill: {
          name: `${invoice.patient?.firstName || "Patient"} ${invoice.patient?.lastName || ""}`,
          email: invoice.patient?.email || "patient@hospital.org",
          contact: invoice.patient?.phone || "+919876543210",
        },
        theme: {
          color: "#0f172a",
        },
        handler: async function (response: any) {
          try {
            setIsLoading(true);
            const txnId = response.razorpay_payment_id || `RZP-${Math.floor(100000 + Math.random() * 900000)}`;
            const payRes = await fetch("/api/billing", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                action: "RECORD_PAYMENT",
                invoiceId: invoice.id,
                amount: Number(amount),
                paymentMethod: "RAZORPAY",
                transactionId: txnId,
                notes: `Online Settlement via Razorpay (Order: ${orderData.orderId})`,
              }),
            });

            const payData = await payRes.json();
            if (!payRes.ok || !payData.success) {
              throw new Error(payData.error || "Failed to record payment in ledger");
            }

            onSuccess();
            onClose();
          } catch (err: any) {
            setError(err.message || "Payment verification failed");
          } finally {
            setIsLoading(false);
          }
        },
        modal: {
          ondismiss: function () {
            setIsLoading(false);
          },
        },
      };

      if ((window as any).Razorpay && (!orderData.isDemo || (orderData.keyId && orderData.keyId.startsWith("rzp_live")))) {
        const rzp = new (window as any).Razorpay(options);
        rzp.on("payment.failed", function (resp: any) {
          setError(resp.error?.description || "Payment failed at gateway");
          setIsLoading(false);
        });
        rzp.open();
      } else {
        // Open the Interactive Zero-KYC Razorpay Sandbox Gateway Modal
        setIsLoading(false);
        setShowSimulator(true);
      }
    } catch (err: any) {
      setError(err.message || "Razorpay initialization error");
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (amount <= 0 || amount > remainingBalance) {
      setError(`Payment amount must be between ₹1 and ₹${remainingBalance}.`);
      return;
    }

    if (paymentMethod === "RAZORPAY") {
      await handleRazorpayOnlinePayment();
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

  const handleExecuteSimulation = async (methodName: string) => {
    setIsSimulatingPayment(true);
    setError(null);
    try {
      await new Promise((r) => setTimeout(r, 1000));
      const generatedTxn = `pay_sim_${Math.random().toString(36).substring(2, 10)}`;
      setSimulatedTxnId(generatedTxn);

      const payRes = await fetch("/api/billing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "RECORD_PAYMENT",
          invoiceId: invoice.id,
          amount: Number(amount),
          paymentMethod: "RAZORPAY",
          transactionId: generatedTxn,
          notes: `Settled via Razorpay Sandbox Gateway (${methodName})`,
        }),
      });

      const payData = await payRes.json();
      if (!payRes.ok || !payData.success) {
        throw new Error(payData.error || "Failed to record payment in ledger");
      }

      setSimulationSuccess(true);
      setTimeout(() => {
        onSuccess();
        setShowSimulator(false);
        onClose();
      }, 1200);
    } catch (err: any) {
      setError(err.message || "Simulation error");
      setIsSimulatingPayment(false);
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen && !showSimulator}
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
              <option value="RAZORPAY">⚡ Razorpay Online Gateway (UPI / QR / Cards / NetBanking)</option>
              <option value="UPI">Direct UPI (Google Pay / PhonePe / Paytm)</option>
              <option value="CARD">Credit / Debit Card (Hospital POS Terminal)</option>
              <option value="CASH">Cash Counter Receipt</option>
              <option value="NET_BANKING">Net Banking / IMPS / NEFT</option>
            </select>
          </div>

          {paymentMethod !== "RAZORPAY" && (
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
          )}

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
              {paymentMethod === "RAZORPAY" ? (
                <>
                  <CreditCard className="h-4 w-4" /> Launch Razorpay Checkout
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Issue Receipt & Settle
                </>
              )}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Zero-KYC Interactive Razorpay Sandbox Gateway Modal */}
      {showSimulator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col">
            {/* Razorpay Brand Header */}
            <div className="bg-[#0c2340] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm tracking-wide text-white">Razorpay</span>
                    <span className="text-[10px] bg-blue-500/30 text-blue-300 font-semibold px-1.5 py-0.5 rounded">
                      Sandbox Mode
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Hospital Invoice #{invoice.invoiceNumber}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Amount to Pay</span>
                <span className="font-mono text-xl font-bold text-white">{formatCurrency(amount)}</span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-100 bg-slate-50/75 p-2 gap-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSimulatorTab("UPI")}
                className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                  simulatorTab === "UPI"
                    ? "bg-white text-blue-700 shadow-xs border border-slate-200/80"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" /> UPI / QR Code
              </button>
              <button
                type="button"
                onClick={() => setSimulatorTab("CARD")}
                className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                  simulatorTab === "CARD"
                    ? "bg-white text-blue-700 shadow-xs border border-slate-200/80"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <CreditCard className="h-3.5 w-3.5" /> Debit / Credit Card
              </button>
              <button
                type="button"
                onClick={() => setSimulatorTab("NETBANKING")}
                className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                  simulatorTab === "NETBANKING"
                    ? "bg-white text-blue-700 shadow-xs border border-slate-200/80"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" /> Net Banking
              </button>
            </div>

            {/* Gateway Body */}
            <div className="p-6">
              {simulationSuccess ? (
                <div className="text-center py-8 space-y-3 animate-in zoom-in-95 duration-200">
                  <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900">Payment Completed Successfully!</h4>
                    <p className="text-xs text-slate-500 font-mono mt-1">Transaction Ref: {simulatedTxnId}</p>
                    <p className="text-xs text-emerald-600 font-medium mt-1">
                      Updating hospital ledger & issuing receipt...
                    </p>
                  </div>
                </div>
              ) : isSimulatingPayment ? (
                <div className="text-center py-12 space-y-3">
                  <div className="h-10 w-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs font-semibold text-slate-700">Connecting to Bank Gateway...</p>
                  <p className="text-[11px] text-slate-400">Verifying authorization and debiting simulated account</p>
                </div>
              ) : (
                <>
                  {simulatorTab === "UPI" && (
                    <div className="space-y-4 text-center">
                      <div className="inline-block p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 shadow-xs">
                        <QrCode className="h-32 w-32 mx-auto text-slate-800" />
                        <p className="text-[11px] font-semibold text-slate-600 mt-2">Scan with Any UPI App</p>
                        <div className="flex items-center justify-center gap-2 mt-1 text-[10px] text-slate-400">
                          <span>GPay</span> • <span>PhonePe</span> • <span>Paytm</span> • <span>BHIM</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <Button
                          type="button"
                          variant="primary"
                          className="w-full bg-[#0c2340] hover:bg-[#133560] py-2.5 font-bold gap-2 text-xs"
                          onClick={() => handleExecuteSimulation("UPI_QR")}
                        >
                          <Sparkles className="h-4 w-4 text-amber-400" /> Simulate UPI Scan & Pay ({formatCurrency(amount)})
                        </Button>
                      </div>
                    </div>
                  )}

                  {simulatorTab === "CARD" && (
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900 to-blue-950 text-white shadow-md space-y-4">
                        <div className="flex justify-between items-center text-xs opacity-75">
                          <span>Test Hospital Card</span>
                          <span className="font-bold tracking-wider">VISA</span>
                        </div>
                        <div className="font-mono text-lg tracking-widest text-center py-1">
                          4111 •••• •••• 1111
                        </div>
                        <div className="flex justify-between text-[11px] opacity-75">
                          <span>{invoice.patient?.firstName} {invoice.patient?.lastName || "Patient"}</span>
                          <span>EXP: 12/28</span>
                        </div>
                      </div>

                      <Button
                        type="button"
                        variant="primary"
                        className="w-full bg-[#0c2340] hover:bg-[#133560] py-2.5 font-bold gap-2 text-xs"
                        onClick={() => handleExecuteSimulation("TEST_CARD")}
                      >
                        <CreditCard className="h-4 w-4" /> Pay {formatCurrency(amount)} via Test Card
                      </Button>
                    </div>
                  )}

                  {simulatorTab === "NETBANKING" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank"].map((bank) => (
                          <button
                            key={bank}
                            type="button"
                            onClick={() => handleExecuteSimulation(`NET_BANKING_${bank}`)}
                            className="p-3 rounded-lg border border-slate-200 text-left hover:border-blue-500 hover:bg-blue-50/50 transition-all font-semibold text-slate-800"
                          >
                            <Building2 className="h-4 w-4 text-blue-600 mb-1" />
                            {bank}
                          </button>
                        ))}
                      </div>

                      <p className="text-[11px] text-center text-slate-400">
                        Click any bank to simulate instant netbanking transfer
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1 text-slate-600 font-medium">
                <ShieldCheck className="h-4 w-4 text-emerald-600" /> Zero-KYC Sandbox Enabled
              </span>
              <button
                type="button"
                onClick={() => {
                  setShowSimulator(false);
                  setIsSimulatingPayment(false);
                  setSimulationSuccess(false);
                }}
                className="text-slate-500 hover:text-slate-800 font-semibold"
              >
                Close Simulator
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
