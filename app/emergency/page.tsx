"use client";

import React, { useState, useEffect } from "react";
import { ShieldAlert, HeartPulse, BedDouble, AlertCircle, Plus, Users, Clock, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmergencyTriageModal } from "@/components/emergency/EmergencyTriageModal";
import { formatDateTime } from "@/lib/utils";
import Link from "next/link";

export default function EmergencyPage() {
  const [activeAdmissions, setActiveAdmissions] = useState<any[]>([]);
  const [emergencyBeds, setEmergencyBeds] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchEmergencyData = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/emergency");
      const data = await res.json();
      if (data.success) {
        setActiveAdmissions(data.emergencyAdmissions || []);
        setEmergencyBeds(data.emergencyBeds || []);
        setDoctors(data.emergencyDoctors || []);
      }
    } catch (e) {
      console.error("Failed to load emergency data:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmergencyData();
    const interval = setInterval(fetchEmergencyData, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* High Alert Banner */}
      <div className="p-4 rounded-2xl bg-rose-600 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            <ShieldAlert className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight">Level-1 Trauma & Emergency Command</h2>
            <p className="text-xs text-rose-100">
              24/7 Resuscitation suite, on-call trauma physician dispatch, and rapid bed intake.
            </p>
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsModalOpen(true)}
          className="bg-white text-rose-700 hover:bg-rose-50 border-none font-bold shadow-sm shrink-0"
        >
          <Plus className="h-4 w-4 mr-1" /> Rapid Emergency Intake
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Active Emergency Cases"
          value={activeAdmissions.length}
          subtitle="Under clinical care"
          icon={HeartPulse}
          iconColor="rose"
        />
        <StatCard
          title="Available Trauma Beds"
          value={emergencyBeds.length}
          subtitle="Immediate intake ready"
          icon={BedDouble}
          iconColor="emerald"
        />
        <StatCard
          title="On-Call Trauma Doctors"
          value={doctors.length}
          subtitle="Emergency response team"
          icon={Users}
          iconColor="blue"
        />
        <StatCard
          title="Triage Protocol"
          value="Red / Yellow / Green"
          subtitle="Clinician assessed"
          icon={Clock}
          iconColor="amber"
        />
      </div>

      {/* Active Emergency Patients Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-rose-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">Active Emergency Admissions Queue</h3>
              <p className="text-xs text-slate-500">Live trauma tracking and physician orders</p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
            {activeAdmissions.length} Inpatient Cases
          </span>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 font-semibold uppercase tracking-wider">
                <th className="py-3 px-4">Patient Profile</th>
                <th className="py-3 px-4">Emergency Bed</th>
                <th className="py-3 px-4">Assigned Doctor</th>
                <th className="py-3 px-4">Admitted Timestamp</th>
                <th className="py-3 px-4">Triage & Clinical Diagnosis</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    Loading emergency board...
                  </td>
                </tr>
              ) : activeAdmissions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No active emergency cases. Trauma beds are available.
                  </td>
                </tr>
              ) : (
                activeAdmissions.map((adm) => (
                  <tr key={adm.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <Link
                        href={`/patients/${adm.patient?.id}`}
                        className="font-bold text-slate-900 hover:text-blue-600 block"
                      >
                        {adm.patient?.firstName} {adm.patient?.lastName}
                      </Link>
                      <span className="text-[11px] text-slate-500 font-mono">
                        {adm.patient?.patientNumber} • Phone: {adm.patient?.phone}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <span className="font-mono font-bold text-slate-900 bg-rose-50 px-2 py-1 rounded border border-rose-100 text-xs">
                        {adm.bed?.bedNumber || "Corridor Triage"}
                      </span>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        {adm.bed?.ward?.name}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-slate-800 font-medium">
                      Dr. {adm.doctor?.user?.name}
                    </td>

                    <td className="py-3 px-4 text-slate-600 font-mono">
                      {formatDateTime(adm.admissionDate)}
                    </td>

                    <td className="py-3 px-4 max-w-sm truncate text-slate-800 font-medium">
                      {adm.admittingDiagnosis}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <Link href={`/patients/${adm.patient?.id}`}>
                        <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                          Patient Chart <ArrowRight className="h-3 w-3" />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <EmergencyTriageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchEmergencyData}
        availableBeds={emergencyBeds}
        onDutyDoctors={doctors}
      />
    </div>
  );
}
