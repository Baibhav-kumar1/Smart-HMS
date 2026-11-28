# 🏥 Smart Hospital Management System (HMS)

> **Next-Generation, Multi-Role, Intelligent Healthcare SaaS Platform**  
> Available in two complete editions:
> 1. **⚡ Full-Stack Edition**: Next.js 15, TypeScript, Supabase Cloud PostgreSQL, Prisma ORM, and Razorpay & Clerk Webhooks.
> 2. **🌐 Pure HTML5 + Bootstrap 5 Standalone Edition**: 100% Zero-Server, runs offline by double-clicking in any browser with client-side LocalStorage persistence!

[![Live Vercel App](https://img.shields.io/badge/🚀%20Live%20App-smart--hms--five.vercel.app-0284c7?style=for-the-badge&logo=vercel&logoColor=white)](https://smart-hms-five.vercel.app)
[![Pure HTML Edition](https://img.shields.io/badge/🌐%20Pure%20HTML%20Edition-Launch%20in%20Browser-059669?style=for-the-badge&logo=html5&logoColor=white)](https://smart-hms-five.vercel.app/html/index.html)
[![Download PDF Guide](https://img.shields.io/badge/📄%20PDF%20Implementation%20Guide-Download%20PDF-dc2626?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](https://smart-hms-five.vercel.app/Smart_HMS_Implementation_Guide.pdf)
[![Open Localhost](https://img.shields.io/badge/⚡%20Open%20Localhost-http%3A%2F%2Flocalhost%3A3000-0d9488?style=for-the-badge&logo=googlechrome&logoColor=white)](http://localhost:3000)

---

## ⚡ Quick Access Links

| 🔗 Portal / Edition | Direct Link | Description |
|:---|:---|:---|
| 🚀 **Live Production App** | [https://smart-hms-five.vercel.app](https://smart-hms-five.vercel.app) | Live multi-tenant deployment hosted on Vercel |
| 🌐 **Pure HTML Standalone Edition** | [https://smart-hms-five.vercel.app/html/index.html](https://smart-hms-five.vercel.app/html/index.html) | Zero-server HTML5 + Bootstrap 5 edition |
| 📄 **Implementation Report (PDF)** | [Download PDF Guide](https://smart-hms-five.vercel.app/Smart_HMS_Implementation_Guide.pdf) | 4-page complete system architectural report |
| 💻 **Localhost Server** | [http://localhost:3000](http://localhost:3000) | Local dev environment running on port 3000 |
| 📁 **Double-Click HTML Launcher** | `open_html.command` | Double-click to launch HTML app directly in Safari/Chrome |

---

## 🌐 Pure HTML5 + Bootstrap 5 Edition (Zero-Server Setup)

If you don't want to install Node.js or run terminal commands, you can run the entire hospital application directly in your browser:
* **Double click on your computer**: Double click [`open_html.command`](open_html.command) or [`html/index.html`](html/index.html).
* **Live in browser**: Open [`/html/index.html`](https://smart-hms-five.vercel.app/html/index.html).
* **Features included**:
  * 🏥 **Multi-Hospital Tenancy**: Switch between Apex Delhi, Metro Mumbai, and LifeLine Bengaluru or provision a new branch in 1 click.
  * 🛏️ **Bed Matrix**: Real-time status toggling (Available, Occupied, Maintenance, Reserved) with patient admission.
  * 💳 **Zero-KYC Razorpay Simulator**: Interactive UPI QR code, test VISA card, and net banking checkout without needing PAN or KYC.
  * 💊 **Pharmacy Inventory**: Medicine batches, expiry tracking, and real-time stock dispensing.
  * 🚨 **Emergency Triage**: Code Blue command center with sound alert simulation.
  * 💾 **LocalStorage Engine**: All data changes, admissions, and payments are saved permanently in your browser.

---

## ⚡ Direct Localhost Full-Stack Links

| 🔗 Portal / Feature | Direct Localhost Link | Description |
|:---|:---|:---|
| 🏠 **Smart HMS Home** | [http://localhost:3000](http://localhost:3000) | Landing page & direct role access |
| 🏥 **Multi-Hospital Sign-In** | [http://localhost:3000/sign-in](http://localhost:3000/sign-in) | Select hospital branch & sign in with role or Clerk |
| ✍️ **Hospital Registration / Join** | [http://localhost:3000/sign-up](http://localhost:3000/sign-up) | Onboard new hospital facility or join as staff/patient |
| 📊 **Clinical Dashboards** | [http://localhost:3000/dashboard](http://localhost:3000/dashboard) | Active role dashboard (Admin, Doctor, Nurse, etc.) |
| 👥 **Patients Directory & EMR** | [http://localhost:3000/patients](http://localhost:3000/patients) | Real-time electronic medical records & history |
| 🛏️ **Beds & Ward Matrix** | [http://localhost:3000/beds](http://localhost:3000/beds) | Bed occupancy, admissions & discharges |
| 💊 **Pharmacy Inventory** | [http://localhost:3000/pharmacy](http://localhost:3000/pharmacy) | Medicine stock, batches & dispensing |
| 🔬 **Pathology & Lab Diagnostics** | [http://localhost:3000/laboratory](http://localhost:3000/laboratory) | Diagnostics, investigations & test reports |
| 💳 **Billing & Invoices** | [http://localhost:3000/billing](http://localhost:3000/billing) | Itemized patient bills & payments |
| 🚨 **Emergency & Triage** | [http://localhost:3000/emergency](http://localhost:3000/emergency) | Code blue, triage levels & acute admissions |

---

## 🌟 Executive Overview

Smart Hospital Management System (HMS) is a centralized, production-grade web application automating hospital operations across clinical departments, inpatient wards, intensive care, pharmacy inventory, laboratory diagnostics, and financial cash flow.

The platform provides a distinct, tailored user experience for **9 distinct hospital roles**:
1. **👑 Super Admin**: Multi-hospital oversight, tenant management, and system auditing.
2. **🏥 Hospital Admin**: Executive KPIs, department load, staffing, and bed capacity.
3. **🩺 Doctor**: Clinical EMR consultation, vitals charting, ICD diagnosis, digital prescriptions, and lab orders.
4. **👩‍⚕️ Nurse**: Inpatient bed monitoring, ward admissions, and vitals recording protocols.
5. **📋 Receptionist**: Walk-in patient intake, OPD token generation, doctor scheduling, and bed lookup.
6. **💊 Pharmacist**: Medicine dispensing with atomic inventory stock reduction, low-stock reorder warnings, and expiry tracking.
7. **🔬 Laboratory Technician**: Specimen barcoding, biochemical analyzer tracking, normal/abnormal flagging, and pathologist report sign-off.
8. **💰 Accountant**: Invoicing, cashier receipt generation, partial payment tracking, and financial reconciliation.
9. **👤 Patient**: Personal health portal, medical timeline, active medications, test results download, and billing receipts.

---

## 🏗️ Architecture & Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | **Next.js 15 (App Router)**, React 19, TypeScript |
| **Styling & Design System** | **Tailwind CSS**, Custom Healthcare Design Tokens (Navy `#0f2b48`, Teal `#0d9488`, Clean slate surfaces) |
| **Icons & Visuals** | **Lucide Icons** |
| **Data Visualization & BI** | **Recharts** (Area charts, Bar charts, Pie charts) |
| **Authentication & RBAC** | **Clerk Authentication** (`@clerk/nextjs`) + Server-Side RBAC + Zero-Friction 1-Click Role Switcher |
| **Database & ORM** | **PostgreSQL** (Production) / **SQLite** (Local zero-setup), **Prisma ORM** (~30 Normalized Relational Models) |
| **Form Validation** | React Hook Form, **Zod** |
| **Payments** | Modular payment gateway architecture supporting **Razorpay India**, UPI, Cash, Cards |
| **Print & Reports** | Native PDF/Print stylesheets for Invoices, Lab Reports, and Patient Summaries |

---

## 🚀 Quick Start & Local Development

### 1. Clone & Install Dependencies

```bash
cd smart-hms
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Default local database connection:
```env
DATABASE_URL="file:./dev.db"
```
*(For production PostgreSQL, simply change `DATABASE_URL="postgresql://user:password@localhost:5432/smarthms?schema=public"`)*

### 3. Initialize Database & Seed Clinical Data

Run Prisma schema synchronization and the realistic seed script:
```bash
npm run prisma:push
npm run prisma:seed
```

This populates:
- **Apex International Super Specialty Hospital** (Root Tenant)
- **12 Specialty Departments** (Cardiology, Neurology, Emergency, Pediatrics, Surgery, Orthopedics, etc.)
- **9 Role Personas** with active profiles
- **8+ Realistic Patients** with blood groups, allergies, and chronic conditions
- **32 Hospital Beds** across ICU, Emergency, General, and Private Wards
- **12 Pharmacy Medicines & Batches** with real-time stock levels and low-stock alerts
- **8 Diagnostic Tests** with normal reference ranges
- Today's OPD appointments, Inpatient Admissions, EMR Records, Prescriptions, and Invoices

### 4. Start the Application

```bash
npm run dev
# Or for optimized production server:
npm run build && npm run start -p 3000
```

Open **`http://localhost:3000`** in your browser.

---

## 🔐 Dual-Mode Authentication & Role Testing

To make evaluation frictionless, Smart HMS supports two concurrent authentication modes:

1. **Production Clerk Auth**: When valid Clerk API keys (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`) are provided in `.env`, the system integrates directly with Clerk SSO, Social Logins, and session tokens.
2. **Instant Role Switcher (Zero-Setup Preview)**: When evaluating locally without needing 9 separate Clerk email accounts, click the **Role Badge** on the top navigation bar to switch personas on the fly:
   - 🏥 **Hospital Admin** (`admin@smarthms.local`)
   - 🩺 **Doctor** (`doctor@smarthms.local`)
   - 👩‍⚕️ **Nurse** (`nurse@smarthms.local`)
   - 📋 **Receptionist** (`receptionist@smarthms.local`)
   - 💊 **Pharmacist** (`pharmacist@smarthms.local`)
   - 🔬 **Lab Technician** (`lab@smarthms.local`)
   - 💰 **Accountant** (`accountant@smarthms.local`)
   - 👤 **Patient** (`patient@smarthms.local`)
   - 👑 **Super Admin** (`superadmin@smarthms.local`)

---

## 🔄 Core Automated Workflows

1. **Double-Booking Prevention**: When scheduling an appointment, the engine validates the doctor's calendar. Conflicting slots return HTTP 409 and prompt the user to choose another available time.
2. **Atomic Bed Allocation**: Admitting a patient checks if the bed is `AVAILABLE`. Upon admission, the bed atomically transitions to `OCCUPIED`. When the patient is discharged, the bed is released back to `AVAILABLE`.
3. **Pharmacy Dispensing & Reorder Alerts**: Dispensing medicine validates stock sufficiency and expiry date. Quantity is decremented in a database transaction. If inventory falls below `reorderLevel`, a system notification is triggered automatically.
4. **Diagnostic Reports**: When a pathologist approves a lab report, notifications are automatically dispatched to the attending physician and patient.
5. **Cashier Billing & Receipts**: Every consultation, bed night, test, and dispensed drug is synchronized to the invoice ledger. Collecting partial or full payment generates a unique receipt number (`REC-YYYY-XXXX`).

---

## 📊 Database Schema Overview (~30 Models)

- **Hospital**: Tenant configuration, code, address, logo, currency.
- **User, Role, Permission**: Identity and server-side RBAC.
- **Department**: Clinical specialties and floor allocations.
- **Doctor & DoctorSchedule**: Availability windows and consultation fees.
- **Nurse & Staff**: Shifts, designations, and employee registries.
- **Patient**: Medical history, blood groups, allergies, emergency contacts.
- **Appointment**: Slot engine, tokens, and multi-step status workflows.
- **MedicalRecord, Diagnosis, Prescription, PrescriptionItem**: Comprehensive clinical EMR.
- **Medicine, PharmacyInventory, MedicineDispenseLog**: Batch tracking, expiry, and stock decrements.
- **LaboratoryTest, LabRequest, LabReport**: Diagnostic investigation board and reports.
- **Ward, Room, Bed, Admission, Discharge**: Inpatient bed matrix and discharge summaries.
- **Invoice, InvoiceItem, Payment**: Itemized billing and cash receipts.
- **Notification**: Centralized event alert center.
- **Attendance, Leave**: HR biometric logs and leave approvals.
- **AuditLog**: Immutable regulatory compliance trail.

---

## 🌐 API Reference

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/role` | `GET`, `POST` | Check active session or switch demo persona |
| `/api/dashboard/stats` | `GET` | Aggregated hospital KPIs, Recharts data, and schedules |
| `/api/patients` | `GET`, `POST` | Search patients or register new patient record |
| `/api/patients/[id]` | `GET`, `PUT` | Full clinical timeline and EMR history |
| `/api/doctors` | `GET` | Doctor directory and consultation rates |
| `/api/departments` | `GET` | 12 specialty departments and staffing stats |
| `/api/appointments` | `GET`, `POST`, `PATCH` | Book appointment, slot collision check, check-in |
| `/api/emr` | `GET`, `POST` | Clinical notes, vitals, ICD diagnoses, and prescriptions |
| `/api/beds` | `GET`, `POST`, `PATCH` | Bed matrix, inpatient admission, and bed discharge |
| `/api/pharmacy` | `GET`, `POST` | Medicine catalog and atomic drug dispensing |
| `/api/laboratory` | `GET`, `POST`, `PATCH` | Diagnostic test orders, result entry, and report approval |
| `/api/billing` | `GET`, `POST` | Generate invoice or collect cashier payment |
| `/api/emergency` | `GET`, `POST` | Trauma dashboard and rapid emergency intake |
| `/api/staff` | `GET`, `POST` | Personnel rosters, shifts, and attendance marking |
| `/api/notifications` | `GET`, `PATCH` | Centralized alert center and mark-as-read |
| `/api/audit-logs` | `GET` | Compliance audit log explorer |

---

## 🔒 Security & Data Privacy

- **Server-Side RBAC**: Every sensitive API endpoint enforces role checks (`requireRole(["DOCTOR", ...])`).
- **Patient Privacy**: Patient portal users can strictly access only their own medical records, prescriptions, and invoices.
- **Sanitized Inputs & Zod**: Form inputs are validated on both client and server.
- **Audit Trail**: High-risk clinical and financial operations write immutable audit logs with timestamps and actor IDs.
- **DPDP & Health Compliance**: Ready for Indian Digital Personal Data Protection Act (DPDP) and ABDM/ABHA integration standards.
