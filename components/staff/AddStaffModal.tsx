"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Users, AlertCircle, Shield, Briefcase, Mail, Phone } from "lucide-react";

interface AddStaffModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddStaffModal({ isOpen, onClose, onSuccess }: AddStaffModalProps) {
  const [departments, setDepartments] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("NURSE");
  const [departmentId, setDepartmentId] = useState("");
  const [designation, setDesignation] = useState("Staff Nurse (Inpatient Care)");
  const [qualification, setQualification] = useState("B.Sc Nursing, RN");
  const [salary, setSalary] = useState(42000);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetch("/api/departments")
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.departments?.length > 0) {
            setDepartments(data.departments);
            if (!departmentId) setDepartmentId(data.departments[0].id);
          }
        })
        .catch((err) => console.error("Error loading departments:", err));

      setError(null);
    }
  }, [isOpen]);

  const handleRoleChange = (newRole: string) => {
    setRole(newRole);
    switch (newRole) {
      case "NURSE":
        setDesignation("Staff Nurse (Inpatient Care)");
        setQualification("B.Sc Nursing, RN");
        setSalary(42000);
        break;
      case "RECEPTIONIST":
        setDesignation("Front Desk & OPD Coordinator");
        setQualification("Bachelor of Administration");
        setSalary(32000);
        break;
      case "PHARMACIST":
        setDesignation("Dispensing Pharmacist");
        setQualification("B.Pharm / M.Pharm, Registered Pharmacist");
        setSalary(48000);
        break;
      case "LAB_TECHNICIAN":
        setDesignation("Clinical Pathology Technician");
        setQualification("B.Sc Medical Laboratory Technology (BMLT)");
        setSalary(38000);
        break;
      case "ACCOUNTANT":
        setDesignation("Cashier & Billing Executive");
        setQualification("B.Com / Accounting Specialist");
        setSalary(40000);
        break;
      case "HOSPITAL_ADMIN":
        setDesignation("Hospital Operations Officer");
        setQualification("MHA (Master of Hospital Administration)");
        setSalary(65000);
        break;
      default:
        setDesignation("Support Staff");
        break;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !role) {
      setError("Please provide Name, Email, and Staff Role.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "CREATE_STAFF",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          role,
          departmentId: departmentId || null,
          designation: designation.trim(),
          qualification: qualification.trim(),
          salary: Number(salary) || 35000,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to register staff member");
      }

      setName("");
      setEmail("");
      setPhone("");
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred while creating the staff record.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register Hospital Staff Member"
      description="Create a user account and workforce profile for nurses, pharmacists, lab techs, or administrative staff."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Sister Ananya Roy or Rahul Joshi"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Hospital Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              placeholder="e.g. ananya.roy@apex-hospital.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
            <input
              type="tel"
              placeholder="e.g. +91 97123 45678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Workforce Role <span className="text-rose-500">*</span>
            </label>
            <select
              value={role}
              onChange={(e) => handleRoleChange(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700 font-semibold"
            >
              <option value="NURSE">Nursing Staff (Registered Nurse)</option>
              <option value="RECEPTIONIST">Receptionist / Front Desk</option>
              <option value="PHARMACIST">Hospital Pharmacist</option>
              <option value="LAB_TECHNICIAN">Diagnostic Lab Technician</option>
              <option value="ACCOUNTANT">Billing / Finance Cashier</option>
              <option value="HOSPITAL_ADMIN">Hospital Administrator</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Department Allocation</label>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
            >
              <option value="">General Hospital Administration</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Designation / Job Title</label>
            <input
              type="text"
              placeholder="e.g. Senior ICU Staff Nurse"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-medium"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Professional Qualification</label>
            <input
              type="text"
              placeholder="e.g. B.Sc Nursing / B.Pharm"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Monthly Salary (₹)</label>
            <input
              type="number"
              min="10000"
              step="1000"
              value={salary}
              onChange={(e) => setSalary(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={isLoading} className="gap-1.5 shadow-sm">
            {isLoading ? "Registering..." : "Register Staff"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
