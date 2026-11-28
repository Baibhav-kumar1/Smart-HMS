"use client";

import React from "react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BedDouble, Users, HeartPulse, Activity, ArrowRight, ShieldAlert } from "lucide-react";
import Link from "next/link";

interface NurseDashboardProps {
  stats: any;
  bedOccupancyByWard: any[];
}

export function NurseDashboard({ stats, bedOccupancyByWard }: NurseDashboardProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Nurse Station & Inpatient Ward
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Ward telemetry, admitted patient roster, and vital sign monitoring.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/beds">
            <Button variant="primary" size="sm" className="gap-1.5">
              <BedDouble className="h-4 w-4" /> View Ward Bed Matrix
            </Button>
          </Link>
          <Link href="/emergency">
            <Button variant="danger" size="sm" className="gap-1.5">
              <ShieldAlert className="h-4 w-4" /> Emergency Triage
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Occupied Beds"
          value={stats.occupiedBeds}
          subtitle="Patients admitted"
          icon={Users}
          iconColor="blue"
        />
        <StatCard
          title="Available Beds"
          value={stats.availableBeds}
          subtitle="Sanitized & ready"
          icon={BedDouble}
          iconColor="emerald"
        />
        <StatCard
          title="Reserved Beds"
          value={stats.reservedBeds}
          subtitle="Holding for transfer"
          icon={Activity}
          iconColor="amber"
        />
        <StatCard
          title="Emergency Admissions"
          value={stats.emergencyAdmissions}
          subtitle="Critical care active"
          icon={HeartPulse}
          iconColor="rose"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="text-sm font-bold text-slate-900">Ward Occupancy Summary</h3>
            <Link href="/beds" className="text-xs text-blue-600 hover:underline">
              Bed Details
            </Link>
          </CardHeader>
          <div className="divide-y divide-slate-100 p-4 space-y-4">
            {bedOccupancyByWard.map((w) => (
              <div key={w.code} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900">{w.wardName}</span>
                  <span className="text-slate-500">
                    {w.occupied}/{w.total} Beds ({w.occupancyRate}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      w.occupancyRate > 80
                        ? "bg-rose-500"
                        : w.occupancyRate > 50
                        ? "bg-amber-500"
                        : "bg-emerald-500"
                    }`}
                    style={{ width: `${w.occupancyRate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-sm font-bold text-slate-900">Nursing Operations & Shift Handover</h3>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3.5 rounded-xl border border-blue-100 bg-blue-50/40 text-xs space-y-1">
              <span className="font-bold text-blue-900 flex items-center gap-1.5">
                <HeartPulse className="h-4 w-4 text-blue-600" /> Vitals Monitoring Protocol
              </span>
              <p className="text-blue-800">
                ICU patients require Q2H vitals recording (BP, SpO2, Pulse, Temp). General ward patients Q6H.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white text-xs space-y-1">
              <span className="font-bold text-slate-800">Bed Sanitization Status</span>
              <p className="text-slate-500">
                2 beds in ICU Pod A currently scheduled for post-discharge terminal disinfection.
              </p>
            </div>

            <Link href="/beds" className="block pt-2">
              <Button variant="outline" size="sm" className="w-full text-xs gap-1.5">
                Manage Inpatient Admissions & Discharges <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
