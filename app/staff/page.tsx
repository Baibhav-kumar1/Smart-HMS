"use client";

import React, { useState, useEffect } from "react";
import { Briefcase, Users, Clock, Calendar, CheckCircle2, UserCheck, Search, Filter, UserPlus } from "lucide-react";
import { Card, CardHeader, CardContent, StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AddStaffModal } from "@/components/staff/AddStaffModal";
import { formatDate } from "@/lib/utils";

export default function StaffPage() {
  const [staffList, setStaffList] = useState<any[]>([]);
  const [nurses, setNurses] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [attendances, setAttendances] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ totalStaff: 0, doctorsCount: 0, nursesCount: 0, supportStaffCount: 0 });
  const [activeTab, setActiveTab] = useState<"directory" | "shifts" | "attendance">("directory");
  const [isLoading, setIsLoading] = useState(true);
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);

  const fetchStaff = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/staff");
      const data = await res.json();
      if (data.success) {
        setStaffList(data.staffList || []);
        setNurses(data.nurses || []);
        setDoctors(data.doctors || []);
        setAttendances(data.attendances || []);
        setStats(data.stats || {});
      }
    } catch (e) {
      console.error("Failed to load staff:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Staff, Shifts & Human Resources</h2>
          <p className="text-xs text-slate-500 mt-1">
            Clinical personnel rosters, nursing shift allocations, daily attendance tracking, and duty logs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddStaffOpen(true)}
            className="gap-1.5 shadow-sm"
          >
            <UserPlus className="h-4 w-4" /> Add Staff Member
          </Button>

          <div className="flex items-center gap-1 border-l border-slate-200 pl-2">
            {[
              { key: "directory", label: "Staff Roster" },
              { key: "shifts", label: "Shift Scheduling" },
              { key: "attendance", label: "Daily Attendance" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === tab.key
                    ? "bg-navy-900 text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          title="Total Personnel"
          value={stats.totalStaff}
          subtitle="Hospital workforce"
          icon={Users}
          iconColor="blue"
        />
        <StatCard
          title="Active Doctors"
          value={stats.doctorsCount}
          subtitle="Specialists & Consultants"
          icon={UserCheck}
          iconColor="emerald"
        />
        <StatCard
          title="Nursing Staff"
          value={stats.nursesCount}
          subtitle="Inpatient & Critical care"
          icon={Clock}
          iconColor="teal"
        />
        <StatCard
          title="Support & Operations"
          value={stats.supportStaffCount}
          subtitle="Pharmacy, Lab, Front desk"
          icon={Briefcase}
          iconColor="purple"
        />
      </div>

      {/* Tab 1: Staff Directory */}
      {activeTab === "directory" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-500 font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">Employee Name</th>
                  <th className="py-3 px-4">Role / Staff ID</th>
                  <th className="py-3 px-4">Department / Designation</th>
                  <th className="py-3 px-4">Contact Details</th>
                  <th className="py-3 px-4">Employment Status</th>
                  <th className="py-3 px-4 text-right">Joining Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      Loading staff directory...
                    </td>
                  </tr>
                ) : (
                  <>
                    {/* Doctors */}
                    {doctors.map((d) => (
                      <tr key={d.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4">
                          <p className="font-bold text-slate-900">Dr. {d.user?.name}</p>
                          <p className="text-[11px] text-slate-500">{d.specialization}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 font-semibold">
                            {d.licenseNumber}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-700 font-medium">
                          {d.department?.name} • Specialist Consultant
                        </td>
                        <td className="py-3 px-4 text-slate-600 font-mono text-[11px]">
                          {d.user?.email} • {d.user?.phone}
                        </td>
                        <td className="py-3 px-4">
                          <Badge status="ACTIVE" />
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-slate-500">
                          {formatDate(d.createdAt)}
                        </td>
                      </tr>
                    ))}

                    {/* Nurses */}
                    {nurses.map((n) => (
                      <tr key={n.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4">
                          <p className="font-bold text-slate-900">{n.user?.name}</p>
                          <p className="text-[11px] text-teal-700 font-semibold">Inpatient Critical Nurse</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-mono text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-100 font-semibold">
                            {n.licenseNumber}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-700 font-medium">
                          {n.department?.name} • {n.shiftSchedule} Shift
                        </td>
                        <td className="py-3 px-4 text-slate-600 font-mono text-[11px]">
                          {n.user?.email} • {n.user?.phone}
                        </td>
                        <td className="py-3 px-4">
                          <Badge status="ACTIVE" />
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-slate-500">
                          {formatDate(n.createdAt)}
                        </td>
                      </tr>
                    ))}

                    {/* Administrative & Technical Staff */}
                    {staffList.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4">
                          <p className="font-bold text-slate-900">{s.user?.name}</p>
                          <p className="text-[11px] text-slate-500">{s.designation}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-mono text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-100 font-semibold">
                            {s.staffNumber}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-700 font-medium">
                          {s.department?.name || "Hospital Operations"}
                        </td>
                        <td className="py-3 px-4 text-slate-600 font-mono text-[11px]">
                          {s.user?.email} • {s.user?.phone}
                        </td>
                        <td className="py-3 px-4">
                          <Badge status="ACTIVE" />
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-slate-500">
                          {formatDate(s.joiningDate)}
                        </td>
                      </tr>
                    ))}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Tab 2: Shift Schedules */}
      {activeTab === "shifts" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-5 space-y-3 border-t-4 border-t-blue-500">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Morning Shift</h3>
              <Badge variant="info">07:00 AM – 03:00 PM</Badge>
            </div>
            <p className="text-xs text-slate-500">Primary OPD clinics, scheduled elective surgeries, diagnostic collection.</p>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1.5 font-medium text-slate-700">
              <p>• Dr. Rajesh Koothrappali (Cardiology OPD)</p>
              <p>• Nurse Sarah Jenkins (ICU Station 1)</p>
              <p>• Amit Verma (Intake Desk 1)</p>
              <p>• Vikram Patel (OPD Pharmacy)</p>
            </div>
          </Card>

          <Card className="p-5 space-y-3 border-t-4 border-t-amber-500">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Evening Shift</h3>
              <Badge variant="warning">03:00 PM – 11:00 PM</Badge>
            </div>
            <p className="text-xs text-slate-500">Post-operative monitoring, evening OPD reviews, trauma triage handover.</p>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1.5 font-medium text-slate-700">
              <p>• Dr. Aarti Mehta (Neurology On-call)</p>
              <p>• Dr. Sneha Roy (Pediatrics Clinic)</p>
              <p>• ICU Nursing Team B</p>
              <p>• Cashier Counter 2</p>
            </div>
          </Card>

          <Card className="p-5 space-y-3 border-t-4 border-t-purple-500">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Night / Emergency Shift</h3>
              <Badge variant="danger">11:00 PM – 07:00 AM</Badge>
            </div>
            <p className="text-xs text-slate-500">Level-1 Trauma resuscitation, overnight ICU telemetry, emergency phlebotomy.</p>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1.5 font-medium text-slate-700">
              <p>• Dr. Vikas Deshmukh (Trauma Director)</p>
              <p>• Emergency Resuscitation Nurses</p>
              <p>• Night Pharmacy Dispenser</p>
              <p>• Blood Bank On-duty Tech</p>
            </div>
          </Card>
        </div>
      )}

      {/* Tab 3: Attendance */}
      {activeTab === "attendance" && (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Daily Attendance Biometric Log</h3>
            <span className="text-xs text-slate-500">Automated check-in ledger</span>
          </div>

          <div className="divide-y divide-slate-100">
            {[
              { name: "Dr. Rajesh Koothrappali", role: "Doctor", in: "08:52 AM", out: "05:10 PM", status: "PRESENT" },
              { name: "Nurse Sarah Jenkins", role: "Nurse", in: "06:55 AM", out: "03:15 PM", status: "PRESENT" },
              { name: "Amit Verma", role: "Receptionist", in: "08:45 AM", out: "05:30 PM", status: "PRESENT" },
              { name: "Vikram Patel", role: "Pharmacist", in: "09:05 AM", out: "06:00 PM", status: "PRESENT" },
              { name: "Dr. Ananya Sen", role: "Lab Technician", in: "08:30 AM", out: "04:45 PM", status: "PRESENT" },
              { name: "Neha Gupta", role: "Accountant", in: "09:00 AM", out: "05:30 PM", status: "PRESENT" },
            ].map((att, i) => (
              <div key={i} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-slate-900">{att.name}</p>
                  <p className="text-slate-500">{att.role}</p>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-mono text-slate-600">
                    In: {att.in} • Out: {att.out}
                  </span>
                  <Badge status={att.status} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Add Staff Modal */}
      <AddStaffModal
        isOpen={isAddStaffOpen}
        onClose={() => setIsAddStaffOpen(false)}
        onSuccess={fetchStaff}
      />
    </div>
  );
}
