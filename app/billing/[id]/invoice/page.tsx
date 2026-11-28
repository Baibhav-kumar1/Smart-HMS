import React from "react";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils";
import { ArrowLeft, Printer, CheckCircle2, HeartPulse } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function InvoicePrintPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();
  const hospitalId = user?.hospitalId;

  const invoice = await prisma.invoice.findFirst({
    where: { id, hospitalId },
    include: {
      patient: true,
      admission: {
        include: {
          bed: { include: { room: true, ward: true } },
          doctor: { include: { user: true } },
        },
      },
      items: true,
      payments: {
        include: { receivedBy: true },
        orderBy: { paymentDate: "desc" },
      },
      hospital: true,
    },
  });

  if (!invoice) notFound();

  const balance = Math.max(0, invoice.totalAmount - invoice.paidAmount);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Action Header (Hidden during print) */}
      <div className="no-print flex items-center justify-between">
        <Link
          href="/billing"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Invoices
        </Link>

        {/* Trigger browser native print dialogue */}
        <Link
          href="javascript:window.print()"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 text-white hover:bg-navy-800 text-xs font-bold shadow-sm"
        >
          <Printer className="h-4 w-4" /> Print / Save as PDF
        </Link>
      </div>

      {/* Official Tax Invoice Container */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-10 shadow-sm space-y-8 print:p-0 print:border-none print:shadow-none">
        {/* Hospital Header & Letterhead */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-navy-900 text-white flex items-center justify-center font-bold">
                <HeartPulse className="h-4 w-4 text-teal-400" />
              </div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight">
                {invoice.hospital.name}
              </h1>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              {invoice.hospital.address}, {invoice.hospital.city}, {invoice.hospital.state} - {invoice.hospital.postalCode}
            </p>
            <p className="text-xs text-slate-500 font-mono">
              Phone: {invoice.hospital.phone} • Email: {invoice.hospital.email}
            </p>
          </div>

          <div className="text-left sm:text-right space-y-1">
            <span className="text-xs font-bold tracking-widest uppercase text-navy-900 bg-slate-100 px-2.5 py-1 rounded inline-block">
              Hospital Tax Invoice
            </span>
            <p className="text-base font-bold text-slate-900 font-mono mt-1">
              {invoice.invoiceNumber}
            </p>
            <p className="text-xs text-slate-500 font-mono">
              Date: {formatDate(invoice.issueDate)}
            </p>
            <p className="text-xs text-slate-500 font-mono">
              Due Date: {formatDate(invoice.dueDate)}
            </p>
          </div>
        </div>

        {/* Patient & Billing Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="space-y-1">
            <span className="font-bold text-slate-400 uppercase text-[10px] tracking-wider block">Billed To (Patient)</span>
            <p className="text-sm font-bold text-slate-900">
              {invoice.patient.firstName} {invoice.patient.lastName}
            </p>
            <p className="font-mono text-slate-600">Patient ID: {invoice.patient.patientNumber}</p>
            <p className="text-slate-600">Phone: {invoice.patient.phone}</p>
            {invoice.patient.address && <p className="text-slate-600">{invoice.patient.address}</p>}
          </div>

          <div className="space-y-1 text-left sm:text-right">
            <span className="font-bold text-slate-400 uppercase text-[10px] tracking-wider block">Admission / Service Context</span>
            {invoice.admission ? (
              <>
                <p className="font-bold text-slate-900">
                  Admission #{invoice.admission.admissionNumber}
                </p>
                <p className="text-slate-600">
                  Bed: {invoice.admission.bed?.bedNumber} ({invoice.admission.bed?.ward?.name})
                </p>
                <p className="text-slate-600">
                  Attending: Dr. {invoice.admission.doctor?.user?.name}
                </p>
              </>
            ) : (
              <p className="text-slate-600">Outpatient Consultation & Pharmacy Dispense</p>
            )}
            <div className="pt-1">
              <span
                className={`inline-flex px-2 py-0.5 rounded text-[11px] font-bold ${
                  invoice.status === "PAID"
                    ? "bg-emerald-100 text-emerald-800"
                    : invoice.status === "PARTIALLY_PAID"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                STATUS: {invoice.status.replace("_", " ")}
              </span>
            </div>
          </div>
        </div>

        {/* Itemized Line Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b-2 border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                <th className="py-2.5 px-3">#</th>
                <th className="py-2.5 px-3">Service / Drug Description</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3 text-center">Qty</th>
                <th className="py-2.5 px-3 text-right">Unit Price</th>
                <th className="py-2.5 px-3 text-right">Amount (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoice.items.map((item, idx) => (
                <tr key={item.id} className="text-slate-800">
                  <td className="py-3 px-3 font-mono text-slate-400">{idx + 1}</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">{item.description}</td>
                  <td className="py-3 px-3 text-slate-500 capitalize">{item.itemType.toLowerCase()}</td>
                  <td className="py-3 px-3 text-center font-mono">{item.quantity}</td>
                  <td className="py-3 px-3 text-right font-mono">{formatCurrency(item.unitPrice)}</td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                    {formatCurrency(item.totalPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Financial Aggregation & Totals */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pt-4 border-t border-slate-200">
          <div className="w-full sm:w-1/2 space-y-2 text-xs">
            <span className="font-bold text-slate-400 uppercase text-[10px] tracking-wider block">Payment & Receipt Ledger</span>
            {invoice.payments.length === 0 ? (
              <p className="text-slate-400 italic">No payments recorded against this invoice yet.</p>
            ) : (
              <div className="space-y-1.5 divide-y divide-slate-100">
                {invoice.payments.map((p) => (
                  <div key={p.id} className="pt-1.5 flex items-center justify-between text-[11px]">
                    <div>
                      <span className="font-bold text-slate-800 font-mono">{p.paymentMethod}</span>
                      <span className="text-slate-500 font-mono ml-2">({p.receiptNumber})</span>
                    </div>
                    <span className="font-mono font-bold text-emerald-700">{formatCurrency(p.amount)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="w-full sm:w-64 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span>Subtotal:</span>
              <span className="font-mono font-semibold text-slate-900">{formatCurrency(invoice.subtotal)}</span>
            </div>
            {invoice.discount > 0 && (
              <div className="flex items-center justify-between text-emerald-700">
                <span>Discount / Concession:</span>
                <span className="font-mono font-semibold">-{formatCurrency(invoice.discount)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-slate-600">
              <span>Hospital Healthcare Tax / Cess:</span>
              <span className="font-mono font-semibold text-slate-900">{formatCurrency(invoice.tax)}</span>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-sm font-bold text-slate-900">
              <span>Total Payable:</span>
              <span className="font-mono text-base text-navy-950">{formatCurrency(invoice.totalAmount)}</span>
            </div>

            <div className="flex items-center justify-between text-xs text-emerald-700 font-bold">
              <span>Total Paid:</span>
              <span className="font-mono">{formatCurrency(invoice.paidAmount)}</span>
            </div>

            <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-rose-700">
              <span>Remaining Balance:</span>
              <span className="font-mono text-sm">{formatCurrency(balance)}</span>
            </div>
          </div>
        </div>

        {/* Footer & Signature */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-end justify-between gap-6 text-xs text-slate-500">
          <div>
            <p className="font-semibold text-slate-700">Terms & Conditions:</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Computer-generated official statement. Valid for medical reimbursement and insurance claims.
            </p>
          </div>

          <div className="text-center w-48 border-t border-slate-300 pt-2 space-y-0.5">
            <p className="font-bold text-slate-800 text-xs">Authorized Cashier</p>
            <p className="text-[10px] text-slate-400">Revenue Cycle Accounts</p>
          </div>
        </div>
      </div>
    </div>
  );
}
