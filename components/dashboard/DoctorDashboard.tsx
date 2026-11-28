"use client";

import React from "react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Calendar, Users, FileHeart, Clock, Stethoscope, ArrowRight, FlaskConical, Pill } from "lucide-react";
import Link from "next/link";

interface DoctorDashboardProps {
  todaySchedule: any[];
  user: any;
}

export function DoctorDashboard({ todaySchedule, user }: DoctorDashboardProps) {
  const waitingPatients = todaySchedule.filter((a) => a.status === "CHECKED_IN" || a.status === "CONFIRMED");
  const completedToday = todaySchedule.filter((a) => a.status === "COMPLETED");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Doctor Clinical Portal
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Welcome, Dr. {user.name}. Consultation suite & inpatient clinical queue.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/emr">
            <Button variant="primary" size="sm" className="gap-1.5">
              <Stethoscope className="h-4 w-4" /> Start New Consultation
            </Button>
          </Link>
          <Link href="/laboratory">
            <Button variant="outline" size="sm" className="gap-1.5">
              <FlaskConical className="h-4 w-4" /> Order Investigations
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Today's Appointments"
          value={todaySchedule.length}
          subtitle="Scheduled roster"
          icon={Calendar}
          iconColor="blue"
        />
        <StatCard
          title="Waiting in Queue"
          value={waitingPatients.length}
          subtitle="Patients checked-in"
          icon={Users}
          iconColor="amber"
        />
        <StatCard
          title="Consultations Done"
          value={completedToday.length}
          subtitle="EMR notes completed"
          icon={FileHeart}
          iconColor="emerald"
        />
        <StatCard
          title="Consultation Rate"
          value="₹1,200"
          subtitle="Specialist OPD fee"
          icon={Stethoscope}
          iconColor="purple"
        />
      </div>

      {/* Main Queue & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Waiting & Today's Schedule */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-600" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Patient Queue for Today</h3>
                <p className="text-xs text-slate-500">Live consultation status and intake</p>
              </div>
            </div>
            <Link href="/appointments" className="text-xs text-blue-600 hover:underline">
              Full Schedule
            </Link>
          </CardHeader>
          <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
            {todaySchedule.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No patients scheduled for today.
              </div>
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
                        {apt.patient.patientNumber} • Blood: {apt.patient.bloodGroup || "—"} • {apt.reason}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge status={apt.status} />
                    <Link href={`/emr?patientId=${apt.patient.id}&appointmentId=${apt.id}`}>
                      <Button variant="primary" size="sm" className="h-8 text-xs gap-1">
                        Consult <ArrowRight className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Quick Clinical Shortcuts */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <h3 className="text-sm font-bold text-slate-900">Clinical Shortcuts</h3>
            </CardHeader>
            <CardContent className="space-y-2.5">
              <Link href="/emr" className="block">
                <div className="p-3 rounded-lg border border-slate-200/90 hover:border-blue-400 hover:bg-blue-50/30 transition-all flex items-center gap-3">
                  <div className="p-2 rounded-md bg-blue-50 text-blue-600">
                    <Stethoscope className="h-4 w-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">Clinical Consultation EMR</h5>
                    <p className="text-[11px] text-slate-500">Record vitals, diagnosis, and treatment plan</p>
                  </div>
                </div>
              </Link>

              <Link href="/pharmacy" className="block">
                <div className="p-3 rounded-lg border border-slate-200/90 hover:border-amber-400 hover:bg-amber-50/30 transition-all flex items-center gap-3">
                  <div className="p-2 rounded-md bg-amber-50 text-amber-600">
                    <Pill className="h-4 w-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">Hospital Formulary & Drugs</h5>
                    <p className="text-[11px] text-slate-500">Search available medicines & batches</p>
                  </div>
                </div>
              </Link>

              <Link href="/laboratory" className="block">
                <div className="p-3 rounded-lg border border-slate-200/90 hover:border-cyan-400 hover:bg-cyan-50/30 transition-all flex items-center gap-3">
                  <div className="p-2 rounded-md bg-cyan-50 text-cyan-600">
                    <FlaskConical className="h-4 w-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">Diagnostic Investigations</h5>
                    <p className="text-[11px] text-slate-500">Order CBC, Lipid, Cardiac Troponin tests</p>
                  </div>
                </div>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
