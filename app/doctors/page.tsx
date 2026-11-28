"use client";

import React, { useState, useEffect } from "react";
import { UserCheck, Stethoscope, Clock, Calendar, Search, Phone, Mail, Award, CheckCircle, UserPlus } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AddDoctorModal } from "@/components/doctors/AddDoctorModal";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [selectedDept, setSelectedDept] = useState("ALL");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [docsRes, deptsRes] = await Promise.all([
        fetch(`/api/doctors${selectedDept !== "ALL" ? `?departmentId=${selectedDept}` : ""}`),
        fetch("/api/departments"),
      ]);
      const docsData = await docsRes.json();
      const deptsData = await deptsRes.json();

      if (docsData.success) setDoctors(docsData.doctors || []);
      if (deptsData.success) setDepartments(deptsData.departments || []);
    } catch (e) {
      console.error("Failed to load doctors:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedDept]);

  const filteredDoctors = doctors.filter((doc) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      doc.user?.name.toLowerCase().includes(q) ||
      doc.specialization.toLowerCase().includes(q) ||
      doc.department?.name.toLowerCase().includes(q) ||
      doc.licenseNumber.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Medical Staff & Doctor Directory</h2>
          <p className="text-xs text-slate-500 mt-1">
            Certified consultants, surgeons, resident physicians, working schedules, and OPD consultation rates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            className="gap-1.5 shadow-sm"
          >
            <UserPlus className="h-4 w-4" /> Add Doctor
          </Button>

          <Link href="/appointments">
            <Button variant="outline" size="sm" className="gap-1.5 shadow-sm">
              <Calendar className="h-4 w-4" /> Book Consultation
            </Button>
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by doctor name, specialty, or license number..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-800"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="w-full sm:w-64">
            <select
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
            >
              <option value="ALL">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.code})
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Doctor Cards Grid */}
      {isLoading ? (
        <div className="py-24 text-center text-xs text-slate-400">Loading doctor profiles and schedules...</div>
      ) : filteredDoctors.length === 0 ? (
        <div className="py-24 text-center text-xs text-slate-400">No matching doctors found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <Card key={doc.id} className="p-6 flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                    {doc.user?.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={doc.user.avatarUrl}
                        alt={doc.user.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center font-bold text-slate-700">
                        {doc.user?.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-bold text-slate-900 truncate">{doc.user?.name}</h3>
                      <CheckCircle className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                    </div>
                    <p className="text-xs font-semibold text-teal-700 truncate">{doc.specialization}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">{doc.department?.name}</p>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Award className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{doc.qualifications}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>{doc.experienceYears} Years Clinical Experience</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="text-slate-400">Reg:</span>
                    <span>{doc.licenseNumber}</span>
                  </div>
                </div>

                {doc.bio && (
                  <p className="text-xs text-slate-500 line-clamp-2 italic bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    &quot;{doc.bio}&quot;
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">OPD Fee</span>
                  <span className="text-sm font-bold text-slate-900 font-mono">
                    {formatCurrency(doc.consultationFee)}
                  </span>
                </div>

                <Link href={`/appointments?doctorId=${doc.id}`}>
                  <Button variant="primary" size="sm" className="text-xs h-8">
                    Book Slot
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Doctor Modal */}
      <AddDoctorModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={fetchData}
      />
    </div>
  );
}
