"use client";

import React from "react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DollarSign, Receipt, CreditCard, ArrowRight } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

interface AccountantDashboardProps {
  stats: any;
}

export function AccountantDashboard({ stats }: AccountantDashboardProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Billing & Revenue Cycle</h2>
          <p className="text-xs text-slate-500 mt-1">
            Cashier collections, patient invoicing, payment gateway reconciliation, and financial ledgers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/billing">
            <Button variant="primary" size="sm" className="gap-1.5">
              <Receipt className="h-4 w-4" /> Generate Patient Invoice
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Total Collected"
          value={formatCurrency(stats.totalRevenue)}
          subtitle="Cleared payments"
          icon={DollarSign}
          iconColor="emerald"
        />
        <StatCard
          title="Pending Receivables"
          value={formatCurrency(stats.pendingPayments)}
          subtitle="Unsettled balances"
          icon={Receipt}
          iconColor="amber"
        />
        <StatCard
          title="Payment Methods"
          value="Cash, UPI, Card"
          subtitle="Razorpay integrated"
          icon={CreditCard}
          iconColor="blue"
        />
        <StatCard
          title="Collection Rate"
          value="92%"
          subtitle="High recovery efficiency"
          icon={DollarSign}
          iconColor="teal"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="text-sm font-bold text-slate-900">Billing Modules Breakdown</h3>
            <Link href="/billing" className="text-xs text-blue-600 hover:underline">
              Ledger
            </Link>
          </CardHeader>
          <div className="p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50">
              <span className="font-semibold text-slate-800">Doctor OPD Consultation Charges</span>
              <span className="text-slate-600 font-mono">₹1,200 / visit</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50">
              <span className="font-semibold text-slate-800">ICU Bed Tariff (Daily)</span>
              <span className="text-slate-600 font-mono">₹5,000 / day</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50">
              <span className="font-semibold text-slate-800">General Ward Bed Tariff (Daily)</span>
              <span className="text-slate-600 font-mono">₹1,500 / day</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50">
              <span className="font-semibold text-slate-800">Pharmacy & Diagnostics Auto-Add</span>
              <Badge variant="success">Synchronized</Badge>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-sm font-bold text-slate-900">Payment Processing & Print Receipts</h3>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-slate-600">
            <p>
              Generate tax invoices conforming to hospital accounting guidelines. Invoices include GST/tax breakdown, itemized tariffs, doctor consultation credits, and printable receipts.
            </p>
            <Link href="/billing" className="block pt-2">
              <Button variant="outline" size="sm" className="w-full text-xs gap-1.5">
                Go to Invoices & Cashier Receipts <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
