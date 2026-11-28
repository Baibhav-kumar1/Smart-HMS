"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Stethoscope, AlertCircle, Check, Award, Mail, Phone, Building2 } from "lucide-react";

interface AddDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddDoctorModal({ isOpen, onClose, onSuccess }: AddDoctorModalProps) {
  const [departments, setDepartments] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [qualifications, setQualifications] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [experienceYears, setExperienceYears] = useState(8);
  const [consultationFee, setConsultationFee] = useState(700);
  const [roomNumber, setRoomNumber] = useState("");
  const [bio, setBio] = useState("");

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

      // Generate suggested license number
      setLicenseNumber(`MCI-2026-${Math.floor(1000 + Math.random() * 9000)}`);
      setError(null);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !departmentId || !specialization || !licenseNumber) {
      setError("Please fill in all mandatory fields (Name, Email, Department, Specialty, License).");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          departmentId,
          specialization: specialization.trim(),
          qualifications: qualifications.trim() || "MBBS, MD",
          licenseNumber: licenseNumber.trim(),
          experienceYears: Number(experienceYears) || 5,
          consultationFee: Number(consultationFee) || 500,
          roomNumber: roomNumber.trim() || null,
          bio: bio.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to register doctor");
      }

      // Reset and close
      setName("");
      setEmail("");
      setPhone("");
      setSpecialization("");
      setQualifications("");
      setRoomNumber("");
      setBio("");
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred while creating the doctor profile.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register New Doctor / Specialist"
      description="Add a consultant physician or surgeon to the medical directory with OPD schedules."
      maxWidth="2xl"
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
              Doctor Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Dr. Rajesh Kulkarni"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Official Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              placeholder="e.g. dr.rajesh@apex-hospital.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Contact Phone</label>
            <input
              type="tel"
              placeholder="e.g. +91 98201 12345"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Clinical Department <span className="text-rose-500">*</span>
            </label>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
              required
            >
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name} ({dept.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Specialization <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Orthopedic Surgeon / Interventional Cardiologist"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Medical Council License No. <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. MCI-2026-1049"
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-mono"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Academic Qualifications</label>
            <input
              type="text"
              placeholder="e.g. MBBS, MS (Ortho), DNB, FACS"
              value={qualifications}
              onChange={(e) => setQualifications(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Experience (Yrs)</label>
              <input
                type="number"
                min="0"
                max="60"
                value={experienceYears}
                onChange={(e) => setExperienceYears(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">OPD Fee (₹)</label>
              <input
                type="number"
                min="0"
                step="50"
                value={consultationFee}
                onChange={(e) => setConsultationFee(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Consulting Room / Cabin</label>
            <input
              type="text"
              placeholder="e.g. OPD Suite 204, 2nd Floor"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Clinical Bio / Summary</label>
            <input
              type="text"
              placeholder="e.g. Specialist in arthroplasty, joint replacement and trauma surgery."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={isLoading} className="gap-1.5 shadow-sm">
            {isLoading ? "Saving Doctor..." : "Register Doctor"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
