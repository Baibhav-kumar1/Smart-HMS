"use client";

import React, { useState, useEffect } from "react";
import { SignIn } from "@clerk/nextjs";
import { HeartPulse, Building2, Shield, Sparkles, MapPin, ArrowRight, UserPlus, LogIn, Check } from "lucide-react";
import Link from "next/link";
import { ROLES, UserRole } from "@/lib/rbac";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [selectedHospitalId, setSelectedHospitalId] = useState("");
  const [authMode, setAuthMode] = useState<"ROLE_LOGIN" | "EMAIL_LOGIN" | "CLERK">("ROLE_LOGIN");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasClerkKeys =
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
    !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes("placeholder") &&
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.startsWith("pk_");

  useEffect(() => {
    fetch("/api/hospitals")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.hospitals?.length > 0) {
          setHospitals(data.hospitals);
          setSelectedHospitalId(data.hospitals[0].id);
        }
      })
      .catch((err) => console.error("Error loading hospitals:", err));
  }, []);

  const selectedHospital = hospitals.find((h) => h.id === selectedHospitalId);

  const handleSignInWithRole = async (role: UserRole) => {
    try {
      setIsLoading(true);
      setError(null);

      // Set active hospital
      if (selectedHospitalId) {
        await fetch("/api/auth/hospital", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ hospitalId: selectedHospitalId }),
        });
      }

      // Set active role
      await fetch("/api/auth/role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });

      router.push("/dashboard");
      router.refresh();
    } catch (e: any) {
      setError(e.message || "Failed to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please provide an email address.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      // Set hospital context
      if (selectedHospitalId) {
        await fetch("/api/auth/hospital", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ hospitalId: selectedHospitalId }),
        });
      }

      // Infer role or default to admin/doctor based on input
      const roleToSet = email.includes("admin")
        ? "HOSPITAL_ADMIN"
        : email.includes("dr")
        ? "DOCTOR"
        : email.includes("nurse")
        ? "NURSE"
        : "PATIENT";

      await fetch("/api/auth/role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: roleToSet }),
      });

      router.push("/dashboard");
      router.refresh();
    } catch (e: any) {
      setError(e.message || "Failed to authenticate");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4 sm:px-6 space-y-6">
      {/* Brand Header */}
      <div className="text-center space-y-1">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-navy-900 text-white flex items-center justify-center shadow-md">
          <HeartPulse className="h-7 w-7 text-teal-400" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Smart Hospital Management System</h1>
        <p className="text-xs text-slate-500">
          Multi-Hospital Tenant Portal: Select your hospital and sign in with authorized role credentials or Clerk SSO
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Step 1: Select Hospital Tenant (Left Column) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-teal-600" /> Step 1: Select Hospital
            </span>
            <span className="text-[10px] text-slate-400 font-mono font-bold">
              {hospitals.length} Active Centers
            </span>
          </div>

          <p className="text-[11px] text-slate-500">
            Choose which hospital healthcare facility you belong to:
          </p>

          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
            {hospitals.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">Loading hospitals...</div>
            ) : (
              hospitals.map((h) => {
                const isSelected = h.id === selectedHospitalId;
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setSelectedHospitalId(h.id)}
                    className={`w-full p-3 rounded-xl border text-left transition-all relative ${
                      isSelected
                        ? "border-teal-600 bg-teal-50/60 ring-2 ring-teal-500/20"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-slate-900 text-xs leading-snug">{h.name}</p>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1">
                          <span className="font-mono font-bold text-teal-700 bg-white px-1 rounded border border-teal-200">
                            {h.code}
                          </span>
                          <span className="flex items-center gap-0.5">
                            <MapPin className="h-3 w-3 text-slate-400" /> {h.city}
                          </span>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="h-5 w-5 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0">
                          <Check className="h-3 w-3" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <div className="pt-2 border-t border-slate-100">
            <Link
              href="/sign-up?tab=new-hospital"
              className="text-xs text-teal-700 hover:text-teal-900 font-semibold flex items-center justify-center gap-1 py-1"
            >
              + Register a New Hospital Tenant
            </Link>
          </div>
        </div>

        {/* Step 2: Sign In Credentials (Right Column) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <span className="font-bold text-slate-900 text-xs block">
                Step 2: Sign In to {selectedHospital?.name || "Hospital"}
              </span>
              <span className="text-[10px] text-slate-500">
                Hospital Code: <strong className="text-teal-700 font-mono">{selectedHospital?.code || "APEX"}</strong>
              </span>
            </div>

            {hasClerkKeys && (
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[10px]">
                <button
                  type="button"
                  onClick={() => setAuthMode("ROLE_LOGIN")}
                  className={`px-2 py-1 rounded-md font-semibold transition-all ${
                    authMode === "ROLE_LOGIN" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                  }`}
                >
                  Role Switcher
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("CLERK")}
                  className={`px-2 py-1 rounded-md font-semibold transition-all ${
                    authMode === "CLERK" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                  }`}
                >
                  Clerk SSO
                </button>
              </div>
            )}
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
              {error}
            </div>
          )}

          {authMode === "CLERK" && hasClerkKeys ? (
            <div className="flex justify-center py-2">
              <SignIn
                appearance={{
                  elements: {
                    formButtonPrimary: "bg-navy-900 hover:bg-navy-800 text-sm",
                    card: "shadow-none border-none",
                  },
                }}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 space-y-1 text-xs">
                <span className="font-bold flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-blue-600" /> Instant Role-Based Sign In
                </span>
                <p className="text-[11px] text-blue-800">
                  Click any hospital persona below to log in immediately with role permissions for{" "}
                  <strong>{selectedHospital?.name}</strong>:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  { role: "HOSPITAL_ADMIN", label: "Hospital Admin", icon: "🏥", desc: "Operations & Master Setup" },
                  { role: "DOCTOR", label: "Specialist Physician", icon: "🩺", desc: "Consultations & EMR" },
                  { role: "NURSE", label: "Staff Nurse (ICU/Ward)", icon: "👩‍⚕️", desc: "Vitals & Bed Matrix" },
                  { role: "RECEPTIONIST", label: "Front Desk & OPD", icon: "📋", desc: "Intake & Appointments" },
                  { role: "PHARMACIST", label: "Pharmacy Dispenser", icon: "💊", desc: "Drug Stock & Batches" },
                  { role: "LAB_TECHNICIAN", label: "Clinical Pathologist", icon: "🔬", desc: "Tests & Normal Ranges" },
                  { role: "ACCOUNTANT", label: "Billing & Cashier", icon: "💰", desc: "Invoices & Payments" },
                  { role: "PATIENT", label: "Patient Health Portal", icon: "👤", desc: "Prescriptions & History" },
                ].map((persona) => (
                  <button
                    key={persona.role}
                    type="button"
                    onClick={() => handleSignInWithRole(persona.role as UserRole)}
                    disabled={isLoading}
                    className="p-3 rounded-xl border border-slate-200 hover:border-navy-800 hover:bg-slate-50 transition-all text-left flex items-start gap-2.5 group"
                  >
                    <span className="text-xl shrink-0 mt-0.5">{persona.icon}</span>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 text-xs group-hover:text-navy-900">
                        {persona.label}
                      </p>
                      <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{persona.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">New user for this hospital?</span>
                <Link
                  href={`/sign-up?hospitalId=${selectedHospitalId}`}
                  className="font-bold text-navy-900 hover:underline flex items-center gap-1"
                >
                  Create Account / Sign Up <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
