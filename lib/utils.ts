import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currencySymbol: string = "₹"): string {
  return `${currencySymbol}${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(date: string | Date | null | undefined, pattern: string = "dd MMM yyyy"): string {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return "—";
  return format(d, pattern);
}

export function formatDateTime(date: string | Date | null | undefined): string {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return "—";
  return format(d, "dd MMM yyyy, hh:mm a");
}

export function formatTimeAgo(date: string | Date | null | undefined): string {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return "—";
  return formatDistanceToNow(d, { addSuffix: true });
}

export function generatePatientId(): string {
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `PAT-${year}-${randomSuffix}`;
}

export function generateInvoiceNumber(): string {
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `INV-${year}-${randomSuffix}`;
}

export function generateAdmissionNumber(): string {
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `ADM-${year}-${randomSuffix}`;
}

export function generatePrescriptionNumber(): string {
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `RX-${year}-${randomSuffix}`;
}

export function generatePaymentNumber(): string {
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `PAY-${year}-${randomSuffix}`;
}

export function getStatusBadge(status: string): { label: string; className: string } {
  const upper = status.toUpperCase();
  switch (upper) {
    case "ACTIVE":
    case "COMPLETED":
    case "PAID":
    case "APPROVED":
    case "AVAILABLE":
    case "PRESENT":
      return { label: status, className: "bg-emerald-50 text-emerald-700 border-emerald-200" };

    case "PENDING":
    case "REQUESTED":
    case "CONFIRMED":
    case "RESERVED":
    case "SAMPLE_COLLECTED":
      return { label: status, className: "bg-amber-50 text-amber-700 border-amber-200" };

    case "OCCUPIED":
    case "ADMITTED":
    case "PROCESSING":
    case "IN_CONSULTATION":
    case "CHECKED_IN":
    case "PARTIALLY_PAID":
      return { label: status, className: "bg-blue-50 text-blue-700 border-blue-200" };

    case "CANCELLED":
    case "OUT_OF_STOCK":
    case "EXPIRED":
    case "NO_SHOW":
    case "ABSENT":
      return { label: status, className: "bg-rose-50 text-rose-700 border-rose-200" };

    case "LOW_STOCK":
    case "UNDER_MAINTENANCE":
    case "LATE":
      return { label: status, className: "bg-orange-50 text-orange-700 border-orange-200" };

    case "DISCHARGED":
      return { label: status, className: "bg-slate-100 text-slate-700 border-slate-200" };

    default:
      return { label: status, className: "bg-gray-100 text-gray-700 border-gray-200" };
  }
}
