export type UserRole =
  | "SUPER_ADMIN"
  | "HOSPITAL_ADMIN"
  | "DOCTOR"
  | "NURSE"
  | "RECEPTIONIST"
  | "PHARMACIST"
  | "LAB_TECHNICIAN"
  | "ACCOUNTANT"
  | "PATIENT";

export interface RoleDefinition {
  label: string;
  description: string;
  badgeColor: string;
  homePath: string;
  permissions: string[];
}

export const ROLES: Record<UserRole, RoleDefinition> = {
  SUPER_ADMIN: {
    label: "Super Admin",
    description: "System Architect with multi-hospital oversight and master control",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
    homePath: "/dashboard",
    permissions: ["*"],
  },
  HOSPITAL_ADMIN: {
    label: "Hospital Admin",
    description: "Executive operations, staffing, clinical departments, and institutional metrics",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    homePath: "/dashboard",
    permissions: [
      "dashboard:view",
      "patients:read",
      "patients:write",
      "doctors:manage",
      "departments:manage",
      "beds:manage",
      "staff:manage",
      "billing:view",
      "reports:view",
      "settings:manage",
    ],
  },
  DOCTOR: {
    label: "Doctor",
    description: "Clinical diagnoses, consultations, EMR charting, prescriptions, and lab orders",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    homePath: "/dashboard",
    permissions: [
      "dashboard:view",
      "patients:read",
      "appointments:read",
      "appointments:consult",
      "emr:read",
      "emr:write",
      "prescriptions:write",
      "lab:order",
      "admissions:read",
    ],
  },
  NURSE: {
    label: "Nurse",
    description: "Inpatient bed tracking, vitals monitoring, and ward patient care",
    badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
    homePath: "/dashboard",
    permissions: [
      "dashboard:view",
      "patients:read",
      "beds:read",
      "beds:update_status",
      "admissions:read",
      "emr:record_vitals",
    ],
  },
  RECEPTIONIST: {
    label: "Receptionist",
    description: "Patient intake, front desk triage, appointments scheduling, and bed lookup",
    badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
    homePath: "/dashboard",
    permissions: [
      "dashboard:view",
      "patients:read",
      "patients:register",
      "appointments:manage",
      "beds:read",
    ],
  },
  PHARMACIST: {
    label: "Pharmacist",
    description: "Medicine dispensing, inventory stock levels, expiry tracking, and drug catalog",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    homePath: "/dashboard",
    permissions: [
      "dashboard:view",
      "pharmacy:read",
      "pharmacy:dispense",
      "pharmacy:inventory",
      "prescriptions:read",
    ],
  },
  LAB_TECHNICIAN: {
    label: "Lab Technician",
    description: "Diagnostic investigations, sample processing, test results, and pathology reports",
    badgeColor: "bg-cyan-100 text-cyan-800 border-cyan-200",
    homePath: "/dashboard",
    permissions: [
      "dashboard:view",
      "lab:read",
      "lab:collect_sample",
      "lab:enter_results",
      "lab:approve_report",
    ],
  },
  ACCOUNTANT: {
    label: "Accountant",
    description: "Invoicing, payment collection, cashier receipts, financial ledgers, and billing",
    badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
    homePath: "/dashboard",
    permissions: [
      "dashboard:view",
      "billing:read",
      "billing:generate_invoice",
      "billing:collect_payment",
      "reports:financial",
    ],
  },
  PATIENT: {
    label: "Patient",
    description: "Personal health portal, medical records, digital prescriptions, and receipts",
    badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
    homePath: "/dashboard",
    permissions: [
      "portal:view_own_records",
      "portal:book_appointment",
      "portal:view_prescriptions",
      "portal:view_lab_reports",
      "portal:view_invoices",
    ],
  },
};

export function hasPermission(userRole: UserRole, requiredPermission: string): boolean {
  const roleDef = ROLES[userRole];
  if (!roleDef) return false;
  if (roleDef.permissions.includes("*")) return true;
  return roleDef.permissions.includes(requiredPermission);
}
