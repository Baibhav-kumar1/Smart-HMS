"use client";

import React, { useState, useEffect } from "react";
import { BedDouble, Users, Plus, Filter, CheckCircle2, AlertCircle, Wrench, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BedAdmissionModal } from "@/components/beds/BedAdmissionModal";
import { BedDischargeModal } from "@/components/beds/BedDischargeModal";
import { AddBedModal } from "@/components/beds/AddBedModal";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import Link from "next/link";

export default function BedsPage() {
  const [wards, setWards] = useState<any[]>([]);
  const [beds, setBeds] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ total: 0, available: 0, occupied: 0, reserved: 0, maintenance: 0 });
  const [selectedWard, setSelectedWard] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [isLoading, setIsLoading] = useState(true);

  // Modals state
  const [admissionModalOpen, setAdmissionModalOpen] = useState(false);
  const [selectedBedId, setSelectedBedId] = useState<string | undefined>(undefined);
  const [dischargeModalOpen, setDischargeModalOpen] = useState(false);
  const [selectedAdmission, setSelectedAdmission] = useState<any>(null);
  const [addBedModalOpen, setAddBedModalOpen] = useState(false);

  const fetchBeds = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (selectedWard !== "ALL") params.set("wardId", selectedWard);
      if (selectedStatus !== "ALL") params.set("status", selectedStatus);

      const res = await fetch(`/api/beds?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setWards(data.wards || []);
        setBeds(data.beds || []);
        setStats(data.stats || {});
      }
    } catch (e) {
      console.error("Failed to load beds:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBeds();
  }, [selectedWard, selectedStatus]);

  const openAdmission = (bedId?: string) => {
    setSelectedBedId(bedId);
    setAdmissionModalOpen(true);
  };

  const openDischarge = (admission: any) => {
    setSelectedAdmission(admission);
    setDischargeModalOpen(true);
  };

  // Group beds by ward
  const groupedBeds: Record<string, any[]> = {};
  for (const b of beds) {
    const wardName = b.ward?.name || "General Ward";
    if (!groupedBeds[wardName]) groupedBeds[wardName] = [];
    groupedBeds[wardName].push(b);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Ward & Bed Matrix Management</h2>
          <p className="text-xs text-slate-500 mt-1">
            Real-time telemetry, bed allocation, automatic occupancy transitions, and discharge summaries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAddBedModalOpen(true)}
            className="gap-1.5 shadow-sm"
          >
            <Plus className="h-4 w-4" /> Add Bed
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => openAdmission()}
            className="gap-1.5 shadow-sm"
          >
            <Plus className="h-4 w-4" /> Admit Inpatient
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <StatCard
          title="Total Beds"
          value={stats.total}
          subtitle="Hospital bed capacity"
          icon={BedDouble}
          iconColor="blue"
        />
        <StatCard
          title="Available"
          value={stats.available}
          subtitle="Ready for admission"
          icon={CheckCircle2}
          iconColor="emerald"
        />
        <StatCard
          title="Occupied"
          value={stats.occupied}
          subtitle="Active inpatients"
          icon={Users}
          iconColor="blue"
        />
        <StatCard
          title="Reserved"
          value={stats.reserved}
          subtitle="Holding for transfer"
          icon={AlertCircle}
          iconColor="amber"
        />
        <StatCard
          title="Maintenance"
          value={stats.maintenance}
          subtitle="Sanitization in progress"
          icon={Wrench}
          iconColor="rose"
        />
      </div>

      {/* Filter Bar */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
              <Filter className="h-3.5 w-3.5" /> Ward:
            </span>
            <select
              className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800"
              value={selectedWard}
              onChange={(e) => setSelectedWard(e.target.value)}
            >
              <option value="ALL">All Hospital Wards</option>
              {wards.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} ({w.code})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-500 mr-1">Status:</span>
            {[
              { key: "ALL", label: "All" },
              { key: "AVAILABLE", label: "Available" },
              { key: "OCCUPIED", label: "Occupied" },
              { key: "RESERVED", label: "Reserved" },
              { key: "UNDER_MAINTENANCE", label: "Maintenance" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setSelectedStatus(tab.key)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedStatus === tab.key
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

      {/* Bed Matrix Groups */}
      {isLoading ? (
        <div className="py-24 text-center text-xs text-slate-400">Loading interactive bed grid...</div>
      ) : Object.keys(groupedBeds).length === 0 ? (
        <div className="py-24 text-center text-xs text-slate-400">No beds match current filters.</div>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedBeds).map(([wardName, wardBeds]) => (
            <div key={wardName} className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <BedDouble className="h-4 w-4 text-teal-600" />
                  {wardName}
                  <span className="text-xs text-slate-400 font-normal">
                    ({wardBeds.filter((b) => b.status === "OCCUPIED").length}/{wardBeds.length} Occupied)
                  </span>
                </h3>
              </div>

              {/* Grid of Bed Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {wardBeds.map((bed) => {
                  const activeAdmission = bed.admissions?.[0];

                  const statusColors = {
                    AVAILABLE: "border-emerald-200 hover:border-emerald-400 bg-white",
                    OCCUPIED: "border-blue-200 hover:border-blue-400 bg-blue-50/20",
                    RESERVED: "border-amber-200 bg-amber-50/20",
                    UNDER_MAINTENANCE: "border-slate-200 bg-slate-50",
                  };

                  return (
                    <div
                      key={bed.id}
                      className={`p-4 rounded-xl border transition-all shadow-xs flex flex-col justify-between ${
                        statusColors[bed.status as keyof typeof statusColors] || "border-slate-200"
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-slate-900 text-xs">
                            {bed.bedNumber}
                          </span>
                          <Badge status={bed.status} />
                        </div>

                        <div className="text-[11px] text-slate-500">
                          {bed.room?.roomNumber} • {bed.type} • {formatCurrency(bed.dailyCharge)}/day
                        </div>

                        {bed.status === "OCCUPIED" && activeAdmission && (
                          <div className="pt-2 border-t border-slate-100 text-xs space-y-1">
                            <p className="font-bold text-slate-900 truncate">
                              {activeAdmission.patient?.firstName} {activeAdmission.patient?.lastName}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              Dr. {activeAdmission.doctor?.user?.name}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              Adm: {formatDateTime(activeAdmission.admissionDate)}
                            </p>
                          </div>
                        )}

                        {bed.status === "AVAILABLE" && (
                          <div className="pt-2 border-t border-slate-100 text-xs text-emerald-700 font-medium">
                            ✓ Sanitized & Ready for Patient
                          </div>
                        )}
                      </div>

                      {/* Card Action Button */}
                      <div className="pt-3 border-t border-slate-100 mt-3 flex items-center justify-end gap-1.5">
                        {bed.status === "AVAILABLE" && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="h-7 text-xs w-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                            onClick={() => openAdmission(bed.id)}
                          >
                            Admit Patient
                          </Button>
                        )}

                        {bed.status === "OCCUPIED" && activeAdmission && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs w-full border-blue-200 text-blue-700 hover:bg-blue-50"
                            onClick={() => openDischarge(activeAdmission)}
                          >
                            Discharge & Release
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Admission Modal */}
      <BedAdmissionModal
        isOpen={admissionModalOpen}
        onClose={() => setAdmissionModalOpen(false)}
        onSuccess={fetchBeds}
        preSelectedBedId={selectedBedId}
      />

      {/* Discharge Modal */}
      {selectedAdmission && (
        <BedDischargeModal
          isOpen={dischargeModalOpen}
          onClose={() => {
            setDischargeModalOpen(false);
            setSelectedAdmission(null);
          }}
          onSuccess={fetchBeds}
          admission={selectedAdmission}
        />
      )}

      {/* Add Bed Modal */}
      <AddBedModal
        isOpen={addBedModalOpen}
        onClose={() => setAddBedModalOpen(false)}
        onSuccess={fetchBeds}
        wards={wards}
      />
    </div>
  );
}
