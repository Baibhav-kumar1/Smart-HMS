"use client";

import React from "react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Calendar, FileHeart, Pill, Receipt, FlaskConical, ArrowRight, HeartPulse } from "lucide-react";
import Link from "next/link";

interface PatientDashboardProps {
  user: any;
}

export function PatientDashboard({ user }: PatientDashboardProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Patient Personal Health Portal</h2>
          <p className="text-xs text-slate-500 mt-1">
            Welcome back, {user.name}. View your medical timeline, digital prescriptions, test reports, and bills.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/appointments">
            <Button variant="primary" size="sm" className="gap-1.5">
              <Calendar className="h-4 w-4" /> Book New Appointment
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Active Prescriptions"
          value="1"
          subtitle="Telma 40 & Atorva 20"
          icon={Pill}
          iconColor="amber"
        />
        <StatCard
          title="Diagnostic Reports"
          value="1"
          subtitle="Lipid Profile (Normal)"
          icon={FlaskConical}
          iconColor="teal"
        />
        <StatCard
          title="Past Visits"
          value="1"
          subtitle="Dr. Rajesh Koothrappali"
          icon={HeartPulse}
          iconColor="blue"
        />
        <StatCard
          title="Settled Invoices"
          value="₹2,357"
          subtitle="Fully settled"
          icon={Receipt}
          iconColor="emerald"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Pill className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900">Current Medications & Dosage</h3>
            </div>
            <Badge status="ACTIVE" />
          </CardHeader>
          <div className="p-4 space-y-3">
            <div className="p-3 rounded-lg border border-slate-200/90 bg-slate-50/50 text-xs">
              <span className="font-bold text-slate-900 block">Telma 40 (Telmisartan 40mg)</span>
              <p className="text-slate-600 mt-0.5">Take 1 tablet once daily post breakfast for 30 days.</p>
            </div>
            <div className="p-3 rounded-lg border border-slate-200/90 bg-slate-50/50 text-xs">
              <span className="font-bold text-slate-900 block">Atorva 20 (Atorvastatin 20mg)</span>
              <p className="text-slate-600 mt-0.5">Take 1 tablet once daily at bedtime after dinner for 30 days.</p>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-cyan-600" />
              <h3 className="text-sm font-bold text-slate-900">Recent Diagnostic Investigation</h3>
            </div>
            <Badge status="APPROVED" />
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50/40 text-emerald-900">
              <span className="font-bold block">Lipid Profile Test</span>
              <p className="mt-0.5">Total Cholesterol: 168 mg/dL • LDL: 89 mg/dL (Optimal) • HDL: 48 mg/dL</p>
              <p className="text-[11px] text-emerald-700 mt-1 font-medium">Pathologist conclusion: Target LDL achieved.</p>
            </div>
            <Link href="/patients" className="block pt-1">
              <Button variant="outline" size="sm" className="w-full text-xs gap-1.5">
                View Full Patient Clinical Timeline <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
