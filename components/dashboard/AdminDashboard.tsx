"use client";

import React from "react";
import {
  Users,
  UserCheck,
  Briefcase,
  Calendar,
  BedDouble,
  DollarSign,
  AlertCircle,
  Clock,
  ShieldAlert,
  FlaskConical,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { StatCard, Card, CardHeader, CardContent } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import Link from "next/link";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface AdminDashboardProps {
  stats: any;
  bedOccupancyByWard: any[];
  monthlyTrends: any[];
  todaySchedule: any[];
  recentActivities: any[];
}

export function AdminDashboard({
  stats,
  bedOccupancyByWard,
  monthlyTrends,
  todaySchedule,
  recentActivities,
}: AdminDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Hospital Executive Overview</h2>
          <p className="text-xs text-slate-500 mt-1">
            Real-time telemetry, bed allocation, financial cash flow, and clinical department operations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/emergency">
            <Button variant="danger" size="sm" className="gap-1.5 shadow-sm">
              <ShieldAlert className="h-4 w-4" /> Emergency Triage
            </Button>
          </Link>
          <Link href="/appointments">
            <Button variant="primary" size="sm" className="gap-1.5 shadow-sm">
              <Calendar className="h-4 w-4" /> Schedule Visit
            </Button>
          </Link>
        </div>
      </div>

      {/* Primary KPI Grid (10 KPIs as required by Section 3) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <StatCard
          title="Total Patients"
          value={stats.totalPatients}
          subtitle="Registered health records"
          icon={Users}
          iconColor="blue"
          trend={{ value: "+14%", isPositive: true }}
        />
        <StatCard
          title="Total Doctors"
          value={stats.totalDoctors}
          subtitle="Specialists & Consultants"
          icon={UserCheck}
          iconColor="emerald"
        />
        <StatCard
          title="Total Staff"
          value={stats.totalStaff}
          subtitle="Nurses & Clinical Team"
          icon={Briefcase}
          iconColor="teal"
        />
        <StatCard
          title="Appointments Today"
          value={todaySchedule.length}
          subtitle="Tokens scheduled"
          icon={Calendar}
          iconColor="purple"
          trend={{ value: "+8%", isPositive: true }}
        />
        <StatCard
          title="Bed Occupancy"
          value={`${stats.bedOccupancyRate}%`}
          subtitle={`${stats.occupiedBeds} occupied / ${stats.totalBeds} total`}
          icon={BedDouble}
          iconColor={stats.bedOccupancyRate > 80 ? "rose" : "amber"}
        />
        <StatCard
          title="Available Beds"
          value={stats.availableBeds}
          subtitle="Ready for admission"
          icon={BedDouble}
          iconColor="emerald"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          subtitle="Reconciled collections"
          icon={DollarSign}
          iconColor="emerald"
          trend={{ value: "+18%", isPositive: true }}
        />
        <StatCard
          title="Pending Payments"
          value={formatCurrency(stats.pendingPayments)}
          subtitle="Outstanding balances"
          icon={AlertCircle}
          iconColor="amber"
        />
        <StatCard
          title="Emergency Cases"
          value={stats.emergencyAdmissions}
          subtitle="Active trauma admissions"
          icon={ShieldAlert}
          iconColor="rose"
        />
        <StatCard
          title="Pending Lab Tests"
          value={stats.pendingLabReports}
          subtitle="In processing & review"
          icon={FlaskConical}
          iconColor="blue"
        />
      </div>

      {/* Recharts Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Volume & Revenue Analytics */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Patient Volume & Revenue Growth</h3>
              <p className="text-xs text-slate-500">Monthly patient footfall correlated with collections (₹)</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600"></span> Patients
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full bg-teal-500"></span> Revenue (₹)
              </span>
            </div>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrends}>
                <defs>
                  <linearGradient id="patientGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f2336",
                    borderColor: "#1e3a8a",
                    borderRadius: "0.5rem",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="patients"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#patientGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#0d9488"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#revGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Ward Bed Occupancy Breakdown */}
        <Card>
          <CardHeader>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Bed Occupancy by Ward</h3>
              <p className="text-xs text-slate-500">Live capacity utilization</p>
            </div>
            <Link href="/beds" className="text-xs text-blue-600 hover:underline flex items-center gap-0.5">
              Matrix <ArrowUpRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bedOccupancyByWard} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                <YAxis
                  type="category"
                  dataKey="code"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f2336",
                    borderRadius: "0.5rem",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                  formatter={(val: any) => [`${val}% Occupied`, "Occupancy Rate"]}
                />
                <Bar dataKey="occupancyRate" fill="#0f2b48" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Two Column Layout: Today's Appointments & Recent Activity Trail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Today's Appointment Schedule</h3>
                <p className="text-xs text-slate-500">Real-time consultation queue & token management</p>
              </div>
            </div>
            <Link href="/appointments" className="text-xs text-blue-600 hover:underline font-medium">
              View all
            </Link>
          </CardHeader>
          <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {todaySchedule.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">No appointments scheduled for today.</div>
            ) : (
              todaySchedule.map((apt: any) => (
                <div key={apt.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-700 flex flex-col items-center justify-center font-bold text-xs shrink-0">
                      <span>#{apt.tokenNumber || "—"}</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {apt.patient.firstName} {apt.patient.lastName}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {apt.department.name} • Dr. {apt.doctor.user.name}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <Badge status={apt.status} />
                    <p className="text-[11px] font-medium text-slate-600 mt-1 flex items-center gap-1 justify-end">
                      <Clock className="h-3 w-3 text-slate-400" /> {apt.timeSlot}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Audit Trail & Recent Hospital Activities */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-teal-600" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Hospital Activity & Audit Trail</h3>
                <p className="text-xs text-slate-500">Timestamped logs across all departments</p>
              </div>
            </div>
            <Link href="/settings" className="text-xs text-blue-600 hover:underline font-medium">
              Audit log
            </Link>
          </CardHeader>
          <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {recentActivities.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">No recent hospital activity recorded.</div>
            ) : (
              recentActivities.map((act: any) => (
                <div key={act.id} className="p-4 flex items-start gap-3 hover:bg-slate-50 transition-colors">
                  <div className="h-2 w-2 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-900">
                      {act.action.replace(/_/g, " ")}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {act.details || `Entity: ${act.entityType}`}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {formatDateTime(act.timestamp)} {act.user?.name ? `• by ${act.user.name}` : ""}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
