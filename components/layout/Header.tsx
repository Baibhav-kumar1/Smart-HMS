"use client";

import React, { useState } from "react";
import { AuthenticatedUser } from "@/lib/auth";
import { RoleSwitcher } from "@/components/layout/RoleSwitcher";
import { HospitalSwitcher } from "@/components/layout/HospitalSwitcher";
import { NotificationCenter } from "@/components/layout/NotificationCenter";
import { Search, Menu, X, HeartPulse } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface HeaderProps {
  user: AuthenticatedUser;
}

export function Header({ user }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="h-16 border-b border-slate-200/90 bg-white sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6">
      {/* Left: Mobile Toggle & Brand */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div className="md:hidden flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-navy-900 text-white flex items-center justify-center">
            <HeartPulse className="h-4 w-4 text-teal-400" />
          </div>
          <span className="font-bold text-slate-900 text-sm">Smart HMS</span>
        </div>

        {/* Global Search Bar (Desktop) */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/80 border border-slate-200/60 w-72 text-slate-400 focus-within:border-navy-700 focus-within:bg-white transition-all">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search patients, doctors, beds..."
            className="bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none w-full"
          />
          <kbd className="hidden lg:inline-flex px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white border border-slate-200 rounded">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Actions, Notifications, Hospital Switcher, Role Switcher, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Hospital Tenant Switcher */}
        <HospitalSwitcher
          currentHospitalName={user.hospitalName}
          currentHospitalCode={user.hospitalCode}
        />

        {/* Role Switcher */}
        <RoleSwitcher currentRole={user.role} userName={user.name} />

        {/* Central Notifications Center */}
        <NotificationCenter />

        {/* User Profile Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="h-8 w-8 rounded-full bg-navy-800 text-white font-semibold flex items-center justify-center text-xs shadow-xs overflow-hidden">
            {user.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
            ) : (
              user.name.charAt(0)
            )}
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-semibold text-slate-900 truncate max-w-[120px]">{user.name}</p>
            <p className="text-[10px] text-slate-500 capitalize">{user.role.replace("_", " ").toLowerCase()}</p>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-50 bg-slate-900/40 backdrop-blur-xs md:hidden">
          <div className="bg-white w-64 h-full p-4 space-y-2 shadow-xl border-r border-slate-200">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 pb-2">Navigation</p>
            {[
              { title: "Dashboard", href: "/dashboard" },
              { title: "Emergency & Triage", href: "/emergency" },
              { title: "Patients", href: "/patients" },
              { title: "Appointments", href: "/appointments" },
              { title: "Clinical EMR", href: "/emr" },
              { title: "Wards & Beds", href: "/beds" },
              { title: "Pharmacy", href: "/pharmacy" },
              { title: "Laboratory", href: "/laboratory" },
              { title: "Billing", href: "/billing" },
              { title: "Doctors", href: "/doctors" },
              { title: "Settings", href: "/settings" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === link.href ? "bg-navy-900 text-white" : "text-slate-700 hover:bg-slate-100"
                )}
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
