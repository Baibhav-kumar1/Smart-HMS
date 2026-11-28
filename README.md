# 🏥 Smart Hospital Management System (HMS)

> **Next-Generation, Multi-Role, Intelligent Healthcare SaaS Platform**  
> Available in two synchronized editions:
> 1. **⚡ Full-Stack Edition**: Next.js 15, TypeScript, Supabase Cloud PostgreSQL, Prisma ORM, and Razorpay & Clerk Webhooks.
> 2. **🌐 Pure HTML5 + Tailwind CSS + Bootstrap 5 Edition**: 100% Zero-Server, 1:1 pixel-perfect replica of the Next.js frontend, runs offline by double-clicking in any browser with client-side LocalStorage persistence!

[![Live Vercel App](https://img.shields.io/badge/🚀%20Live%20App-smart--hms--five.vercel.app-0284c7?style=for-the-badge&logo=vercel&logoColor=white)](https://smart-hms-five.vercel.app/html/index.html)
[![GitHub Pages HTML Edition](https://img.shields.io/badge/🌐%20GitHub%20Pages-Live%20HTML%20Edition-059669?style=for-the-badge&logo=github&logoColor=white)](https://baibhav-kumar1.github.io/Smart-HMS/)
[![Download PDF Guide](https://img.shields.io/badge/📄%20PDF%20Implementation%20Guide-Download%20PDF-dc2626?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](https://smart-hms-five.vercel.app/Smart_HMS_Implementation_Guide.pdf)
[![Open Localhost](https://img.shields.io/badge/⚡%20Open%20Localhost-http%3A%2F%2Flocalhost%3A3000%2Fhtml%2Findex.html-0d9488?style=for-the-badge&logo=googlechrome&logoColor=white)](http://localhost:3000/html/index.html)

---

## ⚡ Quick Access Links

| 🔗 Portal / Edition | Direct Link | Description |
|:---|:---|:---|
| 💻 **Localhost HTML Portal** | [http://localhost:3000/html/index.html](http://localhost:3000/html/index.html) | Local dev environment running on port 3000 |
| 🌐 **Live GitHub Pages (HTML Edition)** | [https://baibhav-kumar1.github.io/Smart-HMS/](https://baibhav-kumar1.github.io/Smart-HMS/) | 100% Pixel-perfect pure HTML edition deployed on GitHub Pages |
| 🚀 **Live Production App (Vercel)** | [https://smart-hms-five.vercel.app/html/index.html](https://smart-hms-five.vercel.app/html/index.html) | Live multi-tenant deployment hosted on Vercel |
| 📄 **Implementation Report (PDF)** | [Download PDF Guide](https://smart-hms-five.vercel.app/Smart_HMS_Implementation_Guide.pdf) | 4-page complete system architectural report |
| 📁 **Double-Click HTML Launcher** | `open_html.command` | Double-click to launch HTML app directly in Safari/Chrome |

---

## 🌐 Pure HTML5 + Tailwind CSS + Bootstrap 5 Edition (1:1 Pixel-Perfect Parity)

If you don't want to install Node.js or run terminal commands, you can run the entire hospital application directly in your browser with **100% visual and functional identity to the Next.js React frontend**:

* **Double click on your computer**: Double click [`open_html.command`](open_html.command) or [`html/index.html`](html/index.html).
* **Live on GitHub Pages**: Open [https://baibhav-kumar1.github.io/Smart-HMS/](https://baibhav-kumar1.github.io/Smart-HMS/).
* **All 10 Standalone HTML Pages**:

| Page | Localhost Link | Features & Parity |
| :--- | :--- | :--- |
| **Executive Dashboard** | [`/html/index.html`](http://localhost:3000/html/index.html) | 10 KPI stat cards, dual area gradient chart, ward occupancy bar chart, appointments queue |
| **Ward & Bed Matrix** | [`/html/beds.html`](http://localhost:3000/html/beds.html) | Interactive ICU/Private/General beds with live status toggling and admission modal |
| **Billing & Invoices** | [`/html/billing.html`](http://localhost:3000/html/billing.html) | Zero-KYC Razorpay simulator (UPI QR, Test Card, NetBanking) with instant balance recalculation |
| **Emergency & Trauma** | [`/html/emergency.html`](http://localhost:3000/html/emergency.html) | Level-1 Trauma command banner, Red/Yellow/Green triage badges, rapid admission |
| **Pharmacy & Stocks** | [`/html/pharmacy.html`](http://localhost:3000/html/pharmacy.html) | Stock inventory, expiry alerts, and interactive medicine dispensing |
| **Diagnostic Laboratory**| [`/html/laboratory.html`](http://localhost:3000/html/laboratory.html) | Test order queue, specimen collection status, and pathologist approval modal |
| **Patients Registry** | [`/html/patients.html`](http://localhost:3000/html/patients.html) | MRN search, department filters, and patient registration |
| **Doctors Directory** | [`/html/doctors.html`](http://localhost:3000/html/doctors.html) | Specialist doctor cards, OPD consultation fees, qualifications, and duty rosters |
| **Tenant & Role Sign-In**| [`/html/sign-in.html`](http://localhost:3000/html/sign-in.html) | 2-column hospital tenant selector and 1-click role switcher |

* **Features included**:
  * 🏥 **Multi-Hospital Tenancy**: Switch between Apex Delhi, Metro Mumbai, and LifeLine Bengaluru or provision a new branch in 1 click.
  * 🛏️ **Bed Matrix**: Real-time status toggling (Available, Occupied, Maintenance, Reserved) with patient admission.
  * 💳 **Zero-KYC Razorpay Simulator**: Interactive UPI QR code, test VISA card, and net banking checkout without needing PAN or KYC.
  * 💊 **Pharmacy Inventory**: Medicine batches, expiry tracking, and real-time stock dispensing.
  * 🚨 **Emergency Triage**: Code Blue command center with sound alert simulation.
  * 💾 **LocalStorage Engine**: All data changes, admissions, and payments are saved permanently in your browser (`smart_hms_enterprise_db`).

---

## ⚡ Direct Localhost Links

| 🔗 Portal / Feature | Direct Localhost Link | Description |
|:---|:---|:---|
| 🏠 **Smart HMS Home** | [http://localhost:3000/html/index.html](http://localhost:3000/html/index.html) | Landing page & direct role access |
| 🏥 **Multi-Hospital Sign-In** | [http://localhost:3000/html/sign-in.html](http://localhost:3000/html/sign-in.html) | Select hospital branch & sign in with role |
| 📊 **Clinical Dashboards** | [http://localhost:3000/html/dashboard.html](http://localhost:3000/html/dashboard.html) | Active role dashboard (Admin, Doctor, Nurse, etc.) |
| 👥 **Patients Directory & EMR** | [http://localhost:3000/html/patients.html](http://localhost:3000/html/patients.html) | Real-time electronic medical records & history |
| 🛏️ **Beds & Ward Matrix** | [http://localhost:3000/html/beds.html](http://localhost:3000/html/beds.html) | Bed occupancy, admissions & discharges |
| 💊 **Pharmacy Inventory** | [http://localhost:3000/html/pharmacy.html](http://localhost:3000/html/pharmacy.html) | Medicine stock, batches & dispensing |
| 🔬 **Pathology & Lab Diagnostics** | [http://localhost:3000/html/laboratory.html](http://localhost:3000/html/laboratory.html) | Diagnostics, investigations & test reports |
| 💳 **Billing & Invoices** | [http://localhost:3000/html/billing.html](http://localhost:3000/html/billing.html) | Itemized patient bills & Zero-KYC Razorpay |
| 🚨 **Emergency & Triage** | [http://localhost:3000/html/emergency.html](http://localhost:3000/html/emergency.html) | Code blue, triage levels & acute admissions |
| 🩺 **Doctors Directory** | [http://localhost:3000/html/doctors.html](http://localhost:3000/html/doctors.html) | Specialist staff & OPD consultation fees |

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
| **Standalone Edition** | **Pure HTML5**, **Tailwind CSS**, **Bootstrap 5**, **Vanilla JS** |
| **Styling & Design System** | **Tailwind CSS**, Custom Healthcare Design Tokens (Navy `#0f2b48`, Teal `#0d9488`, Clean slate surfaces) |
| **Icons & Visuals** | **Lucide Icons** |
| **Data Visualization & BI** | **Recharts** (React) & **Chart.js** (Pure HTML) |
| **Authentication & RBAC** | **Clerk Authentication** (`@clerk/nextjs`) + Server-Side RBAC + Zero-Friction 1-Click Role Switcher |
| **Database & ORM** | **Supabase PostgreSQL** / **Prisma ORM** (~30 Normalized Models) / **LocalStorage Engine** |
| **Form Validation** | React Hook Form, **Zod** |
| **Payments** | **Razorpay India** + Interactive Zero-KYC Razorpay Simulator (UPI QR, Cards, NetBanking) |
| **Print & Reports** | Native PDF/Print stylesheets for Invoices, Lab Reports, and Patient Summaries |

---

## 🚀 Quick Start & Local Development

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/Baibhav-kumar1/Smart-HMS.git
cd Smart-HMS
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Default database connection uses Cloud Supabase PostgreSQL:
```env
DATABASE_URL="postgresql://postgres.[ref]:[password]@aws-0-ap-south-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
```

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

Open **`http://localhost:3000`** or **`http://localhost:3000/html/index.html`** in your browser.

---

## 🔐 Dual-Mode Authentication & Role Testing

To make evaluation frictionless, Smart HMS supports two concurrent authentication modes:

1. **Production Clerk Auth**: When valid Clerk API keys are provided in `.env`, the system integrates directly with Clerk SSO, Social Logins, and session tokens.
2. **Instant Role Switcher (Zero-Setup Preview)**: Click the **Role Badge** on the top navigation bar or use the role switcher on the sign-in page to switch personas on the fly:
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
