"use client";

import React, { useState, useEffect } from "react";
import { Calendar, Plus, Search, Filter, Clock, CheckCircle2, Stethoscope, XCircle, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BookAppointmentModal } from "@/components/appointments/BookAppointmentModal";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchAppointments = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (statusFilter !== "ALL") params.set("status", statusFilter);

      const res = await fetch(`/api/appointments?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setAppointments(data.appointments || []);
      }
    } catch (e) {
      console.error("Failed to load appointments:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [statusFilter]);

  const handleStatusChange = async (appointmentId: string, newStatus: string) => {
    try {
      setUpdatingId(appointmentId);
      const res = await fetch("/api/appointments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appointmentId, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        fetchAppointments();
      }
    } catch (e) {
      console.error("Status update error:", e);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Appointment Roster & Booking</h2>
          <p className="text-xs text-slate-500 mt-1">
            Real-time consultation schedule, patient intake check-in, token tracking, and doctor queues.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsBookModalOpen(true)}
          className="gap-1.5 shadow-sm"
        >
          <Plus className="h-4 w-4" /> Book Appointment
        </Button>
      </div>

      {/* Filter Bar */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-2 flex items-center gap-1">
            <Filter className="h-3.5 w-3.5" /> Status:
          </span>
          {[
            { key: "ALL", label: "All Bookings" },
            { key: "CONFIRMED", label: "Confirmed" },
            { key: "CHECKED_IN", label: "Checked In (Waiting)" },
            { key: "IN_CONSULTATION", label: "In Consultation" },
            { key: "COMPLETED", label: "Completed" },
            { key: "CANCELLED", label: "Cancelled" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === tab.key
                  ? "bg-navy-900 text-white shadow-xs"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Appointments Data Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 font-semibold uppercase tracking-wider">
                <th className="py-3 px-4">Token & Time</th>
                <th className="py-3 px-4">Patient Profile</th>
                <th className="py-3 px-4">Doctor & Department</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Chief Complaint</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Workflow Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Loading appointments list...
                  </td>
                </tr>
              ) : appointments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No appointments found matching filter.
                  </td>
                </tr>
              ) : (
                appointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-navy-950 bg-blue-50 px-2 py-1 rounded border border-blue-100 text-xs">
                          #{apt.tokenNumber || "—"}
                        </span>
                        <span className="font-medium text-slate-600 flex items-center gap-1">
                          <Clock className="h-3 w-3 text-slate-400" /> {apt.timeSlot}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <Link
                        href={`/patients/${apt.patient?.id}`}
                        className="font-bold text-slate-900 hover:text-blue-600 block"
                      >
                        {apt.patient?.firstName} {apt.patient?.lastName}
                      </Link>
                      <span className="text-[11px] text-slate-500 font-mono">
                        {apt.patient?.patientNumber} • {apt.patient?.phone}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-900">Dr. {apt.doctor?.user?.name}</p>
                      <p className="text-[11px] text-teal-700 font-semibold">{apt.department?.name}</p>
                    </td>

                    <td className="py-3 px-4 text-slate-600 font-mono">
                      {formatDate(apt.appointmentDate)}
                    </td>

                    <td className="py-3 px-4 max-w-xs truncate text-slate-600">
                      {apt.reason || "General Consultation"}
                    </td>

                    <td className="py-3 px-4">
                      <Badge status={apt.status} />
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {apt.status === "CONFIRMED" && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="h-7 text-xs gap-1 text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200"
                            isLoading={updatingId === apt.id}
                            onClick={() => handleStatusChange(apt.id, "CHECKED_IN")}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Check In
                          </Button>
                        )}

                        {apt.status === "CHECKED_IN" && (
                          <Link href={`/emr?patientId=${apt.patient?.id}&appointmentId=${apt.id}`}>
                            <Button variant="primary" size="sm" className="h-7 text-xs gap-1">
                              <Stethoscope className="h-3.5 w-3.5" /> Consult EMR
                            </Button>
                          </Link>
                        )}

                        {apt.status !== "COMPLETED" && apt.status !== "CANCELLED" && (
                          <button
                            title="Cancel Appointment"
                            onClick={() => handleStatusChange(apt.id, "CANCELLED")}
                            className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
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

      <BookAppointmentModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        onSuccess={fetchAppointments}
      />
    </div>
  );
}
