"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { UserPlus, AlertCircle } from "lucide-react";

interface PatientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function PatientFormModal({ isOpen, onClose, onSuccess }: PatientFormModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "MALE",
    bloodGroup: "O+",
    phone: "",
    email: "",
    address: "",
    city: "New Delhi",
    state: "Delhi",
    postalCode: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyRelation: "Spouse",
    allergies: "",
    chronicConditions: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.firstName || !formData.lastName || !formData.dateOfBirth || !formData.phone) {
      setError("Please fill in all required fields (First name, Last name, Date of birth, Phone).");
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to register patient");
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Register New Patient"
      description="Create a verified clinical health record with auto-generated Patient ID."
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              First Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ramesh"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Last Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Verma"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Date of Birth <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              required
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Gender</label>
            <select
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900 bg-white"
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Blood Group</label>
            <select
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900 bg-white"
              value={formData.bloodGroup}
              onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
            >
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Phone Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              required
              placeholder="+91 98100 00000"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Email (Optional)</label>
            <input
              type="email"
              placeholder="patient@gmail.com"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Residential Address</label>
          <input
            type="text"
            placeholder="Flat / House No, Street, Locality"
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>

        <div className="pt-2 border-t border-slate-100">
          <h4 className="font-bold text-slate-800 mb-2">Emergency Contact</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Contact Name</label>
              <input
                type="text"
                placeholder="Relative / Next of kin"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
                value={formData.emergencyContactName}
                onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })}
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Emergency Phone</label>
              <input
                type="tel"
                placeholder="+91 98100 11111"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
                value={formData.emergencyContactPhone}
                onChange={(e) => setFormData({ ...formData, emergencyContactPhone: e.target.value })}
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Relation</label>
              <input
                type="text"
                placeholder="Spouse / Parent / Sibling"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
                value={formData.emergencyRelation}
                onChange={(e) => setFormData({ ...formData, emergencyRelation: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <h4 className="font-bold text-slate-800 mb-2">Clinical Pre-conditions & Allergies</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Known Allergies</label>
              <input
                type="text"
                placeholder="e.g. Penicillin, Sulfa, Peanuts"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
                value={formData.allergies}
                onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Chronic Conditions</label>
              <input
                type="text"
                placeholder="e.g. Diabetes, Hypertension, Asthma"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
                value={formData.chronicConditions}
                onChange={(e) => setFormData({ ...formData, chronicConditions: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" isLoading={isLoading} className="gap-1.5">
            <UserPlus className="h-4 w-4" /> Create Patient Record
          </Button>
        </div>
      </form>
    </Modal>
  );
}
