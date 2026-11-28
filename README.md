# 🏥 Smart Hospital Management System (HMS)

> **Modern, Multi-Role, Intelligent Healthcare Platform**  
> **100% Pure HTML5 + Tailwind CSS + Bootstrap 5 + Vanilla JavaScript Edition**  
> Zero-Server, 100% offline-capable, runs by simply opening in any browser with instant client-side LocalStorage persistence!

[![GitHub Pages Live](https://img.shields.io/badge/🌐%20GitHub%20Pages-Live%20App-059669?style=for-the-badge&logo=github&logoColor=white)](https://baibhav-kumar1.github.io/Smart-HMS/)
[![Download PDF Guide](https://img.shields.io/badge/📄%20PDF%20Implementation%20Guide-Download%20PDF-dc2626?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](https://smart-hms-five.vercel.app/Smart_HMS_Implementation_Guide.pdf)
[![Open Localhost](https://img.shields.io/badge/⚡%20Open%20Localhost-http%3A%2F%2Flocalhost%3A3000-0d9488?style=for-the-badge&logo=googlechrome&logoColor=white)](http://localhost:3000)

---

## ⚡ Live & Local Portals

| 🔗 Portal / View | Link | Description |
|:---|:---|:---|
| 🌐 **Live GitHub Pages** | [https://baibhav-kumar1.github.io/Smart-HMS/](https://baibhav-kumar1.github.io/Smart-HMS/) | Pure HTML edition live in cloud |
| 💻 **Localhost Portal** | [http://localhost:3000](http://localhost:3000) | Local static server running on port 3000 |
| 📁 **Double-Click Launcher** | [`open_html.command`](open_html.command) | Open directly in browser without any server |
| 📄 **System Guide (PDF)** | [Download PDF](Smart_HMS_Implementation_Guide.pdf) | Complete system architectural report |

---

## 🎭 7 Interactive Personas (Reactive UI Switcher)

Switch personas dynamically from the top navigation dropdown with **zero page reloads**. Each role immediately receives its dedicated dashboard telemetry and permitted views:

| Persona | Name & Role | Dedicated Telemetry & Workflows |
|:---|:---|:---|
| 👑 **Hospital Admin** | **Dr. Vikram Malhotra** *(Chief Admin)* | 10 KPI stat cards, Area chart (Census vs Revenue), Bed Occupancy bar chart, Audit Trail |
| 🩺 **Attending Doctor** | **Dr. Rajesh Iyer** *(Senior Neurosurgeon)* | Patient consultation queue, vitals reviews, OPD consultation desk |
| 👩‍⚕️ **Triage Nurse** | **Nurse Sunita K** *(ICU Incharge)* | Ward occupancy meters, ICU capacity tracking, 1-click vitals recording |
| 💊 **Chief Pharmacist** | **Ramesh Patel** *(Formulary Lead)* | Low stock alerts, drug batches, instant medicine dispense with auto-deduction |
| 🔬 **Lab Pathologist** | **Anita Joseph** *(Senior Pathologist)* | Pathology analyzer queue, test investigations, specimen approval |
| 💰 **Billing Cashier** | **Sanjay Singhal** *(Accounts Lead)* | Cashier ledger, outstanding bills, interactive Zero-KYC Razorpay simulator |
| 👤 **Patient Portal** | **Rohit Deshmukh** *(Admitted Patient)* | Digital prescriptions, lab results, discharge billing and UPI settlement |

---

## 📂 Pure HTML Standalone Pages

Every module is built with clean HTML5, Tailwind CSS, and Vanilla JavaScript:

| Page | File | Key Features |
|:---|:---|:---|
| 📊 **Dashboard** | [`index.html`](index.html) | Reactive persona switcher, Chart.js graphs, 10 executive KPI cards |
| 👥 **Patients** | [`patients.html`](patients.html) | Patient registry, search by MRN/phone, new patient registration modal |
| 🛏️ **Beds Matrix** | [`beds.html`](beds.html) | Ward & bed matrix, real-time status toggling, patient admission modal |
| 💊 **Pharmacy** | [`pharmacy.html`](pharmacy.html) | Drug formulary, stock inventory, low-stock alerts, 1-click dispensing |
| 🔬 **Laboratory** | [`laboratory.html`](laboratory.html) | Diagnostic test orders, result recording, pathologist sign-off |
| 💳 **Billing** | [`billing.html`](billing.html) | Invoices list, partial payments, Zero-KYC Razorpay simulator modal (UPI / Card) |
| 🚨 **Emergency** | [`emergency.html`](emergency.html) | Level-1 Trauma command center, triage priority codes (Red/Yellow/Green) |
| 🩺 **Doctors** | [`doctors.html`](doctors.html) | Specialist doctor directory, consultation fees, duty schedules |
| ⚙️ **Settings** | [`settings.html`](settings.html) | Hospital tenant configuration, compliance indicators, immutable audit logs |
| 🔐 **Sign In** | [`sign-in.html`](sign-in.html) | Hospital branch selector and 1-click persona launcher |

---

## 🛠️ Technology Stack

* **Markup**: Semantic HTML5
* **CSS Frameworks**: Tailwind CSS (via CDN) + Bootstrap 5 utilities
* **Icons**: Lucide Icons
* **Charts & BI**: Chart.js (Area charts & Horizontal Bar charts)
* **Data Storage**: Client-side LocalStorage relational database (`smart_hms_enterprise_db`)
* **Zero Dependencies**: No Node.js or build tools required to run!

---

## 🚀 Running the Project

### Option A: Double-Click (Offline)
Simply double-click [`index.html`](index.html) or run [`open_html.command`](open_html.command) on Mac.

### Option B: Local Python HTTP Server
```bash
python3 -m http.server 3000
```
Then visit **`http://localhost:3000`** in your browser.
