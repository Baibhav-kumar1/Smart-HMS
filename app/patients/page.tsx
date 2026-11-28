"use client";

import React, { useState, useEffect } from "react";
import { Users, UserPlus, Search, Filter, Phone, Calendar, ArrowRight, ShieldAlert, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/StatCard";
import { PatientFormModal } from "@/components/patients/PatientFormModal";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default function PatientsPage() {
  const [patients, setPatients] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [genderFilter, setGenderFilter] = useState("ALL");
  const [bloodFilter, setBloodFilter] = useState("ALL");
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const fetchPatients = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (statusFilter !== "ALL") params.set("status", statusFilter);
      if (genderFilter !== "ALL") params.set("gender", genderFilter);
      if (bloodFilter !== "ALL") params.set("bloodGroup", bloodFilter);

      const res = await fetch(`/api/patients?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setPatients(data.patients || []);
      }
    } catch (e) {
      console.error("Failed to load patients:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPatients();
    }, 250);
    return () => clearTimeout(timer);
  }, [search, statusFilter, genderFilter, bloodFilter]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Patient Registry & Demographics</h2>
          <p className="text-xs text-slate-500 mt-1">
            Centralized Electronic Health Records (EHR) directory, admissions tracking, and clinical history.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsRegisterOpen(true)}
          className="gap-1.5 shadow-sm"
        >
          <UserPlus className="h-4 w-4" /> Register New Patient
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by patient name, ID (e.g. PAT-2026-0001), or phone..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-800"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <select
              className="text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">Active OPD</option>
              <option value="ADMITTED">Admitted Inpatient</option>
              <option value="DISCHARGED">Discharged</option>
            </select>

            <select
              className="text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
            >
              <option value="ALL">All Genders</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>

            <select
              className="text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
              value={bloodFilter}
              onChange={(e) => setBloodFilter(e.target.value)}
            >
              <option value="ALL">All Blood Groups</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Patient Data Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 font-semibold uppercase tracking-wider">
                <th className="py-3 px-4">Patient Profile</th>
                <th className="py-3 px-4">Patient ID</th>
                <th className="py-3 px-4">Gender & Age</th>
                <th className="py-3 px-4">Blood Group</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Allergies & Alert</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    Loading verified patient directory...
                  </td>
                </tr>
              ) : patients.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No matching patient records found.
                  </td>
                </tr>
              ) : (
                patients.map((p) => {
                  const birthYear = new Date(p.dateOfBirth).getFullYear();
                  const age = isNaN(birthYear) ? "—" : new Date().getFullYear() - birthYear;

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center shrink-0 border border-slate-200">
                            {p.firstName.charAt(0)}
                            {p.lastName.charAt(0)}
                          </div>
                          <div>
                            <Link
                              href={`/patients/${p.id}`}
                              className="font-bold text-slate-900 hover:text-blue-600 transition-colors"
                            >
                              {p.firstName} {p.lastName}
                            </Link>
                            {p.city && <p className="text-[11px] text-slate-400">{p.city}</p>}
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4 font-mono font-medium text-slate-700">
                        {p.patientNumber}
                      </td>

                      <td className="py-3 px-4 text-slate-600">
                        {p.gender} • {age} yrs
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-100 text-[11px]">
                          {p.bloodGroup || "Unknown"}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-slate-600">
                        <div className="flex items-center gap-1 font-mono text-[11px]">
                          <Phone className="h-3 w-3 text-slate-400" />
                          {p.phone}
                        </div>
                      </td>

                      <td className="py-3 px-4 max-w-xs truncate text-slate-600">
                        {p.allergies ? (
                          <span className="text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 text-[11px]">
                            ⚠️ {p.allergies}
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        <Badge status={p.status} />
                      </td>

                      <td className="py-3 px-4 text-right">
                        <Link href={`/patients/${p.id}`}>
                          <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                            Timeline <ArrowRight className="h-3 w-3" />
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Patient Registration Modal */}
      <PatientFormModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSuccess={fetchPatients}
      />
    </div>
  );
}
