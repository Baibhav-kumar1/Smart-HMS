"use client";

import React, { useState, useEffect } from "react";
import { FlaskConical, Filter, Clock, CheckCircle2, ShieldAlert, ArrowRight, Printer, Plus, TestTube2 } from "lucide-react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EnterTestResultsModal } from "@/components/laboratory/EnterTestResultsModal";
import { OrderLabTestModal } from "@/components/laboratory/OrderLabTestModal";
import { AddLabTestModal } from "@/components/laboratory/AddLabTestModal";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import Link from "next/link";

export default function LaboratoryPage() {
  const [tests, setTests] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ totalRequests: 0, requested: 0, sampleCollected: 0, processing: 0, completed: 0 });
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [activeTab, setActiveTab] = useState<"requests" | "catalog">("requests");
  const [isLoading, setIsLoading] = useState(true);

  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isAddTestModalOpen, setIsAddTestModalOpen] = useState(false);

  const fetchLabData = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (statusFilter !== "ALL") params.set("status", statusFilter);

      const res = await fetch(`/api/laboratory?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setTests(data.tests || []);
        setRequests(data.requests || []);
        setStats(data.stats || {});
      }
    } catch (e) {
      console.error("Failed to load lab data:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLabData();
  }, [statusFilter]);

  const handleUpdateStatus = async (labRequestId: string, newStatus: string) => {
    try {
      const res = await fetch("/api/laboratory", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ labRequestId, newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        fetchLabData();
      }
    } catch (e) {
      console.error("Failed to update status:", e);
    }
  };

  const openResultModal = (req: any) => {
    setSelectedRequest(req);
    setIsResultModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Diagnostic Laboratory & Pathology</h2>
          <p className="text-xs text-slate-500 mt-1">
            Clinical biochemistry, hematology, specimen collection barcodes, normal/abnormal ranges, and pathologist approval.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab(activeTab === "requests" ? "catalog" : "requests")}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
          >
            {activeTab === "requests" ? "View Test Catalog" : "View Active Queue"}
          </button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAddTestModalOpen(true)}
            className="gap-1.5 shadow-sm"
          >
            <Plus className="h-4 w-4" /> Add Test Type
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsOrderModalOpen(true)}
            className="gap-1.5 shadow-sm"
          >
            <TestTube2 className="h-4 w-4" /> Order Lab Test
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Total Investigations"
          value={stats.totalRequests}
          subtitle="Orders logged"
          icon={FlaskConical}
          iconColor="blue"
        />
        <StatCard
          title="Sample Collection"
          value={stats.requested}
          subtitle="Awaiting phlebotomy"
          icon={Clock}
          iconColor="amber"
        />
        <StatCard
          title="In Machine Processing"
          value={stats.processing + stats.sampleCollected}
          subtitle="Active analyzer runs"
          icon={FlaskConical}
          iconColor="teal"
        />
        <StatCard
          title="Approved Reports"
          value={stats.completed}
          subtitle="Pathologist signed"
          icon={CheckCircle2}
          iconColor="emerald"
        />
      </div>

      {activeTab === "requests" ? (
        <div className="space-y-4">
          {/* Status Filter Bar */}
          <Card className="p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
                <Filter className="h-3.5 w-3.5" /> Investigation Status:
              </span>
              {[
                { key: "ALL", label: "All Requests" },
                { key: "REQUESTED", label: "Sample Needed" },
                { key: "SAMPLE_COLLECTED", label: "Collected" },
                { key: "PROCESSING", label: "Processing" },
                { key: "APPROVED", label: "Approved & Signed" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setStatusFilter(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    statusFilter === tab.key
                      ? "bg-navy-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Card>

          {/* Requests Board Table */}
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 font-semibold uppercase tracking-wider">
                    <th className="py-3 px-4">Test Name & Code</th>
                    <th className="py-3 px-4">Patient Profile</th>
                    <th className="py-3 px-4">Ordering Physician</th>
                    <th className="py-3 px-4">Priority</th>
                    <th className="py-3 px-4">Requested At</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {isLoading ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-400">
                        Loading laboratory requests queue...
                      </td>
                    </tr>
                  ) : requests.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-400">
                        No laboratory test orders match current filter.
                      </td>
                    </tr>
                  ) : (
                    requests.map((req) => (
                      <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4">
                          <p className="font-bold text-slate-900">{req.test?.name}</p>
                          <p className="text-[11px] text-slate-400 font-mono">
                            {req.test?.category} • {req.test?.code}
                          </p>
                        </td>

                        <td className="py-3 px-4">
                          <Link
                            href={`/patients/${req.patient?.id}`}
                            className="font-bold text-slate-900 hover:text-blue-600 block"
                          >
                            {req.patient?.firstName} {req.patient?.lastName}
                          </Link>
                          <span className="text-[11px] text-slate-500 font-mono">
                            {req.patient?.patientNumber}
                          </span>
                        </td>

                        <td className="py-3 px-4 text-slate-700 font-medium">
                          Dr. {req.doctor?.user?.name}
                        </td>

                        <td className="py-3 px-4">
                          {req.priority === "EMERGENCY" ? (
                            <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold border border-rose-200 text-[10px] animate-pulse">
                              🚨 EMERGENCY
                            </span>
                          ) : (
                            <span className="text-slate-500 text-[11px] capitalize">{req.priority}</span>
                          )}
                        </td>

                        <td className="py-3 px-4 text-slate-600 font-mono">
                          {formatDateTime(req.requestedAt)}
                        </td>

                        <td className="py-3 px-4">
                          <Badge status={req.status} />
                        </td>

                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {req.status === "REQUESTED" && (
                              <Button
                                variant="secondary"
                                size="sm"
                                className="h-7 text-xs bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
                                onClick={() => handleUpdateStatus(req.id, "SAMPLE_COLLECTED")}
                              >
                                Barcode Sample
                              </Button>
                            )}

                            {req.status === "SAMPLE_COLLECTED" && (
                              <Button
                                variant="secondary"
                                size="sm"
                                className="h-7 text-xs bg-cyan-50 text-cyan-700 border border-cyan-200 hover:bg-cyan-100"
                                onClick={() => handleUpdateStatus(req.id, "PROCESSING")}
                              >
                                Load Analyzer
                              </Button>
                            )}

                            {(req.status === "PROCESSING" || req.status === "SAMPLE_COLLECTED") && (
                              <Button
                                variant="primary"
                                size="sm"
                                className="h-7 text-xs"
                                onClick={() => openResultModal(req)}
                              >
                                Enter Results
                              </Button>
                            )}

                            {req.status === "APPROVED" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs gap-1 border-slate-200"
                                onClick={() => openResultModal(req)}
                              >
                                View Report
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      ) : (
        /* Test Catalog Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map((test) => (
            <Card key={test.id} className="p-5 flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold border border-blue-100">
                    {test.code}
                  </span>
                  <span className="text-xs font-bold text-slate-900 font-mono">
                    {formatCurrency(test.price)}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900">{test.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 font-medium">{test.category}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Normal Reference Range</span>
                  <p className="font-mono text-[11px] text-slate-800 leading-relaxed">{test.normalRange}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 mt-3 flex items-center justify-between text-[11px] text-slate-500">
                <span>TAT: {test.turnaroundHours} Hours</span>
                <span className="text-emerald-700 font-semibold">Standard Automated Assay</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {selectedRequest && (
        <EnterTestResultsModal
          isOpen={isResultModalOpen}
          onClose={() => {
            setIsResultModalOpen(false);
            setSelectedRequest(null);
          }}
          onSuccess={fetchLabData}
          labRequest={selectedRequest}
        />
      )}

      {/* Order Lab Test Modal */}
      <OrderLabTestModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        onSuccess={fetchLabData}
        tests={tests}
      />

      {/* Add Lab Test Type to Catalog Modal */}
      <AddLabTestModal
        isOpen={isAddTestModalOpen}
        onClose={() => setIsAddTestModalOpen(false)}
        onSuccess={fetchLabData}
      />
    </div>
  );
}
