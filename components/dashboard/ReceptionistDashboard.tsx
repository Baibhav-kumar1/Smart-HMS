"use client";

import React from "react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Users, Calendar, UserPlus, Clock, CheckCircle2, BedDouble, Search } from "lucide-react";
import Link from "next/link";

interface ReceptionistDashboardProps {
  todaySchedule: any[];
  stats: any;
}

export function ReceptionistDashboard({ todaySchedule, stats }: ReceptionistDashboardProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Front Desk & Reception</h2>
          <p className="text-xs text-slate-500 mt-1">
            Patient intake, OPD token generation, doctor appointments, and bed inquiries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/patients">
            <Button variant="primary" size="sm" className="gap-1.5">
              <UserPlus className="h-4 w-4" /> Register Walk-in Patient
            </Button>
          </Link>
          <Link href="/appointments">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Calendar className="h-4 w-4" /> Book Appointment
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Today's Appointments"
          value={todaySchedule.length}
          subtitle="Scheduled roster"
          icon={Calendar}
          iconColor="blue"
        />
        <StatCard
          title="Total Registered"
          value={stats.totalPatients}
          subtitle="Active patient records"
          icon={Users}
          iconColor="teal"
        />
        <StatCard
          title="Available Beds"
          value={stats.availableBeds}
          subtitle="Ready for intake"
          icon={BedDouble}
          iconColor="emerald"
        />
        <StatCard
          title="Active Doctors"
          value={stats.totalDoctors}
          subtitle="Consultation suites"
          icon={Clock}
          iconColor="purple"
        />
      </div>

      {/* Patient Intake Queue */}
      <Card>
        <CardHeader>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Today's Patient Arrival & Check-In Queue</h3>
            <p className="text-xs text-slate-500">Check in patients as they arrive at the reception desk</p>
          </div>
          <Link href="/appointments" className="text-xs text-blue-600 hover:underline font-medium">
            Manage All
          </Link>
        </CardHeader>
        <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
          {todaySchedule.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">No appointments scheduled for today.</div>
          ) : (
            todaySchedule.map((apt: any) => (
              <div key={apt.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-700 flex flex-col items-center justify-center font-bold text-xs shrink-0">
                    <span>#{apt.tokenNumber || "—"}</span>
                    <span className="text-[9px] font-normal text-slate-500">{apt.timeSlot}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {apt.patient.firstName} {apt.patient.lastName}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Phone: {apt.patient.phone} • Doctor: Dr. {apt.doctor.user.name} ({apt.department.name})
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge status={apt.status} />
                  <Link href="/appointments">
                    <Button variant="secondary" size="sm" className="text-xs h-8">
                      Update Status
                    </Button>
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
