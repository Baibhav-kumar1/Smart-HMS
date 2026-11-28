"use client";

import React, { useState, useEffect } from "react";
import { Pill, AlertTriangle, Search, Filter, ShoppingCart, Calendar, CheckCircle2, Plus } from "lucide-react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DispenseMedicineModal } from "@/components/pharmacy/DispenseMedicineModal";
import { AddMedicineModal } from "@/components/pharmacy/AddMedicineModal";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function PharmacyPage() {
  const [medicines, setMedicines] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ totalMedicines: 0, lowStockItems: 0, expiredItems: 0 });
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isDispenseOpen, setIsDispenseOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedMed, setSelectedMed] = useState<any>(null);

  const fetchPharmacy = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (filter !== "ALL") params.set("filter", filter);
      if (search) params.set("search", search);

      const res = await fetch(`/api/pharmacy?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setMedicines(data.medicines || []);
        setStats(data.stats || {});
      }
    } catch (e) {
      console.error("Failed to load pharmacy data:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPharmacy();
  }, [filter, search]);

  const openDispenseFor = (med?: any) => {
    setSelectedMed(med || null);
    setIsDispenseOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Pharmacy & Medicine Inventory</h2>
          <p className="text-xs text-slate-500 mt-1">
            Formulary drug catalog, real-time stock levels, automated low-stock warnings, and transactional dispensing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAddOpen(true)}
            className="gap-1.5 shadow-sm"
          >
            <Plus className="h-4 w-4" /> Add Medicine
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => openDispenseFor()}
            className="gap-1.5 shadow-sm"
          >
            <ShoppingCart className="h-4 w-4" /> Dispense Medicines
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Catalog Medicines"
          value={stats.totalMedicines}
          subtitle="Formulary inventory"
          icon={Pill}
          iconColor="blue"
        />
        <StatCard
          title="Low Stock Warnings"
          value={stats.lowStockItems}
          subtitle="Below reorder threshold"
          icon={AlertTriangle}
          iconColor="rose"
        />
        <StatCard
          title="Expired / Critical"
          value={stats.expiredItems}
          subtitle="Prohibited from dispense"
          icon={Calendar}
          iconColor="amber"
        />
        <StatCard
          title="Dispense Automation"
          value="100%"
          subtitle="Real-time stock ledger"
          icon={CheckCircle2}
          iconColor="emerald"
        />
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by brand name, generic formulation, manufacturer..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-800"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
              <Filter className="h-3.5 w-3.5" /> Filter:
            </span>
            {[
              { key: "ALL", label: "All Drugs" },
              { key: "LOW_STOCK", label: "⚠️ Low Stock Alerts" },
              { key: "EXPIRED", label: "Approaching Expiry" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  filter === tab.key
                    ? "bg-navy-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Medicines Inventory Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 font-semibold uppercase tracking-wider">
                <th className="py-3 px-4">Medicine Name</th>
                <th className="py-3 px-4">Generic Formulation</th>
                <th className="py-3 px-4">Manufacturer</th>
                <th className="py-3 px-4">Category & Strength</th>
                <th className="py-3 px-4">Stock Level</th>
                <th className="py-3 px-4">Selling Price</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    Loading pharmacy inventory ledger...
                  </td>
                </tr>
              ) : medicines.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No medicines match the selected filter.
                  </td>
                </tr>
              ) : (
                medicines.map((med) => (
                  <tr key={med.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-900">{med.name}</p>
                      <p className="text-[11px] text-slate-400 font-mono">
                        Batch: {med.inventories?.[0]?.batchNumber || "—"}
                      </p>
                    </td>

                    <td className="py-3 px-4 text-slate-600 max-w-xs truncate">
                      {med.genericName}
                    </td>

                    <td className="py-3 px-4 text-slate-600 font-medium">
                      {med.manufacturer}
                    </td>

                    <td className="py-3 px-4">
                      <span className="font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 text-[11px]">
                        {med.category} • {med.strength}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="space-y-1">
                        <span className="font-mono font-bold text-slate-900">
                          {med.totalStock} units
                        </span>
                        <div className="w-24 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              med.isLowStock ? "bg-rose-500" : "bg-emerald-500"
                            }`}
                            style={{ width: `${Math.min(100, (med.totalStock / (med.reorderLevel * 2)) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {formatCurrency(med.unitPrice)}
                    </td>

                    <td className="py-3 px-4">
                      {med.isLowStock ? (
                        <Badge status="LOW_STOCK" />
                      ) : med.isExpired ? (
                        <Badge status="EXPIRED" />
                      ) : (
                        <Badge status="ACTIVE" />
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openDispenseFor(med)}
                        className="h-7 text-xs gap-1"
                      >
                        Dispense
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <DispenseMedicineModal
        isOpen={isDispenseOpen}
        onClose={() => setIsDispenseOpen(false)}
        onSuccess={fetchPharmacy}
        preSelectedMedicine={selectedMed}
      />

      {/* Add Medicine Modal */}
      <AddMedicineModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={fetchPharmacy}
      />
    </div>
  );
}
