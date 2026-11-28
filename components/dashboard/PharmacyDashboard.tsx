"use client";

import React from "react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Pill, AlertTriangle, Calendar, ShoppingCart, ArrowRight } from "lucide-react";
import Link from "next/link";

export function PharmacyDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Pharmacy & Drug Inventory</h2>
          <p className="text-xs text-slate-500 mt-1">
            Medicine dispensing, automated batch tracking, low-stock reorder warnings, and expiry management.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/pharmacy">
            <Button variant="primary" size="sm" className="gap-1.5">
              <ShoppingCart className="h-4 w-4" /> Dispense Medicines
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Catalog Items"
          value="12"
          subtitle="Formulary drugs"
          icon={Pill}
          iconColor="blue"
        />
        <StatCard
          title="Low Stock Warnings"
          value="2"
          subtitle="Below reorder level"
          icon={AlertTriangle}
          iconColor="rose"
        />
        <StatCard
          title="Active Batches"
          value="12"
          subtitle="Verified batch codes"
          icon={Calendar}
          iconColor="teal"
        />
        <StatCard
          title="Avg Dispense Time"
          value="2.4m"
          subtitle="High efficiency"
          icon={ShoppingCart}
          iconColor="emerald"
        />
      </div>

      {/* Low Stock Alerts & Fast Action */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              <h3 className="text-sm font-bold text-slate-900">Inventory Threshold Alerts</h3>
            </div>
            <Link href="/pharmacy?filter=LOW_STOCK" className="text-xs text-blue-600 hover:underline">
              View All
            </Link>
          </CardHeader>
          <div className="p-4 space-y-3">
            <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/50 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">Telma 40 (Telmisartan 40mg)</p>
                <p className="text-[11px] text-slate-600">Stock: 15 units remaining • Reorder threshold: 30</p>
              </div>
              <Badge status="LOW_STOCK" />
            </div>

            <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/50 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">Metformin 500 SR (Sun Pharma)</p>
                <p className="text-[11px] text-slate-600">Stock: 12 units remaining • Reorder threshold: 25</p>
              </div>
              <Badge status="LOW_STOCK" />
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-sm font-bold text-slate-900">Pharmacy Automation Rules</h3>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-slate-600">
            <p className="leading-relaxed">
              ✅ <strong>Automatic Stock Decrement</strong>: Every dispensed unit is immediately decremented in a transactional database write.
            </p>
            <p className="leading-relaxed">
              ✅ <strong>Expiry Protection</strong>: System automatically prevents dispensing expired drugs or batches with less than 15 days validity.
            </p>
            <p className="leading-relaxed">
              ✅ <strong>Hospital Billing Sync</strong>: Dispensing medicine automatically generates an itemized pharmacy invoice line for the patient.
            </p>
            <Link href="/pharmacy" className="block pt-2">
              <Button variant="outline" size="sm" className="w-full text-xs gap-1.5">
                Go to Pharmacy POS & Inventory <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
