"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Calendar, AlertCircle, Clock, Check } from "lucide-react";

interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  preSelectedDoctorId?: string;
  preSelectedPatientId?: string;
}

export function BookAppointmentModal({
  isOpen,
  onClose,
  onSuccess,
  preSelectedDoctorId,
  preSelectedPatientId,
}: BookAppointmentModalProps) {
  const [departments, setDepartments] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);

  const [departmentId, setDepartmentId] = useState("");
  const [doctorId, setDoctorId] = useState(preSelectedDoctorId || "");
  const [patientId, setPatientId] = useState(preSelectedPatientId || "");
  const [appointmentDate, setAppointmentDate] = useState(new Date().toISOString().split("T")[0]);
  const [timeSlot, setTimeSlot] = useState("10:30 AM");
  const [type, setType] = useState("CONSULTATION");
  const [reason, setReason] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availableSlots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
  ];

  useEffect(() => {
    async function loadResources() {
      try {
        const [deptsRes, docsRes, patientsRes] = await Promise.all([
          fetch("/api/departments"),
          fetch("/api/doctors"),
          fetch("/api/patients"),
        ]);
        const deptsData = await deptsRes.json();
        const docsData = await docsRes.json();
        const patientsData = await patientsRes.json();

        if (deptsData.success) {
          setDepartments(deptsData.departments || []);
          if (deptsData.departments?.length > 0 && !departmentId) {
            setDepartmentId(deptsData.departments[0].id);
          }
        }
        if (docsData.success) {
          setDoctors(docsData.doctors || []);
          if (docsData.doctors?.length > 0 && !doctorId) {
            setDoctorId(docsData.doctors[0].id);
          }
        }
        if (patientsData.success) {
          setPatients(patientsData.patients || []);
          if (patientsData.patients?.length > 0 && !patientId) {
            setPatientId(patientsData.patients[0].id);
          }
        }
      } catch (e) {
        console.error("Failed to load booking resources:", e);
      }
    }
    if (isOpen) loadResources();
  }, [isOpen]);

  const filteredDoctors = departmentId
    ? doctors.filter((doc) => doc.departmentId === departmentId)
    : doctors;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!patientId || !doctorId || !departmentId || !appointmentDate || !timeSlot) {
      setError("Please fill in all booking fields.");
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          doctorId,
          departmentId,
          appointmentDate,
          timeSlot,
          type,
          reason,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to book appointment");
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
      title="Schedule Doctor Appointment"
      description="Select medical specialty, consulting physician, and reserved time slot."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Patient Selection */}
        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            Select Patient <span className="text-rose-500">*</span>
          </label>
          <select
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900 bg-white"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            required
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.firstName} {p.lastName} ({p.patientNumber}) • Phone: {p.phone}
              </option>
            ))}
          </select>
        </div>

        {/* Department & Doctor */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Department <span className="text-rose-500">*</span>
            </label>
            <select
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900 bg-white"
              value={departmentId}
              onChange={(e) => {
                setDepartmentId(e.target.value);
                const matchingDoc = doctors.find((d) => d.departmentId === e.target.value);
                if (matchingDoc) setDoctorId(matchingDoc.id);
              }}
              required
            >
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Consulting Doctor <span className="text-rose-500">*</span>
            </label>
            <select
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900 bg-white"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
            >
              {filteredDoctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  Dr. {doc.user?.name} ({doc.specialization})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date & Appointment Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Appointment Date <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              required
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900"
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Visit Type</label>
            <select
              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900 bg-white"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="CONSULTATION">Specialist Consultation</option>
              <option value="FOLLOW_UP">Follow-Up Review</option>
              <option value="ROUTINE_CHECKUP">Routine Health Checkup</option>
            </select>
          </div>
        </div>

        {/* Time Slot Picker (Prevents double booking) */}
        <div>
          <label className="font-semibold text-slate-700 block mb-1.5 flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-400" /> Available Time Slot{" "}
            <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {availableSlots.map((slot) => {
              const isSelected = timeSlot === slot;
              return (
                <button
                  type="button"
                  key={slot}
                  onClick={() => setTimeSlot(slot)}
                  className={`py-2 px-2 rounded-lg border text-center transition-all ${
                    isSelected
                      ? "border-navy-900 bg-navy-900 text-white font-bold shadow-xs"
                      : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reason for Visit */}
        <div>
          <label className="font-semibold text-slate-700 block mb-1">Chief Complaint / Reason for Visit</label>
          <textarea
            rows={2}
            placeholder="e.g. Chest tightness on exertion, routine blood pressure titration..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 text-slate-900 resize-none"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" isLoading={isLoading} className="gap-1.5">
            <Calendar className="h-4 w-4" /> Confirm & Book Appointment
          </Button>
        </div>
      </form>
    </Modal>
  );
}
