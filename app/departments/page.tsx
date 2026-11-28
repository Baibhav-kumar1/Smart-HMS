"use client";

import React, { useState, useEffect } from "react";
import { Building2, Users, HeartPulse, Stethoscope, ArrowRight, Plus } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { AddDepartmentModal } from "@/components/departments/AddDepartmentModal";
import Link from "next/link";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchDepartments = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/departments");
      const data = await res.json();
      if (data.success) {
        setDepartments(data.departments || []);
      }
    } catch (e) {
      console.error("Failed to load departments:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Clinical Departments & Centers</h2>
          <p className="text-xs text-slate-500 mt-1">
            Institutional division, specialist clinical staffing, facilities, and floor allocations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            className="gap-1.5 shadow-sm"
          >
            <Plus className="h-4 w-4" /> Add Department
          </Button>

          <Link href="/doctors">
            <Button variant="outline" size="sm" className="gap-1.5 shadow-sm">
              <Users className="h-4 w-4" /> View All Specialists
            </Button>
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="py-24 text-center text-xs text-slate-400">Loading department configurations...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <Card key={dept.id} className="p-6 flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-100">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold">
                    {dept.code}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">{dept.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{dept.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Location</span>
                    <span className="font-semibold text-slate-800">{dept.floor || "Main Block"}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Specialists</span>
                    <span className="font-semibold text-slate-800">{dept.doctors?.length || 0} Doctors</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Status: Active Service</span>
                <Link
                  href={`/doctors?departmentId=${dept.id}`}
                  className="text-blue-600 hover:underline font-semibold flex items-center gap-1"
                >
                  View Doctors <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Department Modal */}
      <AddDepartmentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={fetchDepartments}
      />
    </div>
  );
}
