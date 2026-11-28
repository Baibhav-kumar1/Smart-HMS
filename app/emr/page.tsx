import React from "react";
import { ConsultationForm } from "@/components/emr/ConsultationForm";
import { Stethoscope, FileHeart } from "lucide-react";

export default async function EMRPage({
  searchParams,
}: {
  searchParams: Promise<{ patientId?: string; appointmentId?: string }>;
}) {
  const { patientId, appointmentId } = await searchParams;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Stethoscope className="h-6 w-6 text-blue-600" />
          Electronic Medical Records & Clinical Consultation
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Document patient history, record vital signs, assign ICD diagnoses, and generate tamper-proof digital prescriptions.
        </p>
      </div>

      <ConsultationForm
        initialPatientId={patientId}
        initialAppointmentId={appointmentId}
      />
    </div>
  );
}
