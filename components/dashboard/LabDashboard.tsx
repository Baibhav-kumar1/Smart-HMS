"use client";

import React from "react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FlaskConical, CheckCircle, Clock, ShieldAlert, ArrowRight } from "lucide-react";
import Link from "next/link";

export function LabDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Laboratory & Pathology</h2>
          <p className="text-xs text-slate-500 mt-1">
            Diagnostic investigations, sample collection tracking, clinical chemistry, and pathologist reports.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/laboratory">
            <Button variant="primary" size="sm" className="gap-1.5">
              <FlaskConical className="h-4 w-4" /> Open Laboratory Workbench
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Catalog Tests"
          value="8"
          subtitle="Hematology, Bio, Radio"
          icon={FlaskConical}
          iconColor="blue"
        />
        <StatCard
          title="Samples In Process"
          value="2"
          subtitle="Biochemical analysis"
          icon={Clock}
          iconColor="amber"
        />
        <StatCard
          title="Reports Approved"
          value="2"
          subtitle="Pathologist signed"
          icon={CheckCircle}
          iconColor="emerald"
        />
        <StatCard
          title="Critical Alerts"
          value="1"
          subtitle="Troponin-I Elevation"
          icon={ShieldAlert}
          iconColor="rose"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4 text-cyan-600" />
            <h3 className="text-sm font-bold text-slate-900">Diagnostic Workflow Automation</h3>
          </div>
          <Link href="/laboratory" className="text-xs text-blue-600 hover:underline">
            Workbench
          </Link>
        </CardHeader>
        <CardContent className="space-y-4 text-xs text-slate-600">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
              <span className="font-bold text-slate-900 block mb-1">Step 1: Test Requested</span>
              <p className="text-[11px] text-slate-500">Doctor orders test directly from EMR consultation.</p>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
              <span className="font-bold text-slate-900 block mb-1">Step 2: Sample Barcoded</span>
              <p className="text-[11px] text-slate-500">Phlebotomist barcodes blood, urine or tissue specimen.</p>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
              <span className="font-bold text-slate-900 block mb-1">Step 3: Pathologist Sign-off</span>
              <p className="text-[11px] text-slate-500">Normal vs abnormal flagged against standard reference ranges.</p>
            </div>
          </div>

          <Link href="/laboratory" className="block pt-2">
            <Button variant="outline" size="sm" className="w-full text-xs gap-1.5">
              Enter Results & Validate Diagnostics <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
