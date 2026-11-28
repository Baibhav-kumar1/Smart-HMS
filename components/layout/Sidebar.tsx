"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRole } from "@/lib/rbac";
import {
  LayoutDashboard,
  ShieldAlert,
  Users,
  Calendar,
  FileHeart,
  BedDouble,
  Pill,
  FlaskConical,
  Receipt,
  UserCheck,
  Building2,
  Briefcase,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  HeartPulse,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  userRole: UserRole;
  hospitalName?: string;
}

export function Sidebar({ userRole, hospitalName = "Apex Hospital" }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const allNavItems = [
    {
      title: "Main Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      roles: [
        "SUPER_ADMIN",
        "HOSPITAL_ADMIN",
        "DOCTOR",
        "NURSE",
        "RECEPTIONIST",
        "PHARMACIST",
        "LAB_TECHNICIAN",
        "ACCOUNTANT",
        "PATIENT",
      ],
    },
    {
      title: "Emergency & Triage",
      href: "/emergency",
      icon: ShieldAlert,
      badge: "24/7",
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN", "DOCTOR", "NURSE", "RECEPTIONIST"],
    },
    {
      title: userRole === "PATIENT" ? "My Health Record" : "Patients Registry",
      href: "/patients",
      icon: Users,
      roles: [
        "SUPER_ADMIN",
        "HOSPITAL_ADMIN",
        "DOCTOR",
        "NURSE",
        "RECEPTIONIST",
        "ACCOUNTANT",
        "PATIENT",
      ],
    },
    {
      title: "Appointments",
      href: "/appointments",
      icon: Calendar,
      roles: [
        "SUPER_ADMIN",
        "HOSPITAL_ADMIN",
        "DOCTOR",
        "RECEPTIONIST",
        "PATIENT",
      ],
    },
    {
      title: "Clinical EMR",
      href: "/emr",
      icon: FileHeart,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN", "DOCTOR", "NURSE"],
    },
    {
      title: "Ward & Bed Matrix",
      href: "/beds",
      icon: BedDouble,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN", "NURSE", "DOCTOR", "RECEPTIONIST"],
    },
    {
      title: "Pharmacy & Stocks",
      href: "/pharmacy",
      icon: Pill,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN", "PHARMACIST", "DOCTOR"],
    },
    {
      title: "Laboratory & Diagnostics",
      href: "/laboratory",
      icon: FlaskConical,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN", "LAB_TECHNICIAN", "DOCTOR"],
    },
    {
      title: "Billing & Invoices",
      href: "/billing",
      icon: Receipt,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN", "ACCOUNTANT", "PATIENT"],
    },
    {
      title: "Doctors Directory",
      href: "/doctors",
      icon: UserCheck,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN", "RECEPTIONIST", "PATIENT"],
    },
    {
      title: "Departments",
      href: "/departments",
      icon: Building2,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN"],
    },
    {
      title: "Staff & Shifts",
      href: "/staff",
      icon: Briefcase,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN"],
    },
    {
      title: "Reports & Analytics",
      href: "/analytics",
      icon: BarChart3,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN", "ACCOUNTANT"],
    },
    {
      title: "Settings & Audit",
      href: "/settings",
      icon: Settings,
      roles: ["SUPER_ADMIN", "HOSPITAL_ADMIN"],
    },
  ];

  // Filter items matching current user's role
  const visibleNavItems = allNavItems.filter((item) =>
    item.roles.includes(userRole)
  );

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col border-r border-slate-200/90 bg-white transition-all duration-300 relative select-none",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Brand & Hospital Header */}
      <div className="h-16 border-b border-slate-100 flex items-center justify-between px-4">
        {!collapsed && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-9 w-9 rounded-xl bg-navy-900 text-white flex items-center justify-center shadow-sm shrink-0">
              <HeartPulse className="h-5 w-5 text-teal-400" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-slate-900 truncate">Smart HMS</h1>
              <p className="text-[11px] text-teal-700 font-medium truncate">{hospitalName}</p>
            </div>
          </div>
        )}

        {collapsed && (
          <div className="mx-auto h-9 w-9 rounded-xl bg-navy-900 text-white flex items-center justify-center">
            <HeartPulse className="h-5 w-5 text-teal-400" />
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {visibleNavItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative",
                isActive
                  ? "bg-navy-900 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
              )}
              title={collapsed ? item.title : undefined}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  isActive ? "text-teal-400" : "text-slate-400 group-hover:text-slate-600"
                )}
              />
              {!collapsed && <span className="truncate flex-1">{item.title}</span>}
              {!collapsed && item.badge && (
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-md bg-rose-500 text-white">
                  {item.badge}
                </span>
              )}

              {/* Tooltip on collapsed */}
              {collapsed && (
                <div className="absolute left-full ml-3 hidden group-hover:flex px-2 py-1 bg-slate-900 text-white text-xs rounded-md shadow-lg whitespace-nowrap z-50">
                  {item.title}
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-slate-100">
        {!collapsed ? (
          <div className="px-2 py-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />
              <span className="text-[11px] font-medium text-slate-600">Core Systems Online</span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">v1.0.0</span>
          </div>
        ) : (
          <div className="flex justify-center py-1">
            <Activity className="h-4 w-4 text-emerald-500 animate-pulse" />
          </div>
        )}
      </div>
    </aside>
  );
}
