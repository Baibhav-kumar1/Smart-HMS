"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { TestTube, AlertCircle, Clock, FileText, UserCheck } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface OrderLabTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  tests: any[];
}

export function OrderLabTestModal({ isOpen, onClose, onSuccess, tests }: OrderLabTestModalProps) {
  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);

  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [testId, setTestId] = useState("");
  const [priority, setPriority] = useState("ROUTINE");
  const [clinicalNotes, setClinicalNotes] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      Promise.all([fetch("/api/patients"), fetch("/api/doctors")])
        .then(async ([pRes, dRes]) => {
          const pData = await pRes.json();
          const dData = await dRes.json();
          if (pData.success && pData.patients?.length > 0) {
            setPatients(pData.patients);
            if (!patientId) setPatientId(pData.patients[0].id);
          }
          if (dData.success && dData.doctors?.length > 0) {
            setDoctors(dData.doctors);
            if (!doctorId) setDoctorId(dData.doctors[0].id);
          }
        })
        .catch((err) => console.error("Error loading resources:", err));

      if (tests.length > 0 && !testId) {
        setTestId(tests[0].id);
      }
      setError(null);
    }
  }, [isOpen, tests]);

  const selectedTestObj = tests.find((t) => t.id === testId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientId || !doctorId || !testId) {
      setError("Please select a Patient, Ordering Doctor, and Diagnostic Test.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/laboratory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          doctorId,
          testId,
          priority,
          clinicalNotes: clinicalNotes.trim() || "Routine clinical evaluation",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to order lab investigation");
      }

      setClinicalNotes("");
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred while ordering the test.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Order Diagnostic Investigation"
      description="Requisition a laboratory pathology or biochemistry panel for an inpatient or OPD patient."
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
          <label className="block font-semibold text-slate-700 mb-1">
            Target Patient <span className="text-rose-500">*</span>
          </label>
          <select
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
            required
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.firstName} {p.lastName} ({p.patientNumber}) - {p.gender}, {p.bloodGroup || "Blood Grp N/A"}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Ordering Physician <span className="text-rose-500">*</span>
            </label>
            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
              required
            >
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.user?.name} ({d.specialization})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Clinical Priority <span className="text-rose-500">*</span>
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700 font-semibold"
            >
              <option value="ROUTINE">Routine (Normal TAT)</option>
              <option value="URGENT">Urgent (Priority Process)</option>
              <option value="EMERGENCY">Emergency / Stat (Immediate)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">
            Diagnostic Test Requisition <span className="text-rose-500">*</span>
          </label>
          <select
            value={testId}
            onChange={(e) => setTestId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700 font-medium"
            required
          >
            {tests.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.code}) - {formatCurrency(t.price)} [Sample: {t.sampleType || "Blood"}]
              </option>
            ))}
          </select>
        </div>

        {selectedTestObj && (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 space-y-1 text-[11px]">
            <div className="flex justify-between font-medium text-slate-800">
              <span>Category: {selectedTestObj.category}</span>
              <span>TAT: {selectedTestObj.turnaroundHours} Hours</span>
            </div>
            <div>Reference Range: {selectedTestObj.normalRange}</div>
          </div>
        )}

        <div>
          <label className="block font-semibold text-slate-700 mb-1">Clinical Indications / Notes</label>
          <textarea
            rows={2}
            placeholder="e.g. Suspected acute pyrexia, evaluate leukocytosis and platelet trend."
            value={clinicalNotes}
            onChange={(e) => setClinicalNotes(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
          />
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={isLoading} className="gap-1.5 shadow-sm">
            {isLoading ? "Submitting Order..." : "Dispatch Lab Order"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
