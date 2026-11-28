import { cookies } from "next/headers";
import prisma from "@/lib/prisma";
import { UserRole, hasPermission } from "@/lib/rbac";

export interface AuthenticatedUser {
  id: string;
  clerkId: string | null;
  hospitalId: string;
  email: string;
  name: string;
  phone: string | null;
  avatarUrl: string | null;
  role: UserRole;
  status: string;
  hospitalName: string;
  hospitalCode: string;
  currencySymbol: string;
  isDemoMode: boolean;
}

export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  try {
    const cookieStore = await cookies();
    const demoRoleCookie = cookieStore.get("hms_active_role")?.value as UserRole | undefined;
    const hospitalCookie = cookieStore.get("hms_active_hospital")?.value;

    // 1. Resolve target hospital from cookie or fallback to first hospital
    let targetHospital = null;
    if (hospitalCookie) {
      targetHospital = await prisma.hospital.findFirst({
        where: {
          OR: [{ id: hospitalCookie }, { code: hospitalCookie }, { slug: hospitalCookie }],
        },
      });
    }

    if (!targetHospital) {
      targetHospital = await prisma.hospital.findFirst({
        orderBy: { createdAt: "asc" },
      });
    }

    if (!targetHospital) {
      return {
        id: "usr_fallback_admin",
        clerkId: null,
        hospitalId: "hosp_apex_main",
        email: "admin@apexhealth.org",
        name: "Dr. Vikram Malhotra",
        phone: "+91 (011) 4567-8900",
        avatarUrl: null,
        role: "HOSPITAL_ADMIN",
        status: "ACTIVE",
        hospitalName: "Apex International Super Specialty Hospital",
        hospitalCode: "APEX-MAIN",
        currencySymbol: "₹",
        isDemoMode: true,
      };
    }

    // 2. Resolve target role from cookie or fallback to HOSPITAL_ADMIN
    const targetRole: UserRole = demoRoleCookie && [
      "SUPER_ADMIN",
      "HOSPITAL_ADMIN",
      "DOCTOR",
      "NURSE",
      "RECEPTIONIST",
      "PHARMACIST",
      "LAB_TECHNICIAN",
      "ACCOUNTANT",
      "PATIENT",
    ].includes(demoRoleCookie)
      ? demoRoleCookie
      : "HOSPITAL_ADMIN";

    // 3. Query user for this specific hospital and role
    let user = await prisma.user.findFirst({
      where: {
        hospitalId: targetHospital.id,
        role: targetRole,
      },
      include: {
        hospital: true,
      },
      orderBy: { createdAt: "asc" },
    });

    // If no user has this specific role in this hospital, check for any user in this hospital
    if (!user) {
      user = await prisma.user.findFirst({
        where: { hospitalId: targetHospital.id },
        include: { hospital: true },
        orderBy: { createdAt: "asc" },
      });
    }

    // If this hospital has no users at all, auto-provision an admin user for it
    if (!user) {
      user = await prisma.user.create({
        data: {
          hospitalId: targetHospital.id,
          email: `admin@${targetHospital.code.toLowerCase().replace(/[^a-z0-9]/g, "")}.in`,
          name: `${targetHospital.name} Administrator`,
          role: "HOSPITAL_ADMIN",
          status: "ACTIVE",
        },
        include: { hospital: true },
      });
    }

    return {
      id: user.id,
      clerkId: user.clerkId,
      hospitalId: targetHospital.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      avatarUrl: user.avatarUrl,
      role: (demoRoleCookie || user.role) as UserRole,
      status: user.status,
      hospitalName: targetHospital.name,
      hospitalCode: targetHospital.code,
      currencySymbol: targetHospital.currencySymbol,
      isDemoMode: true,
    };
  } catch (error: any) {
    // Re-throw Next.js internal control-flow errors (dynamic server usage, redirects)
    if (
      error?.digest === "DYNAMIC_SERVER_USAGE" ||
      error?.message?.includes("DYNAMIC_SERVER_USAGE") ||
      error?.digest?.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    console.error("getCurrentUser encountered a database error (using resilient fallback):", error);
    return {
      id: "usr_fallback_admin",
      clerkId: null,
      hospitalId: "hosp_apex_main",
      email: "admin@apexhealth.org",
      name: "Dr. Vikram Malhotra",
      phone: "+91 (011) 4567-8900",
      avatarUrl: null,
      role: "HOSPITAL_ADMIN",
      status: "ACTIVE",
      hospitalName: "Apex International Super Specialty Hospital",
      hospitalCode: "APEX-MAIN",
      currencySymbol: "₹",
      isDemoMode: true,
    };
  }
}

export async function requireAuth(): Promise<AuthenticatedUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("UNAUTHORIZED: Authentication required to perform this action.");
  }
  return user;
}

export async function requireRole(allowedRoles: UserRole[]): Promise<AuthenticatedUser> {
  const user = await requireAuth();
  if (user.role === "SUPER_ADMIN") return user; // Super Admin has universal override
  if (!allowedRoles.includes(user.role)) {
    throw new Error(`FORBIDDEN: User role [${user.role}] does not have permission for this resource.`);
  }
  return user;
}

export async function requirePermission(permission: string): Promise<AuthenticatedUser> {
  const user = await requireAuth();
  if (!hasPermission(user.role, permission)) {
    throw new Error(`FORBIDDEN: Required permission [${permission}] missing.`);
  }
  return user;
}
