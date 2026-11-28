"use client";

import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Stethoscope,
  HeartPulse,
  Pill,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle,
  FlaskConical,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface ConsultationFormProps {
  initialPatientId?: string;
  initialAppointmentId?: string;
}

export function ConsultationForm({
  initialPatientId,
  initialAppointmentId,
}: ConsultationFormProps) {
  const router = useRouter();
  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [medicines, setMedicines] = useState<any[]>([]);

  const [patientId, setPatientId] = useState(initialPatientId || "");
  const [doctorId, setDoctorId] = useState("");
  const [appointmentId, setAppointmentId] = useState(initialAppointmentId || "");

  // Vitals
  const [vitals, setVitals] = useState({
    bp: "120/80 mmHg",
    pulse: "72",
    temp: "98.6",
    spo2: "99",
    respiratoryRate: "16",
    weight: "70",
    height: "172",
    bmi: "23.6",
  });

  // Clinical Consultation Details
  const [chiefComplaint, setChiefComplaint] = useState("");
  const [doctorNotes, setDoctorNotes] = useState("");
  const [treatmentPlan, setTreatmentPlan] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");

  // Diagnoses List
  const [diagnoses, setDiagnoses] = useState<any[]>([
    { condition: "", icdCode: "", type: "PRIMARY", severity: "MODERATE", notes: "" },
  ]);

  // Prescriptions List
  const [prescriptionItems, setPrescriptionItems] = useState<any[]>([
    {
      medicineId: "",
      medicineName: "",
      dosage: "1 Tablet",
      frequency: "Twice daily (BD)",
      durationDays: 5,
      instructions: "Take post meals with water",
      quantity: 10,
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [ptsRes, docsRes, medsRes] = await Promise.all([
          fetch("/api/patients"),
          fetch("/api/doctors"),
          fetch("/api/pharmacy"),
        ]);
        const ptsData = await ptsRes.json();
        const docsData = await docsRes.json();
        const medsData = await medsRes.json();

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
        if (medsData.success) {
          setMedicines(medsData.medicines || []);
        }
      } catch (e) {
        console.error("Failed to load clinical resources:", e);
      }
    }
    loadData();
  }, []);

  const addDiagnosisRow = () => {
    setDiagnoses([
      ...diagnoses,
      { condition: "", icdCode: "", type: "SECONDARY", severity: "MILD", notes: "" },
    ]);
  };

  const removeDiagnosisRow = (index: number) => {
    setDiagnoses(diagnoses.filter((_, i) => i !== index));
  };

  const addPrescriptionRow = () => {
    setPrescriptionItems([
      ...prescriptionItems,
      {
        medicineId: "",
        medicineName: "",
        dosage: "1 Tablet",
        frequency: "Once daily (OD)",
        durationDays: 7,
        instructions: "Take after food",
        quantity: 7,
      },
    ]);
  };

  const removePrescriptionRow = (index: number) => {
    setPrescriptionItems(prescriptionItems.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!patientId || !doctorId || !chiefComplaint || !doctorNotes) {
      setError("Please fill in Chief Complaint and Clinical Notes.");
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/emr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          doctorId,
          appointmentId: appointmentId || null,
          chiefComplaint,
          vitalSigns: vitals,
          doctorNotes,
          treatmentPlan,
          followUpDate: followUpDate || null,
          diagnoses: diagnoses.filter((d) => d.condition.trim().length > 0),
          prescriptionItems: prescriptionItems.filter((p) => p.medicineName.trim().length > 0),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to save EMR consultation");
      }

      setSuccessMsg("Consultation, diagnosis, and prescription saved successfully!");
      setTimeout(() => {
        router.push(`/patients/${patientId}`);
      }, 1500);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-xs">
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-2">
          <CheckCircle className="h-4 w-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Patient & Doctor Selection */}
      <Card className="p-5">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-blue-600" /> Consultation Session Assignment
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Select Patient <span className="text-rose-500">*</span>
            </label>
            <select
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-navy-700"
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
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-navy-700"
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
        </div>
      </Card>

      {/* Vitals Recording Section */}
      <Card className="p-5">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <HeartPulse className="h-4 w-4 text-rose-600" /> Vital Signs Recording
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Blood Pressure</label>
            <input
              type="text"
              placeholder="120/80 mmHg"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={vitals.bp}
              onChange={(e) => setVitals({ ...vitals, bp: e.target.value })}
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Pulse (bpm)</label>
            <input
              type="text"
              placeholder="72"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={vitals.pulse}
              onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })}
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Temp (°F)</label>
            <input
              type="text"
              placeholder="98.6"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={vitals.temp}
              onChange={(e) => setVitals({ ...vitals, temp: e.target.value })}
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">SpO2 (%)</label>
            <input
              type="text"
              placeholder="99"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={vitals.spo2}
              onChange={(e) => setVitals({ ...vitals, spo2: e.target.value })}
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Respiratory Rate (/min)</label>
            <input
              type="text"
              placeholder="16"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={vitals.respiratoryRate}
              onChange={(e) => setVitals({ ...vitals, respiratoryRate: e.target.value })}
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Weight (kg)</label>
            <input
              type="text"
              placeholder="70"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={vitals.weight}
              onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Height (cm)</label>
            <input
              type="text"
              placeholder="172"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={vitals.height}
              onChange={(e) => setVitals({ ...vitals, height: e.target.value })}
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">BMI</label>
            <input
              type="text"
              placeholder="23.6"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
              value={vitals.bmi}
              onChange={(e) => setVitals({ ...vitals, bmi: e.target.value })}
            />
          </div>
        </div>
      </Card>

      {/* Clinical Notes & Diagnoses */}
      <Card className="p-5 space-y-4">
        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Chief Complaint & Presenting Symptoms <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Recurrent episodes of retrosternal discomfort aggravated by physical exertion..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
            value={chiefComplaint}
            onChange={(e) => setChiefComplaint(e.target.value)}
          />
        </div>

        {/* Diagnoses Editor */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="font-semibold text-slate-700 block">Diagnoses (ICD Clinical Classification)</label>
            <button
              type="button"
              onClick={addDiagnosisRow}
              className="text-blue-600 hover:underline flex items-center gap-1 font-semibold"
            >
              <Plus className="h-3.5 w-3.5" /> Add Diagnosis
            </button>
          </div>

          <div className="space-y-2">
            {diagnoses.map((diag, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Clinical Condition (e.g. Essential Hypertension)"
                  className="flex-2 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-900"
                  value={diag.condition}
                  onChange={(e) => {
                    const updated = [...diagnoses];
                    updated[index].condition = e.target.value;
                    setDiagnoses(updated);
                  }}
                />
                <input
                  type="text"
                  placeholder="ICD-10 (e.g. I10)"
                  className="w-24 px-2 py-1.5 rounded-lg border border-slate-200 text-slate-900 font-mono"
                  value={diag.icdCode}
                  onChange={(e) => {
                    const updated = [...diagnoses];
                    updated[index].icdCode = e.target.value;
                    setDiagnoses(updated);
                  }}
                />
                <select
                  className="w-28 px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800"
                  value={diag.type}
                  onChange={(e) => {
                    const updated = [...diagnoses];
                    updated[index].type = e.target.value;
                    setDiagnoses(updated);
                  }}
                >
                  <option value="PRIMARY">Primary</option>
                  <option value="SECONDARY">Secondary</option>
                  <option value="DIFFERENTIAL">Differential</option>
                </select>
                <select
                  className="w-28 px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800"
                  value={diag.severity}
                  onChange={(e) => {
                    const updated = [...diagnoses];
                    updated[index].severity = e.target.value;
                    setDiagnoses(updated);
                  }}
                >
                  <option value="MILD">Mild</option>
                  <option value="MODERATE">Moderate</option>
                  <option value="SEVERE">Severe</option>
                </select>

                {diagnoses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeDiagnosisRow(index)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Doctor Clinical Notes & Findings <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            required
            placeholder="Document examination findings, auscultation results, systemic review..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 resize-none"
            value={doctorNotes}
            onChange={(e) => setDoctorNotes(e.target.value)}
          />
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">Treatment Plan & Patient Advice</label>
          <input
            type="text"
            placeholder="Dietary recommendations, exercise restrictions, medication adherence..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
            value={treatmentPlan}
            onChange={(e) => setTreatmentPlan(e.target.value)}
          />
        </div>

        <div className="w-full sm:w-64">
          <label className="font-semibold text-slate-700 block mb-1">Follow-Up Date</label>
          <input
            type="date"
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e.target.value)}
          />
        </div>
      </Card>

      {/* Digital Prescription Generator */}
      <Card className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Pill className="h-4 w-4 text-amber-600" /> Digital Prescription Generator
          </h3>
          <button
            type="button"
            onClick={addPrescriptionRow}
            className="text-blue-600 hover:underline flex items-center gap-1 font-semibold"
          >
            <Plus className="h-3.5 w-3.5" /> Add Drug Item
          </button>
        </div>

        <div className="space-y-3">
          {prescriptionItems.map((item, index) => (
            <div key={index} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] uppercase font-semibold text-slate-500 block mb-0.5">Medicine Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Augmentin 625 Duo"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-900"
                    value={item.medicineName}
                    onChange={(e) => {
                      const updated = [...prescriptionItems];
                      updated[index].medicineName = e.target.value;
                      setPrescriptionItems(updated);
                    }}
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-semibold text-slate-500 block mb-0.5">Dosage</label>
                  <input
                    type="text"
                    placeholder="e.g. 1 Tablet / 10ml"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-900"
                    value={item.dosage}
                    onChange={(e) => {
                      const updated = [...prescriptionItems];
                      updated[index].dosage = e.target.value;
                      setPrescriptionItems(updated);
                    }}
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-semibold text-slate-500 block mb-0.5">Frequency</label>
                  <select
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-900"
                    value={item.frequency}
                    onChange={(e) => {
                      const updated = [...prescriptionItems];
                      updated[index].frequency = e.target.value;
                      setPrescriptionItems(updated);
                    }}
                  >
                    <option value="Once Daily (OD Morning)">Once Daily (OD Morning)</option>
                    <option value="Once Daily (OD Night)">Once Daily (OD Night)</option>
                    <option value="Twice Daily (BD)">Twice Daily (BD)</option>
                    <option value="Three Times Daily (TID)">Three Times Daily (TID)</option>
                    <option value="Four Times Daily (QID)">Four Times Daily (QID)</option>
                    <option value="As Needed (SOS / PRN)">As Needed (SOS / PRN)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <div>
                  <label className="text-[10px] uppercase font-semibold text-slate-500 block mb-0.5">Duration (Days)</label>
                  <input
                    type="number"
                    min="1"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-900"
                    value={item.durationDays}
                    onChange={(e) => {
                      const updated = [...prescriptionItems];
                      updated[index].durationDays = Number(e.target.value);
                      setPrescriptionItems(updated);
                    }}
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-semibold text-slate-500 block mb-0.5">Instructions</label>
                  <input
                    type="text"
                    placeholder="e.g. Take post breakfast"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-900"
                    value={item.instructions}
                    onChange={(e) => {
                      const updated = [...prescriptionItems];
                      updated[index].instructions = e.target.value;
                      setPrescriptionItems(updated);
                    }}
                  />
                </div>

                <div className="flex items-center justify-end pt-4">
                  {prescriptionItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePrescriptionRow(index)}
                      className="text-rose-600 hover:text-rose-800 flex items-center gap-1 font-semibold"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Submit Button */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={() => router.back()}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          className="gap-2 shadow-sm font-bold"
        >
          <Stethoscope className="h-4 w-4" /> Save Clinical Record & Issue Prescription
        </Button>
      </div>
    </form>
  );
}
