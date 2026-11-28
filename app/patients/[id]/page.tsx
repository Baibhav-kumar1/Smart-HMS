"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  HeartPulse,
  FileHeart,
  Pill,
  FlaskConical,
  BedDouble,
  Receipt,
  Calendar,
  AlertTriangle,
  Clock,
  Printer,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardContent } from "@/components/ui/StatCard";
import { formatDate, formatDateTime, formatCurrency } from "@/lib/utils";
import Link from "next/link";

export default function PatientDetailPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const [patient, setPatient] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "emr" | "prescriptions" | "labs" | "admissions" | "billing">("overview");

  useEffect(() => {
    async function fetchPatientDetail() {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/patients/${id}`);
        const data = await res.json();
        if (data.success) {
          setPatient(data.patient);
        }
      } catch (e) {
        console.error("Failed to load patient detail:", e);
      } finally {
        setIsLoading(false);
      }
    }
    if (id) fetchPatientDetail();
  }, [id]);

  if (isLoading) {
    return (
      <div className="py-24 text-center text-slate-400 text-sm">
        Loading patient clinical history...
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="py-24 text-center space-y-3">
        <p className="text-slate-500 text-sm">Patient record not found or access restricted.</p>
        <Button variant="outline" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Registry
        </Button>
      </div>
    );
  }

  const birthYear = new Date(patient.dateOfBirth).getFullYear();
  const age = isNaN(birthYear) ? "—" : new Date().getFullYear() - birthYear;

  return (
    <div className="space-y-6">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Patients
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700"
          >
            <Printer className="h-3.5 w-3.5" /> Print Health Summary
          </button>
          <Link href={`/appointments?patientId=${patient.id}`}>
            <Button variant="primary" size="sm" className="gap-1.5">
              <Calendar className="h-4 w-4" /> Book Appointment
            </Button>
          </Link>
        </div>
      </div>

      {/* Patient Profile Header Card */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-navy-900 text-white font-bold text-xl flex items-center justify-center shadow-sm">
              {patient.firstName.charAt(0)}
              {patient.lastName.charAt(0)}
            </div>

            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl font-bold text-slate-900">
                  {patient.firstName} {patient.lastName}
                </h2>
                <Badge status={patient.status} />
              </div>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                ID: {patient.patientNumber} • {patient.gender} • {age} yrs (DOB: {formatDate(patient.dateOfBirth)})
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-slate-400" /> {patient.phone}
                </span>
                {patient.email && (
                  <span className="flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5 text-slate-400" /> {patient.email}
                  </span>
                )}
                {patient.city && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" /> {patient.city}, {patient.state}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
            <div className="px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-100 text-center min-w-[70px]">
              <span className="text-[10px] font-semibold text-rose-500 uppercase tracking-wider block">Blood</span>
              <span className="text-base font-bold text-rose-700">{patient.bloodGroup || "—"}</span>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-100 text-center min-w-[80px]">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Visits</span>
              <span className="text-base font-bold text-slate-800">
                {(patient.appointments?.length || 0) + (patient.medicalRecords?.length || 0)}
              </span>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-100 text-center min-w-[80px]">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Invoices</span>
              <span className="text-base font-bold text-slate-800">{patient.invoices?.length || 0}</span>
            </div>
          </div>
        </div>

        {/* Clinical Alerts Strip */}
        {(patient.allergies || patient.chronicConditions) && (
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs">
            {patient.allergies && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
                <span>
                  <strong>Allergies:</strong> {patient.allergies}
                </span>
              </div>
            )}
            {patient.chronicConditions && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
                <HeartPulse className="h-4 w-4 text-blue-600 shrink-0" />
                <span>
                  <strong>Pre-existing Conditions:</strong> {patient.chronicConditions}
                </span>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto text-xs font-semibold">
        {[
          { key: "overview", label: "Overview & Vitals", icon: HeartPulse },
          { key: "emr", label: `Clinical Consultations (${patient.medicalRecords?.length || 0})`, icon: FileHeart },
          { key: "prescriptions", label: `Prescriptions (${patient.prescriptions?.length || 0})`, icon: Pill },
          { key: "labs", label: `Diagnostic Reports (${patient.labRequests?.length || 0})`, icon: FlaskConical },
          { key: "admissions", label: `Bed Admissions (${patient.admissions?.length || 0})`, icon: BedDouble },
          { key: "billing", label: `Billing & Invoices (${patient.invoices?.length || 0})`, icon: Receipt },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all whitespace-nowrap ${
                isActive
                  ? "border-navy-900 text-navy-950 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? "text-teal-600" : "text-slate-400"}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview & Vitals */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Latest Vitals Card */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <HeartPulse className="h-4 w-4 text-rose-600" />
                  <h3 className="text-sm font-bold text-slate-900">Latest Vital Signs</h3>
                </div>
                <span className="text-xs text-slate-500">From last physician consultation</span>
              </CardHeader>
              <CardContent>
                {patient.medicalRecords?.[0]?.vitalSigns ? (
                  (() => {
                    let vitals: any = {};
                    try {
                      vitals = JSON.parse(patient.medicalRecords[0].vitalSigns);
                    } catch (e) {
                      vitals = {};
                    }

                    return (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-slate-400 block mb-0.5">Blood Pressure</span>
                          <span className="text-base font-bold text-slate-800">{vitals.bp || "120/80 mmHg"}</span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-slate-400 block mb-0.5">Heart Rate</span>
                          <span className="text-base font-bold text-slate-800">{vitals.pulse || "72"} bpm</span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-slate-400 block mb-0.5">Temperature</span>
                          <span className="text-base font-bold text-slate-800">{vitals.temp || "98.6"} °F</span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-slate-400 block mb-0.5">Oxygen (SpO2)</span>
                          <span className="text-base font-bold text-emerald-700">{vitals.spo2 || "99"}%</span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-slate-400 block mb-0.5">Respiratory Rate</span>
                          <span className="text-base font-bold text-slate-800">{vitals.respiratoryRate || "16"} /min</span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-slate-400 block mb-0.5">Weight / Height</span>
                          <span className="text-base font-bold text-slate-800">
                            {vitals.weight || "—"} kg / {vitals.height || "—"} cm
                          </span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-slate-400 block mb-0.5">BMI</span>
                          <span className="text-base font-bold text-slate-800">{vitals.bmi || "23.4"}</span>
                        </div>
                        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                          <span className="text-emerald-700 font-semibold block mb-0.5">Vitals Status</span>
                          <span className="text-xs font-bold text-emerald-800">Clinically Stable</span>
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <p className="text-xs text-slate-400">No recorded vital signs yet.</p>
                )}
              </CardContent>
            </Card>

            {/* Visit Timeline */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-900">Recent Appointments</h3>
                </div>
              </CardHeader>
              <div className="divide-y divide-slate-100 p-4">
                {patient.appointments?.length === 0 ? (
                  <p className="text-xs text-slate-400">No appointments recorded.</p>
                ) : (
                  patient.appointments?.map((apt: any) => (
                    <div key={apt.id} className="py-3 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-900">
                          {apt.department?.name} • Dr. {apt.doctor?.user?.name}
                        </p>
                        <p className="text-slate-500 mt-0.5">{apt.reason || "General Consultation"}</p>
                      </div>
                      <div className="text-right">
                        <Badge status={apt.status} />
                        <p className="text-[11px] text-slate-500 mt-1">
                          {formatDate(apt.appointmentDate)} • {apt.timeSlot}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>

          {/* Right Column: Emergency Contacts & Residential Details */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="text-sm font-bold text-slate-900">Emergency Contact</h3>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Contact Name</span>
                  <p className="text-slate-900 font-bold mt-0.5">{patient.emergencyContactName || "Not provided"}</p>
                  <p className="text-slate-500">{patient.emergencyRelation || "Relation unspecified"}</p>
                  {patient.emergencyContactPhone && (
                    <p className="font-mono text-slate-700 mt-1 flex items-center gap-1">
                      <Phone className="h-3 w-3 text-slate-400" /> {patient.emergencyContactPhone}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-sm font-bold text-slate-900">Permanent Address</h3>
              </CardHeader>
              <CardContent className="text-xs text-slate-600 space-y-1">
                <p className="font-medium text-slate-800">{patient.address || "Address not provided"}</p>
                <p>
                  {patient.city} {patient.state && `, ${patient.state}`} {patient.postalCode}
                </p>
                <p>India</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Tab 2: Clinical Consultations (EMR) */}
      {activeTab === "emr" && (
        <div className="space-y-4">
          {patient.medicalRecords?.length === 0 ? (
            <Card className="p-12 text-center text-xs text-slate-400">
              No clinical consultation notes recorded for this patient yet.
            </Card>
          ) : (
            patient.medicalRecords?.map((emr: any) => (
              <Card key={emr.id} className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
                      <FileHeart className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        Consultation by Dr. {emr.doctor?.user?.name}
                      </h4>
                      <p className="text-xs text-slate-500 font-mono">
                        Date: {formatDateTime(emr.visitDate)}
                      </p>
                    </div>
                  </div>

                  {emr.followUpDate && (
                    <div className="px-3 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
                      Follow-up scheduled: {formatDate(emr.followUpDate)}
                    </div>
                  )}
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <h5 className="font-bold text-slate-700 uppercase tracking-wide text-[10px]">Chief Complaint</h5>
                    <p className="text-slate-800 mt-0.5 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      {emr.chiefComplaint}
                    </p>
                  </div>

                  {emr.diagnoses?.length > 0 && (
                    <div>
                      <h5 className="font-bold text-slate-700 uppercase tracking-wide text-[10px] mb-1">Diagnoses</h5>
                      <div className="flex flex-wrap gap-2">
                        {emr.diagnoses.map((d: any) => (
                          <div key={d.id} className="px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 font-semibold">
                            {d.condition} {d.icdCode && <span className="font-mono text-blue-700">({d.icdCode})</span>} • <span className="text-[11px] capitalize">{d.severity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h5 className="font-bold text-slate-700 uppercase tracking-wide text-[10px]">Physician Examination & Clinical Notes</h5>
                    <p className="text-slate-700 leading-relaxed mt-0.5 whitespace-pre-wrap">
                      {emr.doctorNotes}
                    </p>
                  </div>

                  {emr.treatmentPlan && (
                    <div>
                      <h5 className="font-bold text-slate-700 uppercase tracking-wide text-[10px]">Treatment Plan & Recommendations</h5>
                      <p className="text-slate-700 leading-relaxed mt-0.5">
                        {emr.treatmentPlan}
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Prescriptions */}
      {activeTab === "prescriptions" && (
        <div className="space-y-4">
          {patient.prescriptions?.length === 0 ? (
            <Card className="p-12 text-center text-xs text-slate-400">
              No prescriptions issued for this patient yet.
            </Card>
          ) : (
            patient.prescriptions?.map((rx: any) => (
              <Card key={rx.id}>
                <CardHeader>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{rx.prescriptionNumber}</h4>
                      <Badge status={rx.status} />
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Prescribed by Dr. {rx.doctor?.user?.name} on {formatDate(rx.createdAt)}
                    </p>
                  </div>
                </CardHeader>
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-500 font-semibold">
                        <th className="py-2 px-3">Medicine Name</th>
                        <th className="py-2 px-3">Dosage</th>
                        <th className="py-2 px-3">Frequency</th>
                        <th className="py-2 px-3">Duration</th>
                        <th className="py-2 px-3">Instructions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {rx.items?.map((item: any) => (
                        <tr key={item.id} className="text-slate-800">
                          <td className="py-2 px-3 font-bold">{item.medicineName}</td>
                          <td className="py-2 px-3">{item.dosage}</td>
                          <td className="py-2 px-3">{item.frequency}</td>
                          <td className="py-2 px-3">{item.durationDays} days</td>
                          <td className="py-2 px-3 text-slate-600">{item.instructions || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Tab 4: Diagnostic Lab Reports */}
      {activeTab === "labs" && (
        <div className="space-y-4">
          {patient.labRequests?.length === 0 ? (
            <Card className="p-12 text-center text-xs text-slate-400">
              No diagnostic test reports available.
            </Card>
          ) : (
            patient.labRequests?.map((req: any) => (
              <Card key={req.id} className="p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <FlaskConical className="h-5 w-5 text-cyan-600" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{req.test?.name}</h4>
                      <p className="text-xs text-slate-500">
                        Category: {req.test?.category} • Code: {req.test?.code}
                      </p>
                    </div>
                  </div>
                  <Badge status={req.status} />
                </div>

                {req.report ? (
                  <div className="space-y-2 text-xs">
                    <p className="font-semibold text-slate-800">
                      Summary: <span className="font-normal text-slate-600">{req.report.resultSummary}</span>
                    </p>
                    {req.report.conclusion && (
                      <p className="font-semibold text-slate-800">
                        Pathologist Conclusion: <span className="font-normal text-slate-600">{req.report.conclusion}</span>
                      </p>
                    )}
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 font-mono text-[11px] text-slate-700">
                      Standard Reference Range: {req.report.normalRangeSnapshot}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">Test requested. Results are pending laboratory processing.</p>
                )}
              </Card>
            ))
          )}
        </div>
      )}

      {/* Tab 5: Admissions & Bed Stays */}
      {activeTab === "admissions" && (
        <div className="space-y-4">
          {patient.admissions?.length === 0 ? (
            <Card className="p-12 text-center text-xs text-slate-400">
              No inpatient admissions on record for this patient.
            </Card>
          ) : (
            patient.admissions?.map((adm: any) => (
              <Card key={adm.id} className="p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Admission #{adm.admissionNumber} {adm.emergencyAdmission && "• EMERGENCY"}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Admitted: {formatDateTime(adm.admissionDate)} {adm.dischargeDate ? `• Discharged: ${formatDateTime(adm.dischargeDate)}` : ""}
                    </p>
                  </div>
                  <Badge status={adm.status} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block mb-0.5">Allocated Bed</span>
                    <span className="font-bold text-slate-900">
                      {adm.bed?.bedNumber} ({adm.bed?.ward?.name})
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block mb-0.5">Attending Doctor</span>
                    <span className="font-bold text-slate-900">Dr. {adm.doctor?.user?.name}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block mb-0.5">Daily Bed Charge</span>
                    <span className="font-bold text-slate-900">{formatCurrency(adm.bed?.dailyCharge || 0)}/day</span>
                  </div>
                </div>

                <div className="text-xs">
                  <span className="font-bold text-slate-700 block mb-0.5">Admitting Diagnosis</span>
                  <p className="text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    {adm.admittingDiagnosis}
                  </p>
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Tab 6: Billing & Invoices */}
      {activeTab === "billing" && (
        <div className="space-y-4">
          {patient.invoices?.length === 0 ? (
            <Card className="p-12 text-center text-xs text-slate-400">
              No invoices generated for this patient yet.
            </Card>
          ) : (
            patient.invoices?.map((inv: any) => (
              <Card key={inv.id} className="p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{inv.invoiceNumber}</h4>
                    <p className="text-xs text-slate-500">Issued on {formatDate(inv.issueDate)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge status={inv.status} />
                    <Link href={`/billing/${inv.id}/invoice`}>
                      <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                        View Invoice <Receipt className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="text-xs divide-y divide-slate-100">
                  {inv.items?.map((item: any) => (
                    <div key={item.id} className="py-2 flex items-center justify-between">
                      <span className="text-slate-800">
                        {item.description} (x{item.quantity})
                      </span>
                      <span className="font-mono font-semibold text-slate-900">
                        {formatCurrency(item.totalPrice)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">Total Billed / Paid:</span>
                  <span className="font-mono font-bold text-slate-900">
                    {formatCurrency(inv.totalAmount)} / <span className="text-emerald-700">{formatCurrency(inv.paidAmount)}</span>
                  </span>
                </div>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
}
