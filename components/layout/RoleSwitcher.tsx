"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { UserRole, ROLES } from "@/lib/rbac";
import { Shield, ChevronDown, Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface RoleSwitcherProps {
  currentRole: UserRole;
  userName?: string;
}

export function RoleSwitcher({ currentRole, userName }: RoleSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);
  const router = useRouter();

  const handleRoleSelect = async (role: UserRole) => {
    if (role === currentRole) {
      setIsOpen(false);
      return;
    }

    try {
      setIsSwitching(true);
      const res = await fetch("/api/auth/role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });

      if (res.ok) {
        setIsOpen(false);
        router.refresh();
        window.location.reload();
      }
    } catch (e) {
      console.error("Failed to switch role:", e);
    } finally {
      setIsSwitching(false);
    }
  };

  const currentRoleInfo = ROLES[currentRole] || ROLES.HOSPITAL_ADMIN;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isSwitching}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 transition-colors shadow-xs"
      >
        <div className="flex items-center gap-1.5">
          <Shield className="h-3.5 w-3.5 text-navy-800" />
          <span className="text-xs font-semibold text-slate-800">
            {currentRoleInfo.label}
          </span>
        </div>
        <ChevronDown className="h-3 w-3 text-slate-400" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-dropdown border border-slate-200/90 py-2 z-50">
            <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  Role Switcher (Demo & RBAC)
                </p>
                <p className="text-[11px] text-slate-500">
                  Select any persona to test workflows & permissions
                </p>
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto py-1 divide-y divide-slate-50">
              {(Object.keys(ROLES) as UserRole[]).map((roleKey) => {
                const info = ROLES[roleKey];
                const isSelected = currentRole === roleKey;

                return (
                  <button
                    key={roleKey}
                    onClick={() => handleRoleSelect(roleKey)}
                    className={cn(
                      "w-full px-3 py-2.5 text-left flex items-start justify-between hover:bg-slate-50 transition-colors",
                      isSelected && "bg-slate-50/80"
                    )}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-900">
                          {info.label}
                        </span>
                        <span className={cn("text-[10px] px-1.5 py-0.2 rounded-full border", info.badgeColor)}>
                          {roleKey}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                        {info.description}
                      </p>
                    </div>

                    {isSelected && (
                      <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="px-3 py-2 border-t border-slate-100 bg-slate-50/50">
              <p className="text-[10px] text-slate-400">
                Logged in as: <strong className="text-slate-600">{userName || "Demo User"}</strong>
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
