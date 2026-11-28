"use client";

import React, { useState, useEffect, useRef } from "react";
import { Building2, ChevronDown, Check, Plus, MapPin } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface HospitalSwitcherProps {
  currentHospitalName: string;
  currentHospitalCode: string;
}

export function HospitalSwitcher({
  currentHospitalName,
  currentHospitalCode,
}: HospitalSwitcherProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [isSwitching, setIsSwitching] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      fetch("/api/hospitals")
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setHospitals(data.hospitals || []);
          }
        })
        .catch((err) => console.error("Error loading hospitals:", err));
    }
  }, [isOpen]);

  const handleSelectHospital = async (hospitalId: string) => {
    try {
      setIsSwitching(true);
      const res = await fetch("/api/auth/hospital", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hospitalId }),
      });
      if (res.ok) {
        setIsOpen(false);
        window.location.reload();
      }
    } catch (e) {
      console.error("Failed to switch hospital:", e);
    } finally {
      setIsSwitching(false);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200/90 bg-slate-50/80 hover:bg-slate-100 hover:border-slate-300 transition-all text-xs font-medium text-slate-800"
        title="Switch Hospital Tenant"
      >
        <div className="h-5 w-5 rounded-md bg-teal-600 text-white flex items-center justify-center shrink-0">
          <Building2 className="h-3 w-3" />
        </div>
        <div className="text-left hidden sm:block">
          <span className="font-bold text-slate-900 block truncate max-w-[130px] md:max-w-[160px]">
            {currentHospitalName}
          </span>
          <span className="text-[10px] text-teal-700 font-mono font-semibold block leading-tight">
            {currentHospitalCode}
          </span>
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0" />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-72 bg-white rounded-xl shadow-card border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
          <div className="px-3 pb-2 border-b border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Active Hospital Tenant
            </span>
            <p className="text-xs text-slate-500 mt-0.5">
              Switch multi-hospital tenant database context:
            </p>
          </div>

          <div className="max-h-64 overflow-y-auto py-1 divide-y divide-slate-50">
            {hospitals.length === 0 ? (
              <div className="py-4 text-center text-xs text-slate-400">Loading hospitals...</div>
            ) : (
              hospitals.map((h) => {
                const isSelected = h.code === currentHospitalCode;
                return (
                  <button
                    key={h.id}
                    onClick={() => handleSelectHospital(h.id)}
                    disabled={isSwitching}
                    className={`w-full px-3 py-2 text-left flex items-start justify-between gap-2 transition-colors ${
                      isSelected
                        ? "bg-teal-50/70 text-teal-950 font-semibold"
                        : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs truncate font-bold text-slate-900">
                          {h.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5 font-normal">
                        <span className="font-mono font-semibold text-teal-700">{h.code}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5">
                          <MapPin className="h-2.5 w-2.5" /> {h.city}
                        </span>
                        <span>•</span>
                        <span>{h._count?.beds || 0} Beds</span>
                      </div>
                    </div>

                    {isSelected && (
                      <Check className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })
            )}
          </div>

          <div className="pt-2 px-2 border-t border-slate-100">
            <Link
              href="/sign-up?tab=new-hospital"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs shadow-xs transition-colors"
            >
              <Plus className="h-3.5 w-3.5" /> Register New Hospital
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
