"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { ShieldAlert, AlertCircle, HeartPulse, User } from "lucide-react";

interface EmergencyTriageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  availableBeds: any[];
  onDutyDoctors: any[];
}

export function EmergencyTriageModal({
  isOpen,
  onClose,
  onSuccess,
  availableBeds,
  onDutyDoctors,
}: EmergencyTriageModalProps) {
  const [triageLevel, setTriageLevel] = useState<"RED" | "YELLOW" | "GREEN">("RED");
  const [isNewPatient, setIsNewPatient] = useState(true);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("MALE");
  const [phone, setPhone] = useState("+91 98000 00000");

  const [chiefComplaint, setChiefComplaint] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [bedId, setBedId] = useState("");
  const [clinicianName, setClinicianName] = useState("Dr. Vikas Deshmukh (Trauma In-charge)");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (onDutyDoctors.length > 0 && !doctorId) {
      setDoctorId(onDutyDoctors[0].id);
    }
    if (availableBeds.length > 0 && !bedId) {
      setBedId(availableBeds[0].id);
    }
  }, [onDutyDoctors, availableBeds]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!chiefComplaint || !doctorId) {
      setError("Please specify Chief Complaint and Attending Doctor.");
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/emergency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isNewPatient,
          firstName: firstName || "Emergency",
          lastName: lastName || "Patient",
          gender,
          phone,
          triageLevel,
          chiefComplaint,
          admittingDiagnosis: `Trauma Triage Priority [${triageLevel}]: ${chiefComplaint}`,
          doctorId,
          bedId: bedId || undefined,
          triageClinicianName: clinicianName,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to admit emergency patient");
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
      title="🚨 Rapid Emergency Triage Intake"
      description="Zero-friction emergency intake. Bed allocation and on-call trauma physician dispatch."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Triage Priority Selector */}
        <div>
          <label className="font-semibold text-slate-700 block mb-1.5">
            Triage Severity Classification (Evaluated by Clinician)
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setTriageLevel("RED")}
              className={`p-3 rounded-xl border text-center transition-all ${
                triageLevel === "RED"
                  ? "bg-rose-600 text-white border-rose-700 font-bold shadow-sm"
                  : "bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100"
              }`}
            >
              <span className="block text-sm">🔴 RED</span>
              <span className="text-[10px] block mt-0.5">Immediate / Resus</span>
            </button>

            <button
              type="button"
              onClick={() => setTriageLevel("YELLOW")}
              className={`p-3 rounded-xl border text-center transition-all ${
                triageLevel === "YELLOW"
                  ? "bg-amber-600 text-white border-amber-700 font-bold shadow-sm"
                  : "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100"
              }`}
            >
              <span className="block text-sm">🟡 YELLOW</span>
              <span className="text-[10px] block mt-0.5">Urgent (Within 15m)</span>
            </button>

            <button
              type="button"
              onClick={() => setTriageLevel("GREEN")}
              className={`p-3 rounded-xl border text-center transition-all ${
                triageLevel === "GREEN"
                  ? "bg-emerald-600 text-white border-emerald-700 font-bold shadow-sm"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
              }`}
            >
              <span className="block text-sm">🟢 GREEN</span>
              <span className="text-[10px] block mt-0.5">Delayed / Stable</span>
            </button>
          </div>
        </div>

        {/* Patient Name / Intake */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Patient First Name</label>
            <input
              type="text"
              placeholder="e.g. Ramesh or 'Unknown'"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Patient Last Name</label>
            <input
              type="text"
              placeholder="e.g. Kumar"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        {/* Chief Complaint */}
        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Trauma / Clinical Presenting Complaint <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={2}
            required
            placeholder="e.g. Severe crush injury right forearm, profuse bleeding, BP 90/60..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 resize-none font-medium"
            value={chiefComplaint}
            onChange={(e) => setChiefComplaint(e.target.value)}
          />
        </div>

        {/* Bed & Doctor Assignment */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              On-Call Trauma Doctor <span className="text-rose-500">*</span>
            </label>
            <select
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
            >
              {onDutyDoctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  Dr. {doc.user?.name} ({doc.specialization})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Emergency Bed Allocation</label>
            <select
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800"
              value={bedId}
              onChange={(e) => setBedId(e.target.value)}
            >
              {availableBeds.length === 0 ? (
                <option value="">No emergency bed (Holding in corridor)</option>
              ) : (
                availableBeds.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.bedNumber} ({b.room?.roomNumber})
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Triage Clinician Evaluator</label>
          <input
            type="text"
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 bg-slate-50"
            value={clinicianName}
            onChange={(e) => setClinicianName(e.target.value)}
          />
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="danger" size="sm" isLoading={isLoading} className="gap-1.5 font-bold">
            <ShieldAlert className="h-4 w-4" /> Execute Emergency Intake
          </Button>
        </div>
      </form>
    </Modal>
  );
}
