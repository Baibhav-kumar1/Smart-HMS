"use client";

import React, { useState, useEffect, Suspense } from "react";
import { SignUp } from "@clerk/nextjs";
import { HeartPulse, Building2, UserPlus, Shield, Sparkles, MapPin, Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

function SignUpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") === "new-hospital" ? "NEW_HOSPITAL" : "JOIN_HOSPITAL";

  const [activeTab, setActiveTab] = useState<"JOIN_HOSPITAL" | "NEW_HOSPITAL" | "CLERK">(initialTab);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [selectedHospitalId, setSelectedHospitalId] = useState("");

  // Join Hospital Form State
  const [role, setRole] = useState("PATIENT");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("MALE");
  const [bloodGroup, setBloodGroup] = useState("O+");
  const [specialization, setSpecialization] = useState("");
  const [qualification, setQualification] = useState("");

  // Register New Hospital Form State
  const [hospitalName, setHospitalName] = useState("");
  const [hospitalCode, setHospitalCode] = useState("");
  const [city, setCity] = useState("Mumbai");
  const [state, setState] = useState("Maharashtra");
  const [address, setAddress] = useState("");
  const [currencySymbol, setCurrencySymbol] = useState("₹");
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");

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
          const paramHospId = searchParams.get("hospitalId");
          if (paramHospId && data.hospitals.some((h: any) => h.id === paramHospId)) {
            setSelectedHospitalId(paramHospId);
          } else {
            setSelectedHospitalId(data.hospitals[0].id);
          }
        }
      })
      .catch((err) => console.error("Error loading hospitals:", err));
  }, [searchParams]);

  const handleJoinHospitalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHospitalId || !name || !email) {
      setError("Please select a hospital and provide your Name and Email.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hospitalId: selectedHospitalId,
          role,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          gender,
          bloodGroup,
          specialization: specialization.trim() || undefined,
          qualification: qualification.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to create account");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "An error occurred during account creation.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewHospitalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hospitalName || !hospitalCode || !city || !adminName || !adminEmail) {
      setError("Please fill in all mandatory fields for the new hospital and administrator.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch("/api/hospitals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: hospitalName.trim(),
          code: hospitalCode.trim().toUpperCase(),
          city: city.trim(),
          state: state.trim(),
          address: address.trim() || "Main Healthcare Avenue",
          currencySymbol: currencySymbol.trim() || "₹",
          adminName: adminName.trim(),
          adminEmail: adminEmail.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to register hospital tenant");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "An error occurred while provisioning the new hospital.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-8 px-4 sm:px-6 space-y-6">
      {/* Brand Header */}
      <div className="text-center space-y-1">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-navy-900 text-white flex items-center justify-center shadow-md">
          <HeartPulse className="h-7 w-7 text-teal-400" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Create Hospital Account</h1>
        <p className="text-xs text-slate-500">
          Join an active healthcare center as clinical staff/patient, or register a brand new hospital tenant
        </p>
      </div>

      {/* Mode Selection Tabs */}
      <div className="flex items-center justify-center gap-2 bg-slate-200/70 p-1 rounded-xl max-w-md mx-auto text-xs font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab("JOIN_HOSPITAL")}
          className={`flex-1 py-2 px-3 rounded-lg transition-all ${
            activeTab === "JOIN_HOSPITAL"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Join Existing Hospital
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("NEW_HOSPITAL")}
          className={`flex-1 py-2 px-3 rounded-lg transition-all ${
            activeTab === "NEW_HOSPITAL"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          + Register New Hospital
        </button>

        {hasClerkKeys && (
          <button
            type="button"
            onClick={() => setActiveTab("CLERK")}
            className={`py-2 px-3 rounded-lg transition-all ${
              activeTab === "CLERK"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Clerk SSO
          </button>
        )}
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs text-center">
          {error}
        </div>
      )}

      {/* Tab 1: Join Existing Hospital */}
      {activeTab === "JOIN_HOSPITAL" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900">Patient & Staff Registration</h2>
            <p className="text-xs text-slate-500">
              Create your account linked directly to the selected hospital tenant.
            </p>
          </div>

          <form onSubmit={handleJoinHospitalSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Select Hospital Facility <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedHospitalId}
                onChange={(e) => setSelectedHospitalId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700 font-medium"
                required
              >
                {hospitals.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} ({h.code} - {h.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Account Type / Role <span className="text-rose-500">*</span>
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700 font-semibold"
                >
                  <option value="PATIENT">Patient (Health & EMR Portal)</option>
                  <option value="DOCTOR">Consultant Physician / Surgeon</option>
                  <option value="NURSE">Staff Nurse (Ward / ICU)</option>
                  <option value="RECEPTIONIST">Front Desk & Intake Staff</option>
                  <option value="PHARMACIST">Pharmacy Dispenser</option>
                  <option value="LAB_TECHNICIAN">Diagnostic Lab Technician</option>
                  <option value="ACCOUNTANT">Billing & Revenue Cashier</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Aarav Patel or Dr. Sameer Sen"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Official Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="e.g. user@healthmail.com"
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
                  placeholder="e.g. +91 98200 11223"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
                />
              </div>

              {role === "PATIENT" ? (
                <>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Biological Gender</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
                    >
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Blood Group</label>
                    <select
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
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
                </>
              ) : (
                <>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Clinical Specialty</label>
                    <input
                      type="text"
                      placeholder="e.g. Cardiology / Critical Care"
                      value={specialization}
                      onChange={(e) => setSpecialization(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Professional Qualification</label>
                    <input
                      type="text"
                      placeholder="e.g. MBBS, MD / B.Sc Nursing"
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link href="/sign-in" className="text-slate-500 hover:text-slate-800 text-xs">
                Already registered? Sign in →
              </Link>

              <button
                type="submit"
                disabled={isLoading}
                className="px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs shadow-sm transition-all"
              >
                {isLoading ? "Creating Account..." : "Create Account & Enter Portal"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 2: Register New Hospital Tenant */}
      {activeTab === "NEW_HOSPITAL" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-teal-600" /> Register New Hospital Tenant
            </h2>
            <p className="text-xs text-slate-500">
              Onboard a brand new hospital. Standard clinical departments, ward bed capacity, and founding administrator account will be provisioned automatically.
            </p>
          </div>

          <form onSubmit={handleNewHospitalSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Hospital Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. St. Jude Multi-Specialty Hospital"
                  value={hospitalName}
                  onChange={(e) => {
                    setHospitalName(e.target.value);
                    if (!hospitalCode && e.target.value.length >= 3) {
                      setHospitalCode(e.target.value.slice(0, 5).toUpperCase() + "-01");
                    }
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Tenant Code (Unique) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. STJUDE-01"
                  value={hospitalCode}
                  onChange={(e) => setHospitalCode(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  City Location <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Chennai or Pune"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">State / Province</label>
                <input
                  type="text"
                  placeholder="e.g. Tamil Nadu"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Street Address</label>
                <input
                  type="text"
                  placeholder="e.g. Medical Square, Ring Road"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Billing Currency</label>
                <select
                  value={currencySymbol}
                  onChange={(e) => setCurrencySymbol(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-navy-700"
                >
                  <option value="₹">Indian Rupee (₹ INR)</option>
                  <option value="$">US Dollar ($ USD)</option>
                  <option value="€">Euro (€ EUR)</option>
                  <option value="£">British Pound (£ GBP)</option>
                </select>
              </div>
            </div>

            {/* Founding Admin Section */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
              <span className="font-bold text-slate-900 block text-xs flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-navy-800" /> Founding Hospital Administrator Account
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Administrator Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Robert Vance"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Administrator Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. admin@stjude.health"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-navy-700 bg-white"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveTab("JOIN_HOSPITAL")}
                className="text-slate-500 hover:text-slate-800 text-xs"
              >
                ← Back to User Sign In
              </button>

              <button
                type="submit"
                disabled={isLoading}
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-all"
              >
                {isLoading ? "Provisioning..." : "Provision Hospital & Launch Dashboard"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 3: Clerk SSO */}
      {activeTab === "CLERK" && hasClerkKeys && (
        <div className="flex justify-center py-4">
          <SignUp
            appearance={{
              elements: {
                formButtonPrimary: "bg-navy-900 hover:bg-navy-800 text-sm",
                card: "shadow-card border border-slate-200 rounded-2xl",
              },
            }}
          />
        </div>
      )}
    </div>
  );
}

export default function SignUpPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-xs text-slate-400">
          Loading hospital registration portal...
        </div>
      }
    >
      <SignUpContent />
    </Suspense>
  );
}

