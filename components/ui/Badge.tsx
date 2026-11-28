import React from "react";
import { cn, getStatusBadge } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: string;
  variant?: "default" | "outline" | "success" | "warning" | "danger" | "info";
  children?: React.ReactNode;
}

export function Badge({ status, variant, className, children, ...props }: BadgeProps) {
  if (status) {
    const { label, className: statusClass } = getStatusBadge(status);
    return (
      <span
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide",
          statusClass,
          className
        )}
        {...props}
      >
        {children || label}
      </span>
    );
  }

  const variants = {
    default: "bg-slate-100 text-slate-800 border-slate-200",
    outline: "bg-transparent text-slate-700 border-slate-300",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    danger: "bg-rose-50 text-rose-700 border-rose-200",
    info: "bg-blue-50 text-blue-700 border-blue-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
        variants[variant || "default"],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
