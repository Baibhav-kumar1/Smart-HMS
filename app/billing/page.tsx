"use client";

import React, { useState, useEffect } from "react";
import { DollarSign, Receipt, CreditCard, Filter, Plus, Printer, CheckCircle2, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PaymentModal } from "@/components/billing/PaymentModal";
import { CreateInvoiceModal } from "@/components/billing/CreateInvoiceModal";
import { formatCurrency, formatDate } from "@/lib/utils";
import Link from "next/link";

export default function BillingPage() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ totalInvoices: 0, totalBilled: 0, totalCollected: 0, totalPending: 0 });
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isLoading, setIsLoading] = useState(true);

  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isCreateInvoiceOpen, setIsCreateInvoiceOpen] = useState(false);

  const fetchInvoices = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (statusFilter !== "ALL") params.set("status", statusFilter);

      const res = await fetch(`/api/billing?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setInvoices(data.invoices || []);
        setStats(data.stats || {});
      }
    } catch (e) {
      console.error("Failed to load billing records:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, [statusFilter]);

  const openPaymentFor = (inv: any) => {
    setSelectedInvoice(inv);
    setIsPaymentModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Billing & Revenue Cycle Management</h2>
          <p className="text-xs text-slate-500 mt-1">
            Itemized inpatient/OPD invoices, cashier payment receipt collection, and revenue reconciliation.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsCreateInvoiceOpen(true)}
          className="gap-1.5 shadow-sm"
        >
          <Plus className="h-4 w-4" /> Create Invoice
        </Button>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Total Billed"
          value={formatCurrency(stats.totalBilled)}
          subtitle="Gross charges"
          icon={Receipt}
          iconColor="blue"
        />
        <StatCard
          title="Collected Revenue"
          value={formatCurrency(stats.totalCollected)}
          subtitle="Realized cash flow"
          icon={DollarSign}
          iconColor="emerald"
        />
        <StatCard
          title="Outstanding Receivables"
          value={formatCurrency(stats.totalPending)}
          subtitle="Pending settlement"
          icon={CreditCard}
          iconColor="amber"
        />
        <StatCard
          title="Invoices Logged"
          value={stats.totalInvoices}
          subtitle="Total billing statements"
          icon={Receipt}
          iconColor="purple"
        />
      </div>

      {/* Filter Bar */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-2 flex items-center gap-1">
            <Filter className="h-3.5 w-3.5" /> Invoice Status:
          </span>
          {[
            { key: "ALL", label: "All Statements" },
            { key: "PENDING", label: "Pending Payment" },
            { key: "PARTIALLY_PAID", label: "Partially Settled" },
            { key: "PAID", label: "Fully Settled" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === tab.key
                  ? "bg-navy-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Invoices Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 font-semibold uppercase tracking-wider">
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Patient Profile</th>
                <th className="py-3 px-4">Date Issued</th>
                <th className="py-3 px-4">Line Items</th>
                <th className="py-3 px-4">Total Amount</th>
                <th className="py-3 px-4">Paid / Balance</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    Loading invoices ledger...
                  </td>
                </tr>
              ) : invoices.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No invoices match the selected filter.
                  </td>
                </tr>
              ) : (
                invoices.map((inv) => {
                  const balance = Math.max(0, inv.totalAmount - inv.paidAmount);

                  return (
                    <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">
                        {inv.invoiceNumber}
                      </td>

                      <td className="py-3 px-4">
                        <Link
                          href={`/patients/${inv.patient?.id}`}
                          className="font-bold text-slate-900 hover:text-blue-600 block"
                        >
                          {inv.patient?.firstName} {inv.patient?.lastName}
                        </Link>
                        <span className="text-[11px] text-slate-500 font-mono">
                          {inv.patient?.patientNumber}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-slate-600 font-mono">
                        {formatDate(inv.issueDate)}
                      </td>

                      <td className="py-3 px-4 text-slate-600">
                        {inv.items?.length || 0} Charge Items
                      </td>

                      <td className="py-3 px-4 font-mono font-bold text-slate-900">
                        {formatCurrency(inv.totalAmount)}
                      </td>

                      <td className="py-3 px-4 font-mono">
                        <span className="text-emerald-700 font-semibold">{formatCurrency(inv.paidAmount)}</span>
                        {balance > 0 && (
                          <span className="text-rose-600 font-bold block text-[11px]">
                            Bal: {formatCurrency(balance)}
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        <Badge status={inv.status} />
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {inv.status !== "PAID" && (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => openPaymentFor(inv)}
                              className="h-7 text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                            >
                              Collect ₹
                            </Button>
                          )}

                          <Link href={`/billing/${inv.id}/invoice`}>
                            <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                              <Printer className="h-3 w-3" /> Statement
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {selectedInvoice && (
        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={() => {
            setIsPaymentModalOpen(false);
            setSelectedInvoice(null);
          }}
          onSuccess={fetchInvoices}
          invoice={selectedInvoice}
        />
      )}

      {/* Create Invoice Modal */}
      <CreateInvoiceModal
        isOpen={isCreateInvoiceOpen}
        onClose={() => setIsCreateInvoiceOpen(false)}
        onSuccess={fetchInvoices}
      />
    </div>
  );
}
