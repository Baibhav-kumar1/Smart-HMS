"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { BedDouble, AlertCircle, ShieldAlert } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface BedAdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  preSelectedBedId?: string;
}

export function BedAdmissionModal({
  isOpen,
  onClose,
  onSuccess,
  preSelectedBedId,
}: BedAdmissionModalProps) {
  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [availableBeds, setAvailableBeds] = useState<any[]>([]);

  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [bedId, setBedId] = useState(preSelectedBedId || "");
  const [admittingDiagnosis, setAdmittingDiagnosis] = useState("");
  const [isEmergency, setIsEmergency] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadResources() {
      try {
        const [ptsRes, docsRes, bedsRes] = await Promise.all([
          fetch("/api/patients?status=ACTIVE"),
          fetch("/api/doctors"),
          fetch("/api/beds?status=AVAILABLE"),
        ]);
        const ptsData = await ptsRes.json();
        const docsData = await docsRes.json();
        const bedsData = await bedsRes.json();

        if (ptsData.success) {
          setPatients(ptsData.patients || []);
          if (ptsData.patients?.length > 0 && !patientId) {
            setPatientId(ptsData.patients[0].id);
          }
        }
        if (docsData.success) {
          setDoctors(docsData.doctors || []);
          if (docsData.doctors?.length > 0 && !doctorId) {
            setDoctorId(docsData.doctors[0].id);
          }
        }
        if (bedsData.success) {
          setAvailableBeds(bedsData.beds || []);
          if (bedsData.beds?.length > 0 && !bedId) {
            setBedId(bedsData.beds[0].id);
          }
        }
      } catch (e) {
        console.error("Failed to load admission resources:", e);
      }
    }
    if (isOpen) loadResources();
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!patientId || !doctorId || !bedId || !admittingDiagnosis) {
      setError("Please fill in Patient, Doctor, Bed, and Admitting Diagnosis.");
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/beds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          doctorId,
          bedId,
          admittingDiagnosis,
          emergencyAdmission: isEmergency,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to admit patient");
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
      title="Inpatient Bed Admission"
      description="Allocate an available ward bed and initiate inpatient clinical monitoring."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Select Patient <span className="text-rose-500">*</span>
          </label>
          <select
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            required
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.firstName} {p.lastName} ({p.patientNumber}) • Blood: {p.bloodGroup || "—"}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Attending Physician <span className="text-rose-500">*</span>
          </label>
          <select
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            required
          >
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                Dr. {d.user?.name} ({d.specialization})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Select Available Bed <span className="text-rose-500">*</span>
          </label>
          {availableBeds.length === 0 ? (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs">
              No beds currently available. Please check discharges or maintenance.
            </div>
          ) : (
            <select
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800"
              value={bedId}
              onChange={(e) => setBedId(e.target.value)}
              required
            >
              {availableBeds.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.bedNumber} — {b.ward?.name} ({b.room?.type}) • {formatCurrency(b.dailyCharge)}/day
                </option>
              ))}
            </select>
          )}
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Admitting Diagnosis & Clinical Reason <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={2}
            required
            placeholder="e.g. Acute Coronary Syndrome requiring continuous telemetry monitoring..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800 resize-none"
            value={admittingDiagnosis}
            onChange={(e) => setAdmittingDiagnosis(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200">
          <input
            type="checkbox"
            id="emergencyAdmission"
            checked={isEmergency}
            onChange={(e) => setIsEmergency(e.target.checked)}
            className="h-4 w-4 text-rose-600 rounded border-slate-300"
          />
          <label htmlFor="emergencyAdmission" className="font-semibold text-slate-800 cursor-pointer">
            Mark as Emergency / Critical Care Admission
          </label>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" isLoading={isLoading} className="gap-1.5">
            <BedDouble className="h-4 w-4" /> Confirm Admission
          </Button>
        </div>
      </form>
    </Modal>
  );
}
