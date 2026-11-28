"use client";

import React, { useState, useEffect } from "react";
import { Settings, ShieldCheck, Activity, Database, Key, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDateTime } from "@/lib/utils";

export default function SettingsPage() {
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [entityFilter, setEntityFilter] = useState("ALL");
  const [isLoading, setIsLoading] = useState(true);

  const fetchAuditLogs = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (entityFilter !== "ALL") params.set("entityType", entityFilter);

      const res = await fetch(`/api/audit-logs?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setAuditLogs(data.logs || []);
      }
    } catch (e) {
      console.error("Failed to load audit logs:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditLogs();
  }, [entityFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">System Settings & Compliance Audit Trail</h2>
        <p className="text-xs text-slate-500 mt-1">
          Hospital configuration, third-party integration health, and immutable regulatory audit logs.
        </p>
      </div>

      {/* Integration Status Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
              <Key className="h-4 w-4 text-purple-600" /> Clerk Authentication
            </span>
            <Badge variant="success">Dual-Mode Ready</Badge>
          </div>
          <p className="text-[11px] text-slate-500">
            RBAC + Demo Impersonator active. Production Clerk API hooks mounted.
          </p>
        </Card>

        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
              <Database className="h-4 w-4 text-blue-600" /> PostgreSQL & Prisma
            </span>
            <Badge variant="success">Connected</Badge>
          </div>
          <p className="text-[11px] text-slate-500">
            Prisma ORM with ~30 normalized multi-hospital tenant models.
          </p>
        </Card>

        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> Indian DPDP & Health Data
            </span>
            <Badge variant="info">Enforced</Badge>
          </div>
          <p className="text-[11px] text-slate-500">
            Role-isolated access controls & clinical modifications strictly audited.
          </p>
        </Card>

        <Card className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
              <Activity className="h-4 w-4 text-teal-600" /> Payment & Razorpay
            </span>
            <Badge variant="success">Configured</Badge>
          </div>
          <p className="text-[11px] text-slate-500">
            Multi-mode cashier engine: Cash, UPI, POS Cards, Razorpay Webhooks.
          </p>
        </Card>
      </div>

      {/* Hospital Identity Profile */}
      <Card>
        <CardHeader>
          <h3 className="text-sm font-bold text-slate-900">Hospital Master Entity Configuration</h3>
          <Badge variant="default">APEX-MAIN (Tenant Root)</Badge>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Facility Name</span>
            <span className="font-semibold text-slate-900">Apex International Super Specialty Hospital</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Health City Campus</span>
            <span className="font-semibold text-slate-900">Plot 42, Health City Boulevard, Sector 18, New Delhi</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Emergency Hotline & Email</span>
            <span className="font-semibold text-slate-900">+91 (011) 4988-7700 • contact@apexhealth.in</span>
          </div>
        </CardContent>
      </Card>

      {/* Regulatory Audit Trail Explorer */}
      <Card>
        <CardHeader>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Compliance & Clinical Audit Trail</h3>
            <p className="text-xs text-slate-500">Timestamped ledger of clinical diagnoses, admissions, drug dispenses, and cashier receipts</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700"
              value={entityFilter}
              onChange={(e) => setEntityFilter(e.target.value)}
            >
              <option value="ALL">All Entities</option>
              <option value="Patient">Patient Actions</option>
              <option value="Admission">Bed & Admissions</option>
              <option value="MedicalRecord">EMR & Consultations</option>
              <option value="Medicine">Pharmacy Dispense</option>
              <option value="LabRequest">Diagnostic Requests</option>
              <option value="Payment">Financial Payments</option>
            </select>
            <button
              onClick={fetchAuditLogs}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 font-semibold uppercase tracking-wider">
                <th className="py-2.5 px-4">Timestamp</th>
                <th className="py-2.5 px-4">Action Event</th>
                <th className="py-2.5 px-4">Entity</th>
                <th className="py-2.5 px-4">Actor / User</th>
                <th className="py-2.5 px-4">Transaction Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 font-sans text-xs">
                    Loading compliance audit trail...
                  </td>
                </tr>
              ) : auditLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 font-sans text-xs">
                    No audit logs match current filter.
                  </td>
                </tr>
              ) : (
                auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-4 text-slate-600 whitespace-nowrap">
                      {formatDateTime(log.timestamp)}
                    </td>

                    <td className="py-2.5 px-4">
                      <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                        {log.action}
                      </span>
                    </td>

                    <td className="py-2.5 px-4 text-slate-700 font-semibold font-sans">
                      {log.entityType}
                    </td>

                    <td className="py-2.5 px-4 text-slate-800 font-sans">
                      {log.user?.name || "System Automation Engine"}
                    </td>

                    <td className="py-2.5 px-4 text-slate-600 max-w-md truncate font-sans text-xs">
                      {log.details || `ID: ${log.entityId}`}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
