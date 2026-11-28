import prisma from "@/lib/prisma";

export interface LogAuditParams {
  hospitalId: string;
  userId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  details?: Record<string, any> | string;
  ipAddress?: string | null;
}

export async function logAuditEvent(params: LogAuditParams) {
  try {
    const detailsStr =
      typeof params.details === "object"
        ? JSON.stringify(params.details)
        : params.details || null;

    const audit = await prisma.auditLog.create({
      data: {
        hospitalId: params.hospitalId,
        userId: params.userId || null,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId || null,
        details: detailsStr,
        ipAddress: params.ipAddress || null,
      },
    });
    return audit;
  } catch (error) {
    console.error("Audit log failed to write:", error);
    return null;
  }
}
