/**
 * Smart HMS - Core Browser Runtime & Data Engine
 * Pixel-perfect Tailwind & Lucide layout with Full Multi-Persona Reactive UI
 */

const HMS_PERSONAS = {
  HOSPITAL_ADMIN: {
    id: "HOSPITAL_ADMIN",
    label: "Hospital Admin",
    name: "Dr. Vikram Malhotra",
    roleTitle: "Chief Hospital Administrator",
    avatar: "V",
    avatarBg: "bg-navy-900 text-white",
    badgeClass: "bg-navy-100 text-navy-800 border-navy-200",
    icon: "shield",
    allowedNav: ["dashboard.html", "emergency.html", "patients.html", "beds.html", "pharmacy.html", "laboratory.html", "billing.html", "doctors.html", "settings.html", "sign-in.html"]
  },
  DOCTOR: {
    id: "DOCTOR",
    label: "Attending Doctor",
    name: "Dr. Rajesh Iyer",
    roleTitle: "Senior Consultant Neurosurgeon",
    avatar: "R",
    avatarBg: "bg-blue-600 text-white",
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
    icon: "stethoscope",
    allowedNav: ["dashboard.html", "patients.html", "beds.html", "laboratory.html", "pharmacy.html", "doctors.html", "sign-in.html"]
  },
  NURSE: {
    id: "NURSE",
    label: "Triage Nurse",
    name: "Nurse Sunita K",
    roleTitle: "ICU Nursing Station Incharge",
    avatar: "S",
    avatarBg: "bg-emerald-600 text-white",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: "bed-double",
    allowedNav: ["dashboard.html", "beds.html", "emergency.html", "patients.html", "sign-in.html"]
  },
  PHARMACIST: {
    id: "PHARMACIST",
    label: "Chief Pharmacist",
    name: "Ramesh Patel",
    roleTitle: "Chief Pharmacist & Formulary Manager",
    avatar: "P",
    avatarBg: "bg-amber-600 text-white",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
    icon: "pill",
    allowedNav: ["dashboard.html", "pharmacy.html", "patients.html", "sign-in.html"]
  },
  LAB_TECH: {
    id: "LAB_TECH",
    label: "Lab Pathologist",
    name: "Anita Joseph",
    roleTitle: "Senior Diagnostic Pathologist",
    avatar: "A",
    avatarBg: "bg-purple-600 text-white",
    badgeClass: "bg-purple-100 text-purple-800 border-purple-200",
    icon: "flask-conical",
    allowedNav: ["dashboard.html", "laboratory.html", "patients.html", "sign-in.html"]
  },
  CASHIER: {
    id: "CASHIER",
    label: "Billing Cashier",
    name: "Sanjay Singhal",
    roleTitle: "Accounts Cashier & Ledger Lead",
    avatar: "S",
    avatarBg: "bg-teal-600 text-white",
    badgeClass: "bg-teal-100 text-teal-800 border-teal-200",
    icon: "receipt",
    allowedNav: ["dashboard.html", "billing.html", "patients.html", "sign-in.html"]
  },
  PATIENT: {
    id: "PATIENT",
    label: "Patient Portal",
    name: "Rohit Deshmukh",
    roleTitle: "Admitted Patient (MRN-2026-001)",
    avatar: "R",
    avatarBg: "bg-rose-600 text-white",
    badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
    icon: "user",
    allowedNav: ["dashboard.html", "billing.html", "patients.html", "sign-in.html"]
  }
};

const HMS_DEFAULT_DATA = {
  activeHospitalId: "APEX-MAIN",
  activeRole: "HOSPITAL_ADMIN",
  hospitals: [
    {
      id: "APEX-MAIN",
      name: "Apex International Super Specialty Hospital",
      code: "APEX-MAIN",
      city: "New Delhi",
      state: "Delhi",
      address: "Plot 42, Health City Boulevard, Sector 18",
      phone: "+91 (011) 4988-7700",
      currency: "INR",
      symbol: "₹",
      totalBeds: 32,
      occupiedBeds: 6
    },
    {
      id: "METRO-01",
      name: "Metro Care Multi-Specialty Hospital",
      code: "METRO-01",
      city: "Mumbai",
      state: "Maharashtra",
      address: "Bandra Kurla Complex, Bandra East",
      phone: "+91 (022) 6755-4300",
      currency: "INR",
      symbol: "₹",
      totalBeds: 6,
      occupiedBeds: 1
    },
    {
      id: "LIFELINE-02",
      name: "LifeLine Children & Women Hospital",
      code: "LIFELINE-02",
      city: "Bengaluru",
      state: "Karnataka",
      address: "Indiranagar 100ft Road, Stage 2",
      phone: "+91 (080) 4122-8800",
      currency: "INR",
      symbol: "₹",
      totalBeds: 12,
      occupiedBeds: 2
    }
  ],
  doctors: [
    { id: "doc_1", hospitalId: "APEX-MAIN", name: "Dr. Vikram Malhotra", dept: "Cardiology", role: "Chief Cardiologist", fee: 1200, status: "ON_DUTY" },
    { id: "doc_2", hospitalId: "APEX-MAIN", name: "Dr. Ananya Sharma", dept: "Emergency Medicine", role: "Triage Specialist", fee: 900, status: "ON_DUTY" },
    { id: "doc_3", hospitalId: "APEX-MAIN", name: "Dr. Rajesh Iyer", dept: "Neurology", role: "Neurosurgeon", fee: 1500, status: "ON_CALL" },
    { id: "doc_4", hospitalId: "APEX-MAIN", name: "Dr. Priya Deshmukh", dept: "Pediatrics", role: "Consultant Pediatrician", fee: 800, status: "ON_DUTY" },
    { id: "doc_5", hospitalId: "METRO-01", name: "Dr. Rohan Varma", dept: "General Surgery", role: "Senior Surgeon", fee: 1100, status: "ON_DUTY" },
    { id: "doc_6", hospitalId: "LIFELINE-02", name: "Dr. Sunita Rao", dept: "Obstetrics & Gynecology", role: "Senior Obstetrician", fee: 1000, status: "ON_DUTY" }
  ],
  patients: [
    { id: "pat_1", mrn: "MRN-2026-001", hospitalId: "APEX-MAIN", name: "Rohit Deshmukh", age: 48, gender: "Male", phone: "+91 98201 12345", dept: "Cardiology", doctor: "Dr. Vikram Malhotra", admissionDate: "2026-11-25", bed: "ICU-A-01", status: "ADMITTED", triage: "RED", vitals: "BP 138/88 • HR 82 • SpO2 96%" },
    { id: "pat_2", mrn: "MRN-2026-002", hospitalId: "APEX-MAIN", name: "Meera Krishnan", age: 34, gender: "Female", phone: "+91 98450 67890", dept: "General Medicine", doctor: "Dr. Ananya Sharma", admissionDate: "2026-11-26", bed: "PRIV-101", status: "ADMITTED", triage: "YELLOW", vitals: "BP 120/80 • HR 74 • SpO2 99%" },
    { id: "pat_3", mrn: "MRN-2026-003", hospitalId: "APEX-MAIN", name: "Arjun Verma", age: 62, gender: "Male", phone: "+91 99100 45678", dept: "Neurology", doctor: "Dr. Rajesh Iyer", admissionDate: "2026-11-27", bed: "ICU-A-02", status: "ADMITTED", triage: "RED", vitals: "BP 145/92 • HR 88 • SpO2 94%" },
    { id: "pat_4", mrn: "MRN-2026-004", hospitalId: "APEX-MAIN", name: "Suman Roy", age: 29, gender: "Female", phone: "+91 98311 23456", dept: "Pediatrics", doctor: "Dr. Priya Deshmukh", admissionDate: "2026-11-28", bed: "GEN-204", status: "ADMITTED", triage: "GREEN", vitals: "BP 118/76 • HR 72 • SpO2 98%" },
    { id: "pat_5", mrn: "MRN-2026-005", hospitalId: "METRO-01", name: "Amitabh Sen", age: 55, gender: "Male", phone: "+91 98202 34567", dept: "General Surgery", doctor: "Dr. Rohan Varma", admissionDate: "2026-11-27", bed: "M-ICU-01", status: "ADMITTED", triage: "YELLOW", vitals: "BP 130/84 • HR 78 • SpO2 97%" }
  ],
  beds: [
    { id: "bed_1", hospitalId: "APEX-MAIN", code: "ICU-A-01", ward: "Intensive Care Unit (ICU)", room: "ICU-A", type: "CRITICAL_CARE", rate: 5000, status: "OCCUPIED", patient: "Rohit Deshmukh" },
    { id: "bed_2", hospitalId: "APEX-MAIN", code: "ICU-A-02", ward: "Intensive Care Unit (ICU)", room: "ICU-A", type: "CRITICAL_CARE", rate: 5000, status: "OCCUPIED", patient: "Arjun Verma" },
    { id: "bed_3", hospitalId: "APEX-MAIN", code: "ICU-A-03", ward: "Intensive Care Unit (ICU)", room: "ICU-A", type: "CRITICAL_CARE", rate: 5000, status: "AVAILABLE", patient: null },
    { id: "bed_4", hospitalId: "APEX-MAIN", code: "ICU-A-04", ward: "Intensive Care Unit (ICU)", room: "ICU-A", type: "CRITICAL_CARE", rate: 5000, status: "AVAILABLE", patient: null },
    { id: "bed_5", hospitalId: "APEX-MAIN", code: "PRIV-101", ward: "Deluxe Private Ward", room: "Suite 101", type: "PRIVATE", rate: 4000, status: "OCCUPIED", patient: "Meera Krishnan" },
    { id: "bed_6", hospitalId: "APEX-MAIN", code: "PRIV-102", ward: "Deluxe Private Ward", room: "Suite 102", type: "PRIVATE", rate: 4000, status: "AVAILABLE", patient: null },
    { id: "bed_7", hospitalId: "APEX-MAIN", code: "PRIV-103", ward: "Deluxe Private Ward", room: "Suite 103", type: "PRIVATE", rate: 4000, status: "RESERVED", patient: null },
    { id: "bed_8", hospitalId: "APEX-MAIN", code: "GEN-201", ward: "General Ward 2", room: "Ward B", type: "STANDARD", rate: 1500, status: "AVAILABLE", patient: null },
    { id: "bed_9", hospitalId: "APEX-MAIN", code: "GEN-202", ward: "General Ward 2", room: "Ward B", type: "STANDARD", rate: 1500, status: "AVAILABLE", patient: null },
    { id: "bed_10", hospitalId: "APEX-MAIN", code: "GEN-203", ward: "General Ward 2", room: "Ward B", type: "STANDARD", rate: 1500, status: "MAINTENANCE", patient: null },
    { id: "bed_11", hospitalId: "APEX-MAIN", code: "GEN-204", ward: "General Ward 2", room: "Ward B", type: "STANDARD", rate: 1500, status: "OCCUPIED", patient: "Suman Roy" },
    { id: "bed_12", hospitalId: "METRO-01", code: "M-ICU-01", ward: "Cardio-Thoracic ICU", room: "ICU-1", type: "CRITICAL_CARE", rate: 5500, status: "OCCUPIED", patient: "Amitabh Sen" },
    { id: "bed_13", hospitalId: "METRO-01", code: "M-ICU-02", ward: "Cardio-Thoracic ICU", room: "ICU-1", type: "CRITICAL_CARE", rate: 5500, status: "AVAILABLE", patient: null },
    { id: "bed_14", hospitalId: "METRO-01", code: "M-PVT-01", ward: "Executive Suites", room: "Suite A", type: "PRIVATE", rate: 4500, status: "AVAILABLE", patient: null }
  ],
  invoices: [
    { id: "inv_1", hospitalId: "APEX-MAIN", invoiceNumber: "INV-2026-0812", patientName: "Rohit Deshmukh", patientPhone: "+91 98201 12345", total: 18500, paid: 18500, status: "PAID", date: "2026-11-26", items: "ICU Charges (2 Days), ECG, Cardiac Diagnostics" },
    { id: "inv_2", hospitalId: "APEX-MAIN", invoiceNumber: "INV-2026-0813", patientName: "Meera Krishnan", patientPhone: "+91 98450 67890", total: 12400, paid: 4000, status: "PARTIALLY_PAID", date: "2026-11-27", items: "Private Deluxe Room (2 Days), IV Antibiotics, Blood Test" },
    { id: "inv_3", hospitalId: "APEX-MAIN", invoiceNumber: "INV-2026-0814", patientName: "Arjun Verma", patientPhone: "+91 99100 45678", total: 27500, paid: 0, status: "PENDING", date: "2026-11-28", items: "Emergency Triage, Brain MRI Scan, ICU Admission Deposit" },
    { id: "inv_4", hospitalId: "APEX-MAIN", invoiceNumber: "INV-2026-0815", patientName: "Suman Roy", patientPhone: "+91 98311 23456", total: 4200, paid: 0, status: "PENDING", date: "2026-11-28", items: "Pediatric Consultation, Nebulization, Pharmacy Stock" }
  ],
  pharmacy: [
    { id: "med_1", hospitalId: "APEX-MAIN", name: "Paracetamol 650mg (Dolo)", batch: "BATCH-2026-D1", stock: 1200, minStock: 200, unitPrice: 3.5, expiry: "2027-10-15", status: "IN_STOCK" },
    { id: "med_2", hospitalId: "APEX-MAIN", name: "Amoxicillin + Clavulanic Acid 625mg", batch: "BATCH-2026-A4", stock: 450, minStock: 100, unitPrice: 18.0, expiry: "2027-04-20", status: "IN_STOCK" },
    { id: "med_3", hospitalId: "APEX-MAIN", name: "Atorvastatin 20mg (Lipitor)", batch: "BATCH-2026-L9", stock: 85, minStock: 150, unitPrice: 12.0, expiry: "2026-12-30", status: "EXPIRING_SOON" },
    { id: "med_4", hospitalId: "APEX-MAIN", name: "Pantoprazole 40mg IV Injection", batch: "BATCH-2026-P2", stock: 25, minStock: 50, unitPrice: 45.0, expiry: "2027-08-10", status: "LOW_STOCK" },
    { id: "med_5", hospitalId: "APEX-MAIN", name: "Normal Saline (0.9% NaCl 500ml)", batch: "BATCH-2026-NS8", stock: 600, minStock: 100, unitPrice: 35.0, expiry: "2028-01-01", status: "IN_STOCK" }
  ],
  labTests: [
    { id: "lab_1", hospitalId: "APEX-MAIN", testName: "Complete Blood Count (CBC)", patient: "Meera Krishnan", doctor: "Dr. Ananya Sharma", date: "2026-11-28", status: "COMPLETED", result: "Normal (Hb: 13.2 g/dL, WBC: 7,500)" },
    { id: "lab_2", hospitalId: "APEX-MAIN", testName: "Lipid Profile & Serum Cholesterol", patient: "Rohit Deshmukh", doctor: "Dr. Vikram Malhotra", date: "2026-11-28", status: "PROCESSING", result: "Under Automated Chemistry Analyzer" },
    { id: "lab_3", hospitalId: "APEX-MAIN", testName: "Brain MRI Scan (3 Tesla High Resolution)", patient: "Arjun Verma", doctor: "Dr. Rajesh Iyer", date: "2026-11-28", status: "SAMPLE_COLLECTED", result: "Awaiting Radiologist Signing" }
  ],
  emergency: [
    { id: "em_1", hospitalId: "APEX-MAIN", patient: "Unknown Trauma Patient #4", priority: "RED", condition: "Acute Traumatic Brain Injury, Hypotension", doctor: "Dr. Ananya Sharma", bed: "ICU-A-01", time: "10 mins ago" },
    { id: "em_2", hospitalId: "APEX-MAIN", patient: "Rajeev Singhania", priority: "YELLOW", condition: "Severe Chest Pain, Angina Suspected", doctor: "Dr. Vikram Malhotra", bed: "TRIAGE-02", time: "25 mins ago" },
    { id: "em_3", hospitalId: "APEX-MAIN", patient: "Baby Aanya", priority: "GREEN", condition: "High Febrile Seizure Post-Fever", doctor: "Dr. Priya Deshmukh", bed: "PED-OBS-1", time: "40 mins ago" }
  ],
  doctorQueue: [
    { token: "#01", patient: "Rohit Deshmukh", ageGender: "48 / M", complaint: "Post-Infarct Follow-up & Chest Tightness", vitals: "BP 138/88 • HR 82", status: "IN_PROGRESS" },
    { token: "#02", patient: "Arjun Verma", ageGender: "62 / M", complaint: "Focal Neurological Deficit & Migraine", vitals: "BP 145/92 • HR 88", status: "WAITING" },
    { token: "#03", patient: "Meera Krishnan", ageGender: "34 / F", complaint: "Persistent Febrile Illness (Post-viral)", vitals: "BP 120/80 • HR 74", status: "WAITING" },
    { token: "#04", patient: "Suman Roy", ageGender: "29 / F", complaint: "Pediatric Nebulization Review", vitals: "BP 118/76 • HR 72", status: "COMPLETED" },
    { token: "#05", patient: "Kavita Rao", ageGender: "41 / F", complaint: "Post-Op Wound Inspection", vitals: "BP 122/82 • HR 70", status: "COMPLETED" }
  ]
};

window.HMS = {
  KEY: "smart_hms_enterprise_db",

  getData() {
    try {
      const stored = localStorage.getItem(this.KEY);
      if (!stored) {
        localStorage.setItem(this.KEY, JSON.stringify(HMS_DEFAULT_DATA));
        return JSON.parse(JSON.stringify(HMS_DEFAULT_DATA));
      }
      return JSON.parse(stored);
    } catch (e) {
      return HMS_DEFAULT_DATA;
    }
  },

  saveData(data) {
    localStorage.setItem(this.KEY, JSON.stringify(data));
  },

  getCurrentHospital() {
    const data = this.getData();
    return data.hospitals.find(h => h.id === data.activeHospitalId) || data.hospitals[0];
  },

  switchHospital(hospitalId) {
    const data = this.getData();
    data.activeHospitalId = hospitalId;
    this.saveData(data);
    window.location.reload();
  },

  getCurrentRole() {
    return this.getData().activeRole || "HOSPITAL_ADMIN";
  },

  getCurrentPersona(role = null) {
    const r = role || this.getCurrentRole();
    return HMS_PERSONAS[r] || HMS_PERSONAS.HOSPITAL_ADMIN;
  },

  switchRole(role) {
    const data = this.getData();
    data.activeRole = role;
    this.saveData(data);
    const persona = this.getCurrentPersona(role);

    // 1. Re-render layout (header, sidebar)
    this.renderLayout();

    // 2. If dashboard container is present, re-render dashboard dynamically!
    const dashboardArea = document.getElementById("dashboardContentArea");
    if (dashboardArea) {
      this.renderDashboard(role);
    } else {
      // If user switched persona from another subpage, redirect to dashboard so they see their persona
      window.location.href = "dashboard.html";
      return;
    }

    this.toast(`Persona switched to ${persona.label} (${persona.name})`, "success");
  },

  formatCurrency(val) {
    return "₹" + Number(val || 0).toLocaleString("en-IN");
  },

  getPatients() {
    const data = this.getData();
    return data.patients.filter(p => p.hospitalId === data.activeHospitalId);
  },

  addPatient(patient) {
    const data = this.getData();
    const newId = "pat_" + Date.now();
    const mrn = "MRN-2026-" + Math.floor(100 + Math.random() * 900);
    const newRecord = {
      id: newId,
      mrn,
      hospitalId: data.activeHospitalId,
      ...patient,
      admissionDate: new Date().toISOString().split("T")[0],
      status: "ADMITTED",
      vitals: "BP 120/80 • HR 76 • SpO2 98%"
    };
    data.patients.unshift(newRecord);
    if (patient.bed) {
      const b = data.beds.find(bed => bed.code === patient.bed && bed.hospitalId === data.activeHospitalId);
      if (b) {
        b.status = "OCCUPIED";
        b.patient = patient.name;
      }
    }
    this.saveData(data);
    return newRecord;
  },

  getBeds() {
    const data = this.getData();
    return data.beds.filter(b => b.hospitalId === data.activeHospitalId);
  },

  updateBedStatus(bedId, newStatus, patientName = null) {
    const data = this.getData();
    const bed = data.beds.find(b => b.id === bedId);
    if (bed) {
      bed.status = newStatus;
      if (newStatus !== "OCCUPIED") bed.patient = null;
      else if (patientName) bed.patient = patientName;
      this.saveData(data);
    }
  },

  getInvoices() {
    const data = this.getData();
    return data.invoices.filter(i => i.hospitalId === data.activeHospitalId);
  },

  recordPayment(invoiceId, payAmount, method, txnId) {
    const data = this.getData();
    const inv = data.invoices.find(i => i.id === invoiceId);
    if (inv) {
      inv.paid = Math.min(inv.total, Number(inv.paid) + Number(payAmount));
      if (inv.paid >= inv.total) inv.status = "PAID";
      else if (inv.paid > 0) inv.status = "PARTIALLY_PAID";
      this.saveData(data);
    }
  },

  getPharmacy() {
    const data = this.getData();
    return data.pharmacy.filter(m => m.hospitalId === data.activeHospitalId);
  },

  dispenseMedicine(medId, qty) {
    const data = this.getData();
    const med = data.pharmacy.find(m => m.id === medId);
    if (med) {
      med.stock = Math.max(0, med.stock - Number(qty));
      if (med.stock === 0) med.status = "OUT_OF_STOCK";
      else if (med.stock <= med.minStock) med.status = "LOW_STOCK";
      this.saveData(data);
    }
  },

  getDoctors() {
    const data = this.getData();
    return data.doctors.filter(d => d.hospitalId === data.activeHospitalId);
  },

  getLabTests() {
    const data = this.getData();
    return data.labTests.filter(l => l.hospitalId === data.activeHospitalId);
  },

  getEmergency() {
    const data = this.getData();
    return data.emergency.filter(e => e.hospitalId === data.activeHospitalId);
  },

  toast(message, type = "success") {
    const container = document.getElementById("toastContainer") || (() => {
      const div = document.createElement("div");
      div.id = "toastContainer";
      div.className = "fixed bottom-5 right-5 z-50 flex flex-col gap-2";
      document.body.appendChild(div);
      return div;
    })();

    const toastEl = document.createElement("div");
    const bgClass = type === "danger" ? "bg-rose-600 text-white" : "bg-navy-900 text-white";
    toastEl.className = `px-4 py-3 rounded-xl shadow-lg font-semibold text-xs flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 ${bgClass}`;
    toastEl.innerHTML = `
      <span>${message}</span>
      <button class="opacity-75 hover:opacity-100 text-sm ml-auto" onclick="this.parentElement.remove()">&times;</button>
    `;
    container.appendChild(toastEl);
    setTimeout(() => {
      toastEl.remove();
    }, 4000);
  },

  // Injects the exact Pixel-Perfect Tailwind Navigation & Sidebar
  renderLayout(activePage = null) {
    const currentHosp = this.getCurrentHospital();
    const data = this.getData();
    const currentRole = this.getCurrentRole();
    const persona = this.getCurrentPersona(currentRole);

    const currentPage = activePage || (window.location.pathname.split("/").pop() || "index.html");

    // 1. Exact Header
    const headerEl = document.getElementById("hmsHeader");
    if (headerEl) {
      headerEl.className = "h-16 border-b border-slate-200/90 bg-white sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6";
      headerEl.innerHTML = `
        <!-- Left: Mobile Toggle & Search -->
        <div class="flex items-center gap-3">
          <button id="mobileMenuToggle" class="md:hidden p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100">
            <i data-lucide="menu" class="h-5 w-5"></i>
          </button>

          <div class="md:hidden flex items-center gap-2">
            <div class="h-8 w-8 rounded-lg bg-navy-900 text-white flex items-center justify-center">
              <i data-lucide="heart-pulse" class="h-4 w-4 text-teal-400"></i>
            </div>
            <span class="font-bold text-slate-900 text-sm">Smart HMS</span>
          </div>

          <!-- Global Search Bar (Desktop) -->
          <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/80 border border-slate-200/60 w-72 text-slate-400 focus-within:border-navy-700 focus-within:bg-white transition-all">
            <i data-lucide="search" class="h-4 w-4 text-slate-400 shrink-0"></i>
            <input
              type="text"
              placeholder="Search patients, doctors, beds..."
              class="bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none w-full"
            />
            <kbd class="hidden lg:inline-flex px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white border border-slate-200 rounded">
              ⌘K
            </kbd>
          </div>
        </div>

        <!-- Right: Actions, Notifications, Hospital Switcher, Role Switcher, Profile -->
        <div class="flex items-center gap-2 sm:gap-3">
          <!-- Hospital Tenant Switcher Dropdown -->
          <div class="relative" id="hospitalDropdownWrapper">
            <button
              id="hospDropdownBtn"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200/90 bg-slate-50/80 hover:bg-slate-100 hover:border-slate-300 transition-all text-xs font-medium text-slate-800"
              title="Switch Hospital Tenant"
            >
              <div class="h-5 w-5 rounded-md bg-teal-600 text-white flex items-center justify-center shrink-0">
                <i data-lucide="building-2" class="h-3 w-3"></i>
              </div>
              <div class="text-left hidden sm:block">
                <span class="font-bold text-slate-900 block truncate max-w-[130px] md:max-w-[160px]">
                  ${currentHosp.name}
                </span>
                <span class="text-[10px] text-teal-700 font-mono font-semibold block leading-tight">
                  ${currentHosp.code}
                </span>
              </div>
              <i data-lucide="chevron-down" class="h-3.5 w-3.5 text-slate-400 shrink-0"></i>
            </button>

            <div id="hospDropdownMenu" class="hidden absolute right-0 sm:left-0 mt-2 w-72 bg-white rounded-xl shadow-card border border-slate-200 py-2 z-50">
              <div class="px-3 pb-2 border-b border-slate-100">
                <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Active Hospital Tenant
                </span>
                <p class="text-xs text-slate-500 mt-0.5">
                  Switch multi-hospital tenant database context:
                </p>
              </div>

              <div class="max-h-64 overflow-y-auto py-1 divide-y divide-slate-50">
                ${data.hospitals.map(h => {
                  const isSelected = h.id === currentHosp.id;
                  return `
                    <button
                      onclick="HMS.switchHospital('${h.id}')"
                      class="w-full px-3 py-2 text-left flex items-start justify-between gap-2 transition-colors ${
                        isSelected
                          ? 'bg-teal-50/70 text-teal-950 font-semibold'
                          : 'hover:bg-slate-50 text-slate-700'
                      }"
                    >
                      <div class="min-w-0">
                        <div class="flex items-center gap-1.5">
                          <span class="text-xs truncate font-bold text-slate-900">${h.name}</span>
                        </div>
                        <div class="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5 font-normal">
                          <span class="font-mono font-semibold text-teal-700">${h.code}</span>
                          <span>•</span>
                          <span>${h.city}</span>
                          <span>•</span>
                          <span>${h.totalBeds} Beds</span>
                        </div>
                      </div>
                      ${isSelected ? `<i data-lucide="check" class="h-4 w-4 text-teal-600 shrink-0 mt-0.5"></i>` : ''}
                    </button>
                  `;
                }).join("")}
              </div>

              <div class="pt-2 px-2 border-t border-slate-100">
                <a
                  href="sign-in.html"
                  class="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-semibold text-xs shadow-xs transition-colors"
                >
                  <i data-lucide="plus" class="h-3.5 w-3.5"></i> Register New Hospital
                </a>
              </div>
            </div>
          </div>

          <!-- Role Persona Switcher Dropdown -->
          <div class="relative" id="roleDropdownWrapper">
            <button
              id="roleDropdownBtn"
              class="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200/90 bg-white hover:bg-slate-50 transition-colors shadow-xs"
              title="Select User Persona"
            >
              <div class="flex items-center gap-1.5">
                <i data-lucide="${persona.icon}" class="h-3.5 w-3.5 text-navy-800"></i>
                <span class="text-xs font-bold text-slate-900 hidden sm:inline">
                  ${persona.label}
                </span>
              </div>
              <i data-lucide="chevron-down" class="h-3 w-3 text-slate-400"></i>
            </button>

            <div id="roleDropdownMenu" class="hidden absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-card border border-slate-200 py-1.5 z-50">
              <div class="px-3 py-2 border-b border-slate-100">
                <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Switch User Persona</span>
                <p class="text-[11px] text-slate-500 mt-0.5">Instantly adapts dashboard telemetry & role actions</p>
              </div>
              <div class="py-1 divide-y divide-slate-50">
                ${Object.values(HMS_PERSONAS).map(p => {
                  const isCurrent = p.id === currentRole;
                  return `
                    <button
                      onclick="HMS.switchRole('${p.id}')"
                      class="w-full px-3 py-2 text-left text-xs flex items-center justify-between transition-colors ${
                        isCurrent ? 'bg-navy-900 text-white font-bold' : 'text-slate-700 hover:bg-slate-50'
                      }"
                    >
                      <div class="flex items-center gap-2">
                        <div class="h-6 w-6 rounded-md ${isCurrent ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'} flex items-center justify-center shrink-0">
                          <i data-lucide="${p.icon}" class="h-3 w-3"></i>
                        </div>
                        <div>
                          <p class="leading-tight ${isCurrent ? 'text-white' : 'text-slate-900 font-semibold'}">${p.label}</p>
                          <p class="text-[10px] ${isCurrent ? 'text-teal-300' : 'text-slate-400'}">${p.name}</p>
                        </div>
                      </div>
                      ${isCurrent ? `<i data-lucide="check" class="h-4 w-4 text-teal-400"></i>` : ''}
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          </div>

          <!-- Central Notification Center -->
          <button class="relative p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors" onclick="HMS.toast('All hospital telemetry operational. 0 unread critical alerts.', 'primary')">
            <i data-lucide="bell" class="h-4 w-4"></i>
            <span class="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
          </button>

          <!-- User Profile Avatar (Reflecting selected persona) -->
          <div class="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div class="h-8 w-8 rounded-full ${persona.avatarBg} font-bold flex items-center justify-center text-xs shadow-xs shrink-0">
              ${persona.avatar}
            </div>
            <div class="hidden lg:block text-left">
              <p class="text-xs font-bold text-slate-900 truncate max-w-[130px]">${persona.name}</p>
              <p class="text-[10px] text-slate-500 truncate max-w-[130px]">${persona.roleTitle}</p>
            </div>
          </div>
        </div>
      `;
    }

    // 2. Exact Sidebar (Filtered by selected persona)
    const sidebarEl = document.getElementById("hmsSidebar");
    if (sidebarEl) {
      sidebarEl.className = "hidden md:flex flex-col border-r border-slate-200/90 bg-white transition-all duration-300 relative select-none w-64 shrink-0";
      
      const allNavItems = [
        { href: "dashboard.html", icon: "layout-dashboard", title: "Dashboard" },
        { href: "emergency.html", icon: "shield-alert", title: "Emergency & Triage", badge: "24/7" },
        { href: "patients.html", icon: "users", title: currentRole === "PATIENT" ? "My Health Records" : "Patients Registry" },
        { href: "beds.html", icon: "bed-double", title: "Ward & Bed Matrix" },
        { href: "pharmacy.html", icon: "pill", title: "Pharmacy & Stocks" },
        { href: "laboratory.html", icon: "flask-conical", title: "Laboratory & Diagnostics" },
        { href: "billing.html", icon: "receipt", title: currentRole === "PATIENT" ? "My Invoices & UPI" : "Billing & Invoices" },
        { href: "doctors.html", icon: "user-check", title: "Doctors Directory" },
        { href: "settings.html", icon: "settings", title: "System & Audit" },
        { href: "sign-in.html", icon: "building-2", title: "Switch Hospital" }
      ];

      // Filter by allowed navigation for current persona
      const visibleNav = allNavItems.filter(item => persona.allowedNav.includes(item.href));

      sidebarEl.innerHTML = `
        <!-- Brand & Hospital Header -->
        <div class="h-16 border-b border-slate-100 flex items-center justify-between px-4">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="h-9 w-9 rounded-xl bg-navy-900 text-white flex items-center justify-center shadow-sm shrink-0">
              <i data-lucide="heart-pulse" class="h-5 w-5 text-teal-400"></i>
            </div>
            <div class="min-w-0">
              <h1 class="text-sm font-bold text-slate-900 truncate">Smart HMS</h1>
              <p class="text-[11px] text-teal-700 font-medium truncate">${currentHosp.name}</p>
            </div>
          </div>
          <button id="sidebarToggleCollapse" class="hidden lg:flex p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100">
            <i data-lucide="chevron-left" class="h-4 w-4"></i>
          </button>
        </div>

        <!-- Navigation Items -->
        <div class="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div class="px-2 pb-2">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              ${persona.label} Views
            </span>
          </div>

          ${visibleNav.map(item => {
            const isActive = window.location.pathname.endsWith(item.href) || 
                            (item.href === "dashboard.html" && (window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/")));
            return `
              <a
                href="${item.href}"
                class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative ${
                  isActive
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }"
              >
                <i data-lucide="${item.icon}" class="h-4 w-4 shrink-0 transition-colors ${
                  isActive ? 'text-teal-400' : 'text-slate-400 group-hover:text-slate-600'
                }"></i>
                <span class="truncate flex-1">${item.title}</span>
                ${item.badge ? `<span class="text-[10px] font-bold px-1.5 py-0.2 rounded-md bg-rose-500 text-white">${item.badge}</span>` : ''}
              </a>
            `;
          }).join("")}
        </div>

        <!-- Footer Info -->
        <div class="p-3 border-t border-slate-100">
          <div class="px-2 py-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i data-lucide="activity" class="h-3.5 w-3.5 text-emerald-500 animate-pulse"></i>
              <span class="text-[11px] font-medium text-slate-600">Core Systems Online</span>
            </div>
            <span class="text-[10px] font-mono text-slate-400">v1.0.0</span>
          </div>
        </div>
      `;
    }

    // Toggle dropdowns
    const hospBtn = document.getElementById("hospDropdownBtn");
    const hospMenu = document.getElementById("hospDropdownMenu");
    if (hospBtn && hospMenu) {
      hospBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        hospMenu.classList.toggle("hidden");
        document.getElementById("roleDropdownMenu")?.classList.add("hidden");
      });
    }

    const roleBtn = document.getElementById("roleDropdownBtn");
    const roleMenu = document.getElementById("roleDropdownMenu");
    if (roleBtn && roleMenu) {
      roleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        roleMenu.classList.toggle("hidden");
        document.getElementById("hospDropdownMenu")?.classList.add("hidden");
      });
    }

    document.addEventListener("click", () => {
      hospMenu?.classList.add("hidden");
      roleMenu?.classList.add("hidden");
    });

    // Sidebar collapse toggle
    const collapseBtn = document.getElementById("sidebarToggleCollapse");
    if (collapseBtn && sidebarEl) {
      collapseBtn.addEventListener("click", () => {
        sidebarEl.classList.toggle("w-64");
        sidebarEl.classList.toggle("w-20");
      });
    }

    // Re-create all Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  },

  // Dynamic Multi-Persona Dashboard Dispatcher
  renderDashboard(roleId = null) {
    const role = roleId || this.getCurrentRole();
    const persona = this.getCurrentPersona(role);
    const container = document.getElementById("dashboardContentArea");
    if (!container) return;

    const hosp = this.getCurrentHospital();
    const patients = this.getPatients();
    const doctors = this.getDoctors();
    const beds = this.getBeds();
    const invoices = this.getInvoices();
    const pharmacy = this.getPharmacy();
    const emergency = this.getEmergency();
    const labTests = this.getLabTests();
    const data = this.getData();

    switch (role) {
      case "DOCTOR":
        container.innerHTML = this.renderDoctorDashboardHTML(persona, hosp, patients, doctors, labTests, data.doctorQueue);
        break;
      case "NURSE":
        container.innerHTML = this.renderNurseDashboardHTML(persona, hosp, beds, patients, emergency);
        break;
      case "PHARMACIST":
        container.innerHTML = this.renderPharmacyDashboardHTML(persona, hosp, pharmacy);
        break;
      case "LAB_TECH":
        container.innerHTML = this.renderLabDashboardHTML(persona, hosp, labTests, patients);
        break;
      case "CASHIER":
        container.innerHTML = this.renderCashierDashboardHTML(persona, hosp, invoices, patients);
        break;
      case "PATIENT":
        container.innerHTML = this.renderPatientDashboardHTML(persona, hosp, patients, invoices, labTests);
        break;
      case "HOSPITAL_ADMIN":
      default:
        container.innerHTML = this.renderAdminDashboardHTML(persona, hosp, patients, doctors, beds, invoices, emergency, labTests);
        this.initAdminCharts();
        break;
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  },

  // 1. Hospital Admin Dashboard
  renderAdminDashboardHTML(persona, hosp, patients, doctors, beds, invoices, emergency, labTests) {
    const occupied = beds.filter(b => b.status === "OCCUPIED").length;
    const totalBeds = beds.length;
    const occRate = totalBeds > 0 ? Math.round((occupied / totalBeds) * 100) : 0;
    const totalRev = invoices.reduce((acc, i) => acc + (i.paid || 0), 0);
    const pendingPay = invoices.reduce((acc, i) => acc + Math.max(0, i.total - i.paid), 0);

    return `
      <!-- Top Banner & Quick Actions -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Hospital Executive Overview</h2>
          <p class="text-xs text-slate-500 mt-1">
            Real-time telemetry, bed allocation, financial cash flow, and clinical department operations.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <a href="emergency.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-rose-600 hover:bg-rose-700 text-white h-9 px-3">
            <i data-lucide="shield-alert" class="h-4 w-4"></i> Emergency Triage
          </a>
          <a href="patients.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-navy-900 hover:bg-navy-800 text-white h-9 px-3">
            <i data-lucide="calendar" class="h-4 w-4"></i> Schedule Visit
          </a>
        </div>
      </div>

      <!-- Primary KPI Grid (10 KPIs) -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Patients</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${patients.length}</h4>
              <p class="text-xs text-slate-500 mt-1">Registered health records</p>
              <div class="flex items-center gap-1.5 mt-2.5">
                <span class="text-xs font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700">+14%</span>
                <span class="text-[11px] text-slate-400">vs last month</span>
              </div>
            </div>
            <div class="p-2.5 rounded-xl border bg-blue-50 text-blue-600 border-blue-100">
              <i data-lucide="users" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Doctors</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${doctors.length}</h4>
              <p class="text-xs text-slate-500 mt-1">Specialists & Consultants</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <i data-lucide="user-check" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Staff</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">7</h4>
              <p class="text-xs text-slate-500 mt-1">Nurses & Clinical Team</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-teal-50 text-teal-600 border-teal-100">
              <i data-lucide="briefcase" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Appointments Today</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">5</h4>
              <p class="text-xs text-slate-500 mt-1">Tokens scheduled</p>
              <div class="flex items-center gap-1.5 mt-2.5">
                <span class="text-xs font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700">+8%</span>
                <span class="text-[11px] text-slate-400">vs last month</span>
              </div>
            </div>
            <div class="p-2.5 rounded-xl border bg-purple-50 text-purple-600 border-purple-100">
              <i data-lucide="calendar" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Bed Occupancy</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${occRate}%</h4>
              <p class="text-xs text-slate-500 mt-1">${occupied} occupied / ${totalBeds} total</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-amber-50 text-amber-600 border-amber-100">
              <i data-lucide="bed-double" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Available Beds</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${beds.filter(b => b.status === "AVAILABLE").length}</h4>
              <p class="text-xs text-slate-500 mt-1">Ready for admission</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <i data-lucide="bed-double" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Revenue</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${this.formatCurrency(totalRev)}</h4>
              <p class="text-xs text-slate-500 mt-1">Reconciled collections</p>
              <div class="flex items-center gap-1.5 mt-2.5">
                <span class="text-xs font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700">+18%</span>
                <span class="text-[11px] text-slate-400">vs last month</span>
              </div>
            </div>
            <div class="p-2.5 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <i data-lucide="dollar-sign" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Pending Payments</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${this.formatCurrency(pendingPay)}</h4>
              <p class="text-xs text-slate-500 mt-1">Outstanding balances</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-amber-50 text-amber-600 border-amber-100">
              <i data-lucide="alert-circle" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Emergency Cases</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${emergency.length}</h4>
              <p class="text-xs text-slate-500 mt-1">Active trauma admissions</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-rose-50 text-rose-600 border-rose-100">
              <i data-lucide="shield-alert" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Pending Lab Tests</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${labTests.length}</h4>
              <p class="text-xs text-slate-500 mt-1">In processing & review</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-blue-50 text-blue-600 border-blue-100">
              <i data-lucide="flask-conical" class="h-5 w-5"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden lg:col-span-2">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="text-sm font-bold text-slate-900">Patient Volume & Revenue Growth</h3>
              <p class="text-xs text-slate-500">Monthly patient footfall correlated with collections (₹)</p>
            </div>
            <div class="flex items-center gap-3 text-xs">
              <span class="flex items-center gap-1.5 text-slate-600">
                <span class="h-2.5 w-2.5 rounded-full bg-blue-600"></span> Patients
              </span>
              <span class="flex items-center gap-1.5 text-slate-600">
                <span class="h-2.5 w-2.5 rounded-full bg-teal-500"></span> Revenue (₹)
              </span>
            </div>
          </div>
          <div class="p-6 h-72">
            <canvas id="patientRevenueChart" class="w-full h-full"></canvas>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="text-sm font-bold text-slate-900">Bed Occupancy by Ward</h3>
              <p class="text-xs text-slate-500">Live capacity utilization</p>
            </div>
            <a href="beds.html" class="text-xs text-blue-600 hover:underline flex items-center gap-0.5 font-medium">
              Matrix <i data-lucide="arrow-up-right" class="h-3 w-3"></i>
            </a>
          </div>
          <div class="p-6 h-72">
            <canvas id="wardOccupancyChart" class="w-full h-full"></canvas>
          </div>
        </div>
      </div>

      <!-- Two Column Bottom Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i data-lucide="calendar" class="h-4 w-4 text-blue-600"></i>
              <div>
                <h3 class="text-sm font-bold text-slate-900">Today's Appointment Schedule</h3>
                <p class="text-xs text-slate-500">Real-time consultation queue & token management</p>
              </div>
            </div>
            <a href="patients.html" class="text-xs text-blue-600 hover:underline font-medium">View all</a>
          </div>
          <div class="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            ${patients.slice(0, 4).map((p, idx) => `
              <div class="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="h-8 w-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                    #0${idx + 1}
                  </div>
                  <div>
                    <p class="text-xs font-bold text-slate-900">${p.name}</p>
                    <p class="text-[11px] text-slate-500 mt-0.5">${p.dept} • ${p.doctor}</p>
                  </div>
                </div>
                <div class="text-right">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">CONFIRMED</span>
                  <p class="text-[11px] text-slate-400 mt-1">10:30 AM</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i data-lucide="activity" class="h-4 w-4 text-teal-600"></i>
              <div>
                <h3 class="text-sm font-bold text-slate-900">Hospital Activity & Audit Trail</h3>
                <p class="text-xs text-slate-500">Timestamped logs across all departments</p>
              </div>
            </div>
            <span class="text-xs text-blue-600 hover:underline font-medium cursor-pointer">Audit log</span>
          </div>
          <div class="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            <div class="p-4 flex items-start gap-3 hover:bg-slate-50">
              <div class="h-2 w-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
              <div>
                <p class="text-xs font-semibold text-slate-900">Patient Admission Completed</p>
                <p class="text-[11px] text-slate-500">Rohit Deshmukh admitted to ICU-A-01 under Dr. Vikram Malhotra</p>
                <p class="text-[10px] text-slate-400 mt-0.5">Today, 10:15 AM</p>
              </div>
            </div>
            <div class="p-4 flex items-start gap-3 hover:bg-slate-50">
              <div class="h-2 w-2 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
              <div>
                <p class="text-xs font-semibold text-slate-900">Pharmacy Dispense Confirmed</p>
                <p class="text-[11px] text-slate-500">Paracetamol 650mg & Pantoprazole 40mg dispensed for Ward B</p>
                <p class="text-[10px] text-slate-400 mt-0.5">Today, 09:40 AM</p>
              </div>
            </div>
            <div class="p-4 flex items-start gap-3 hover:bg-slate-50">
              <div class="h-2 w-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
              <div>
                <p class="text-xs font-semibold text-slate-900">Diagnostic Report Signed</p>
                <p class="text-[11px] text-slate-500">Complete Blood Count (CBC) finalized by Pathologist Anita Joseph</p>
                <p class="text-[10px] text-slate-400 mt-0.5">Today, 08:30 AM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // 2. Attending Doctor Dashboard
  renderDoctorDashboardHTML(persona, hosp, patients, doctors, labTests, doctorQueue = []) {
    return `
      <!-- Top Banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
              DOCTOR CLINICAL PORTAL
            </span>
            <span class="text-xs text-slate-400 font-mono">OPD Suite 204</span>
          </div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight mt-1">Welcome, ${persona.name}</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            ${persona.roleTitle} • Real-time patient triage queue, clinical EMR consultations, and lab investigations.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <a href="patients.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-navy-900 hover:bg-navy-800 text-white h-9 px-3">
            <i data-lucide="stethoscope" class="h-4 w-4"></i> Start New Consultation
          </a>
          <a href="laboratory.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 h-9 px-3">
            <i data-lucide="flask-conical" class="h-4 w-4"></i> Order Diagnostic Test
          </a>
        </div>
      </div>

      <!-- 4 Doctor KPIs -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Scheduled Queue</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">5 Patients</h4>
              <p class="text-xs text-slate-500 mt-1">Today's booked tokens</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-blue-50 text-blue-600 border-blue-100">
              <i data-lucide="calendar" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Waiting in Lobby</p>
              <h4 class="text-2xl font-bold text-amber-600 mt-1 tracking-tight">2 Ready</h4>
              <p class="text-xs text-slate-500 mt-1">Checked-in & vitals taken</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-amber-50 text-amber-600 border-amber-100">
              <i data-lucide="users" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Consultations Done</p>
              <h4 class="text-2xl font-bold text-emerald-600 mt-1 tracking-tight">2 Signed</h4>
              <p class="text-xs text-slate-500 mt-1">EMR & digital Rx released</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <i data-lucide="check-circle" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Specialist Fee</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">₹1,500</h4>
              <p class="text-xs text-slate-500 mt-1">Per OPD consultation</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-purple-50 text-purple-600 border-purple-100">
              <i data-lucide="stethoscope" class="h-5 w-5"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Doctor Queue & Rounds -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Patient Queue for Today -->
        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden lg:col-span-2">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i data-lucide="clock" class="h-4 w-4 text-blue-600"></i>
              <div>
                <h3 class="text-sm font-bold text-slate-900">Today's Patient Consultation Queue</h3>
                <p class="text-xs text-slate-500">Live token management & intake triage</p>
              </div>
            </div>
            <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">OPD Roster Active</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
                <tr>
                  <th class="px-6 py-3">Token & Patient</th>
                  <th class="px-4 py-3">Complaint / Symptoms</th>
                  <th class="px-4 py-3">Vitals</th>
                  <th class="px-4 py-3">Status</th>
                  <th class="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                ${(doctorQueue.length > 0 ? doctorQueue : patients).map((q, idx) => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-3.5">
                      <div class="flex items-center gap-2.5">
                        <span class="font-mono font-bold text-xs bg-slate-100 px-2 py-0.5 rounded border border-slate-200 text-navy-800">${q.token || '#' + (idx + 1)}</span>
                        <div>
                          <p class="font-bold text-slate-900">${q.patient || q.name}</p>
                          <p class="text-[10px] text-slate-400">${q.ageGender || q.age + 'y / ' + q.gender}</p>
                        </div>
                      </div>
                    </td>
                    <td class="px-4 py-3.5 text-slate-600 max-w-xs truncate">${q.complaint || 'General Clinical Follow-up & Evaluation'}</td>
                    <td class="px-4 py-3.5 font-mono text-[11px] text-slate-500">${q.vitals || 'BP 120/80'}</td>
                    <td class="px-4 py-3.5">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        q.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        q.status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border border-blue-200 animate-pulse' :
                        'bg-amber-50 text-amber-700 border border-amber-200'
                      }">
                        ${q.status || 'WAITING'}
                      </span>
                    </td>
                    <td class="px-6 py-3.5 text-right">
                      <button onclick="HMS.toast('Opening EMR Consultation for ${q.patient || q.name}...', 'primary')" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white transition-colors">
                        Consult
                      </button>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Inpatient Ward Rounds -->
        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i data-lucide="bed-double" class="h-4 w-4 text-teal-600"></i>
              <div>
                <h3 class="text-sm font-bold text-slate-900">Inpatient Ward Rounds</h3>
                <p class="text-xs text-slate-500">Admitted under Dr. Rajesh Iyer</p>
              </div>
            </div>
            <a href="beds.html" class="text-xs text-blue-600 hover:underline">Bed Matrix</a>
          </div>

          <div class="p-4 space-y-3">
            <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
              <div class="flex items-start justify-between">
                <div>
                  <span class="font-bold text-slate-900 text-xs block">Arjun Verma (62/M)</span>
                  <p class="text-[11px] text-slate-500">Bed: <strong class="text-navy-900">ICU-A-02</strong> • Diagnosis: Acute Subdural Hemorrhage</p>
                  <p class="text-[10px] text-slate-400 mt-1">Vitals: BP 145/92 • SpO2 94% on 2L O2</p>
                </div>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">CRITICAL</span>
              </div>
              <div class="mt-3 pt-2 border-t border-slate-200/80 flex items-center justify-between">
                <span class="text-[10px] text-slate-400">Post-Op Day 1</span>
                <button onclick="HMS.toast('Clinical Round note saved for Arjun Verma', 'success')" class="text-xs font-bold text-blue-600 hover:text-blue-800">
                  + Add Round Note
                </button>
              </div>
            </div>

            <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
              <div class="flex items-start justify-between">
                <div>
                  <span class="font-bold text-slate-900 text-xs block">Rohit Deshmukh (48/M)</span>
                  <p class="text-[11px] text-slate-500">Bed: <strong class="text-navy-900">ICU-A-01</strong> • Joint Neuro-Cardiac Eval</p>
                  <p class="text-[10px] text-slate-400 mt-1">Vitals: BP 138/88 • SpO2 96%</p>
                </div>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">MONITORING</span>
              </div>
              <div class="mt-3 pt-2 border-t border-slate-200/80 flex items-center justify-between">
                <span class="text-[10px] text-slate-400">Telemetry Active</span>
                <button onclick="HMS.toast('Consultation note saved for Rohit Deshmukh', 'success')" class="text-xs font-bold text-blue-600 hover:text-blue-800">
                  + Add Round Note
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // 3. Nurse Station Dashboard
  renderNurseDashboardHTML(persona, hosp, beds, patients, emergency) {
    const occupied = beds.filter(b => b.status === "OCCUPIED");
    const avail = beds.filter(b => b.status === "AVAILABLE");

    return `
      <!-- Top Banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              NURSE STATION & WARD B
            </span>
            <span class="text-xs text-slate-400 font-mono">Shift: Morning On-Duty</span>
          </div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight mt-1">Welcome, ${persona.name}</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            ${persona.roleTitle} • Live inpatient bed telemetry, vitals recording chart, and rapid trauma intake.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <a href="beds.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-navy-900 hover:bg-navy-800 text-white h-9 px-3">
            <i data-lucide="bed-double" class="h-4 w-4"></i> View Ward Bed Matrix
          </a>
          <a href="emergency.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-rose-600 hover:bg-rose-700 text-white h-9 px-3">
            <i data-lucide="shield-alert" class="h-4 w-4"></i> Code Blue Emergency
          </a>
        </div>
      </div>

      <!-- 4 Nurse KPIs -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Occupied Beds</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${occupied.length} Beds</h4>
              <p class="text-xs text-slate-500 mt-1">Patients admitted</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-blue-50 text-blue-600 border-blue-100">
              <i data-lucide="users" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Sanitized Available</p>
              <h4 class="text-2xl font-bold text-emerald-600 mt-1 tracking-tight">${avail.length} Beds</h4>
              <p class="text-xs text-slate-500 mt-1">Ready for admission</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <i data-lucide="bed-double" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Trauma Admissions</p>
              <h4 class="text-2xl font-bold text-rose-600 mt-1 tracking-tight">${emergency.length} Active</h4>
              <p class="text-xs text-slate-500 mt-1">Under critical resuscitation</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-rose-50 text-rose-600 border-rose-100">
              <i data-lucide="heart-pulse" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Reserved Beds</p>
              <h4 class="text-2xl font-bold text-amber-600 mt-1 tracking-tight">1 Bed</h4>
              <p class="text-xs text-slate-500 mt-1">Holding for OT transfer</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-amber-50 text-amber-600 border-amber-100">
              <i data-lucide="activity" class="h-5 w-5"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Nurse Ward Breakdown & Inpatient List -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Ward Capacity Bars -->
        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card p-6 space-y-4">
          <div class="flex items-center justify-between pb-2 border-b border-slate-100">
            <h3 class="text-sm font-bold text-slate-900">Ward Capacity Utilization Breakdown</h3>
            <a href="beds.html" class="text-xs text-blue-600 hover:underline">Bed Matrix</a>
          </div>

          <div class="space-y-4">
            <div>
              <div class="flex items-center justify-between text-xs font-semibold mb-1">
                <span>Intensive Care Unit (ICU)</span>
                <span class="text-rose-600">2 / 4 Occupied (50%)</span>
              </div>
              <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div class="bg-rose-500 h-full rounded-full" style="width: 50%"></div>
              </div>
            </div>

            <div>
              <div class="flex items-center justify-between text-xs font-semibold mb-1">
                <span>Deluxe Private Ward</span>
                <span class="text-amber-600">1 / 3 Occupied (33%)</span>
              </div>
              <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div class="bg-amber-500 h-full rounded-full" style="width: 33%"></div>
              </div>
            </div>

            <div>
              <div class="flex items-center justify-between text-xs font-semibold mb-1">
                <span>General Ward 2 (Ward B)</span>
                <span class="text-emerald-600">1 / 4 Occupied (25%)</span>
              </div>
              <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div class="bg-emerald-500 h-full rounded-full" style="width: 25%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Admitted Inpatient Vitals Roster -->
        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 class="text-sm font-bold text-slate-900">Active Inpatient Nursing Chart</h3>
            <span class="text-[10px] text-slate-400 font-mono">Real-time Vitals</span>
          </div>

          <div class="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            ${patients.map(p => `
              <div class="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-mono font-bold text-xs bg-navy-900 text-teal-400 px-2 py-0.5 rounded">${p.bed}</span>
                    <span class="font-bold text-slate-900 text-xs">${p.name}</span>
                  </div>
                  <p class="text-[11px] text-slate-500 mt-1">${p.vitals || 'BP 120/80 • HR 74'} • Dr: ${p.doctor}</p>
                </div>
                <button onclick="HMS.toast('Vitals recorded for ${p.name}', 'success')" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200">
                  Record Vitals
                </button>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  },

  // 4. Chief Pharmacist Dashboard
  renderPharmacyDashboardHTML(persona, hosp, pharmacy) {
    const lowStock = pharmacy.filter(m => m.stock <= m.minStock);

    return `
      <!-- Top Banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
              CENTRAL PHARMACY DISPENSARY
            </span>
            <span class="text-xs text-slate-400 font-mono">Formulary Ledger v2.4</span>
          </div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight mt-1">Welcome, ${persona.name}</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            ${persona.roleTitle} • Atomic medicine dispensing, batch barcode tracking, and low-stock reorder automation.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <a href="pharmacy.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-navy-900 hover:bg-navy-800 text-white h-9 px-3">
            <i data-lucide="shopping-cart" class="h-4 w-4"></i> Dispense Medicines
          </a>
        </div>
      </div>

      <!-- 4 Pharmacy KPIs -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Catalog Items</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${pharmacy.length} Formularies</h4>
              <p class="text-xs text-slate-500 mt-1">Verified medicinal drugs</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-blue-50 text-blue-600 border-blue-100">
              <i data-lucide="pill" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Low Stock Warnings</p>
              <h4 class="text-2xl font-bold text-rose-600 mt-1 tracking-tight">${lowStock.length} Alerts</h4>
              <p class="text-xs text-slate-500 mt-1">Near depletion threshold</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-rose-50 text-rose-600 border-rose-100">
              <i data-lucide="alert-triangle" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Batches</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${pharmacy.length} Batches</h4>
              <p class="text-xs text-slate-500 mt-1">Expiry monitored</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-teal-50 text-teal-600 border-teal-100">
              <i data-lucide="calendar" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Avg Dispense Speed</p>
              <h4 class="text-2xl font-bold text-emerald-600 mt-1 tracking-tight">1.8 mins</h4>
              <p class="text-xs text-slate-500 mt-1">Fast checkout queue</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <i data-lucide="shopping-cart" class="h-5 w-5"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Realtime Stock Table -->
      <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Hospital Pharmacy Formulary & Live Stock Counter</h3>
            <p class="text-xs text-slate-500">Atomic inventory reduction upon dispensing</p>
          </div>
          <a href="pharmacy.html" class="text-xs text-blue-600 hover:underline">Full Inventory</a>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
              <tr>
                <th class="px-6 py-3">Medicine & Salt</th>
                <th class="px-4 py-3">Batch Code</th>
                <th class="px-4 py-3">Available Stock</th>
                <th class="px-4 py-3">Unit Price</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-slate-700">
              ${pharmacy.map(m => `
                <tr class="hover:bg-slate-50/80 transition-colors">
                  <td class="px-6 py-3.5">
                    <span class="font-bold text-slate-900 block">${m.name}</span>
                    <span class="text-[10px] text-slate-400">Exp: ${m.expiry}</span>
                  </td>
                  <td class="px-4 py-3.5 font-mono text-[11px] text-teal-700">${m.batch}</td>
                  <td class="px-4 py-3.5">
                    <span class="font-bold text-xs ${m.stock <= m.minStock ? 'text-rose-600' : 'text-slate-900'}">${m.stock} units</span>
                  </td>
                  <td class="px-4 py-3.5 font-mono">${this.formatCurrency(m.unitPrice)}</td>
                  <td class="px-4 py-3.5">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      m.status === 'LOW_STOCK' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                      m.status === 'EXPIRING_SOON' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }">${m.status.replace("_", " ")}</span>
                  </td>
                  <td class="px-6 py-3.5 text-right">
                    <button onclick="HMS.dispenseMedicine('${m.id}', 1); HMS.toast('Dispensed 1 unit of ${m.name}', 'success'); HMS.renderDashboard();" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white transition-colors">
                      Dispense 1 Unit
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  // 5. Diagnostic Laboratory Dashboard
  renderLabDashboardHTML(persona, hosp, labTests, patients) {
    return `
      <!-- Top Banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
              DIAGNOSTIC PATHOLOGY LABORATORY
            </span>
            <span class="text-xs text-slate-400 font-mono">Automated Chemistry & Hematology</span>
          </div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight mt-1">Welcome, ${persona.name}</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            ${persona.roleTitle} • Specimen barcode logging, biochemical analyzer validation, and pathologist report release.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <a href="laboratory.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-navy-900 hover:bg-navy-800 text-white h-9 px-3">
            <i data-lucide="plus" class="h-4 w-4"></i> Order Diagnostic Test
          </a>
        </div>
      </div>

      <!-- 4 Lab KPIs -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Orders</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${labTests.length} Orders</h4>
              <p class="text-xs text-slate-500 mt-1">Active investigations</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-blue-50 text-blue-600 border-blue-100">
              <i data-lucide="flask-conical" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Sample Collected</p>
              <h4 class="text-2xl font-bold text-amber-600 mt-1 tracking-tight">1 Ready</h4>
              <p class="text-xs text-slate-500 mt-1">Barcode tube assigned</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-amber-50 text-amber-600 border-amber-100">
              <i data-lucide="clock" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">In Analyzer</p>
              <h4 class="text-2xl font-bold text-purple-600 mt-1 tracking-tight">1 Running</h4>
              <p class="text-xs text-slate-500 mt-1">Automated spectrophotometry</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-purple-50 text-purple-600 border-purple-100">
              <i data-lucide="activity" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Approved Reports</p>
              <h4 class="text-2xl font-bold text-emerald-600 mt-1 tracking-tight">1 Released</h4>
              <p class="text-xs text-slate-500 mt-1">Pathologist signed</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <i data-lucide="check-circle" class="h-5 w-5"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Lab Queue Table -->
      <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Live Diagnostic Test Queue</h3>
            <p class="text-xs text-slate-500">Specimen intake and report sign-off</p>
          </div>
          <a href="laboratory.html" class="text-xs text-blue-600 hover:underline">Open Diagnostics Hub</a>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
              <tr>
                <th class="px-6 py-3">Diagnostic Test</th>
                <th class="px-4 py-3">Patient</th>
                <th class="px-4 py-3">Referring Doctor</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3">Findings</th>
                <th class="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-slate-700">
              ${labTests.map(t => `
                <tr class="hover:bg-slate-50/80 transition-colors">
                  <td class="px-6 py-3.5 font-bold text-slate-900">${t.testName}</td>
                  <td class="px-4 py-3.5">${t.patient}</td>
                  <td class="px-4 py-3.5 text-slate-500">${t.doctor}</td>
                  <td class="px-4 py-3.5">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      t.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      t.status === 'PROCESSING' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                      'bg-amber-50 text-amber-700 border border-amber-200'
                    }">${t.status}</span>
                  </td>
                  <td class="px-4 py-3.5 text-slate-600 italic text-[11px]">${t.result || 'Awaiting reading'}</td>
                  <td class="px-6 py-3.5 text-right">
                    <a href="laboratory.html" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white transition-colors">
                      Enter Result
                    </a>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  // 6. Cashier & Accountant Dashboard
  renderCashierDashboardHTML(persona, hosp, invoices, patients) {
    const totalBilled = invoices.reduce((acc, i) => acc + i.total, 0);
    const totalCollected = invoices.reduce((acc, i) => acc + (i.paid || 0), 0);
    const balanceDue = totalBilled - totalCollected;

    return `
      <!-- Top Banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
              FINANCIAL CASHIER & ACCOUNTS LEDGER
            </span>
            <span class="text-xs text-slate-400 font-mono">Counter: 01 (Central Billing)</span>
          </div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight mt-1">Welcome, ${persona.name}</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            ${persona.roleTitle} • Patient billing receipts, collection reconciliation, and Zero-KYC Razorpay simulator.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <a href="billing.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-navy-900 hover:bg-navy-800 text-white h-9 px-3">
            <i data-lucide="receipt" class="h-4 w-4"></i> Generate Patient Invoice
          </a>
        </div>
      </div>

      <!-- 4 Cashier KPIs -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Invoiced</p>
              <h4 class="text-2xl font-bold text-slate-900 mt-1 tracking-tight">${this.formatCurrency(totalBilled)}</h4>
              <p class="text-xs text-slate-500 mt-1">Cumulative patient dues</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-blue-50 text-blue-600 border-blue-100">
              <i data-lucide="receipt" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Realized Cash</p>
              <h4 class="text-2xl font-bold text-emerald-600 mt-1 tracking-tight">${this.formatCurrency(totalCollected)}</h4>
              <p class="text-xs text-slate-500 mt-1">UPI & card settlements</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <i data-lucide="dollar-sign" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Outstanding Dues</p>
              <h4 class="text-2xl font-bold text-amber-600 mt-1 tracking-tight">${this.formatCurrency(balanceDue)}</h4>
              <p class="text-xs text-slate-500 mt-1">Awaiting cashier settlement</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-amber-50 text-amber-600 border-amber-100">
              <i data-lucide="alert-circle" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Settlement Ratio</p>
              <h4 class="text-2xl font-bold text-teal-600 mt-1 tracking-tight">${Math.round((totalCollected / totalBilled) * 100)}%</h4>
              <p class="text-xs text-slate-500 mt-1">Collections efficiency</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-teal-50 text-teal-600 border-teal-100">
              <i data-lucide="credit-card" class="h-5 w-5"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Invoices Ledger Table -->
      <div class="bg-white rounded-xl border border-slate-200/80 shadow-card overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Hospital Billing Ledger & Invoices Queue</h3>
            <p class="text-xs text-slate-500">Collect payment via Razorpay UPI QR simulator or cash</p>
          </div>
          <a href="billing.html" class="text-xs text-blue-600 hover:underline">Open Full Billing</a>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
              <tr>
                <th class="px-6 py-3">Invoice & Date</th>
                <th class="px-4 py-3">Patient</th>
                <th class="px-4 py-3">Total Amount</th>
                <th class="px-4 py-3">Paid Amount</th>
                <th class="px-4 py-3">Balance</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-6 py-3 text-right">Collect Payment</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-slate-700">
              ${invoices.map(inv => `
                <tr class="hover:bg-slate-50/80 transition-colors">
                  <td class="px-6 py-3.5">
                    <span class="font-bold text-navy-900 font-mono block">${inv.invoiceNumber}</span>
                    <span class="text-[10px] text-slate-400">${inv.date}</span>
                  </td>
                  <td class="px-4 py-3.5 font-semibold text-slate-900">${inv.patientName}</td>
                  <td class="px-4 py-3.5 font-mono font-bold">${this.formatCurrency(inv.total)}</td>
                  <td class="px-4 py-3.5 font-mono text-emerald-700">${this.formatCurrency(inv.paid)}</td>
                  <td class="px-4 py-3.5 font-mono font-bold text-rose-600">${this.formatCurrency(inv.total - inv.paid)}</td>
                  <td class="px-4 py-3.5">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      inv.status === 'PAID' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      inv.status === 'PARTIALLY_PAID' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      'bg-rose-50 text-rose-700 border border-rose-200'
                    }">${inv.status.replace("_", " ")}</span>
                  </td>
                  <td class="px-6 py-3.5 text-right">
                    <a href="billing.html" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-navy-900 hover:bg-navy-800 text-white transition-colors">
                      ${inv.status === 'PAID' ? 'View Receipt' : 'Collect via Razorpay'}
                    </a>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  // 7. Patient Personal Health Portal
  renderPatientDashboardHTML(persona, hosp, patients, invoices, labTests) {
    const patientRecord = patients.find(p => p.name.includes("Rohit")) || patients[0];
    const patientInvoice = invoices.find(i => i.patientName.includes("Rohit")) || invoices[0];

    return `
      <!-- Top Banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
              PATIENT HEALTH PORTAL
            </span>
            <span class="text-xs text-slate-400 font-mono">MRN: ${patientRecord.mrn}</span>
          </div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight mt-1">Welcome, ${persona.name}</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            Access your clinical health timeline, digital prescriptions, pathology lab reports, and billing statements.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <a href="billing.html" class="inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold text-xs transition-colors shadow-sm bg-navy-900 hover:bg-navy-800 text-white h-9 px-3">
            <i data-lucide="credit-card" class="h-4 w-4"></i> View Invoice & Razorpay
          </a>
        </div>
      </div>

      <!-- 4 Patient KPIs -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Admitted Bed</p>
              <h4 class="text-2xl font-bold text-navy-900 mt-1 tracking-tight">${patientRecord.bed}</h4>
              <p class="text-xs text-slate-500 mt-1">${patientRecord.dept}</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-blue-50 text-blue-600 border-blue-100">
              <i data-lucide="bed-double" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Prescriptions</p>
              <h4 class="text-2xl font-bold text-amber-600 mt-1 tracking-tight">2 Medications</h4>
              <p class="text-xs text-slate-500 mt-1">Dolo 650mg & Lipitor 20mg</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-amber-50 text-amber-600 border-amber-100">
              <i data-lucide="pill" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Lab Reports</p>
              <h4 class="text-2xl font-bold text-teal-600 mt-1 tracking-tight">1 Approved</h4>
              <p class="text-xs text-slate-500 mt-1">Lipid Profile (Normal)</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-teal-50 text-teal-600 border-teal-100">
              <i data-lucide="flask-conical" class="h-5 w-5"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-all">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-slate-500 uppercase tracking-wider">Billing Status</p>
              <h4 class="text-2xl font-bold text-emerald-600 mt-1 tracking-tight">Settled</h4>
              <p class="text-xs text-slate-500 mt-1">Receipt REC-2026-0812</p>
            </div>
            <div class="p-2.5 rounded-xl border bg-emerald-50 text-emerald-600 border-emerald-100">
              <i data-lucide="check-circle" class="h-5 w-5"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Patient Cards: Medications & Diagnostics -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Active Medications -->
        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card p-6 space-y-4">
          <div class="flex items-center justify-between pb-2 border-b border-slate-100">
            <div class="flex items-center gap-2">
              <i data-lucide="pill" class="h-4 w-4 text-amber-600"></i>
              <h3 class="text-sm font-bold text-slate-900">Active Digital Prescriptions</h3>
            </div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">ACTIVE RX</span>
          </div>

          <div class="space-y-3">
            <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
              <span class="font-bold text-slate-900 text-xs block">Paracetamol 650mg (Dolo)</span>
              <p class="text-xs text-slate-600 mt-0.5">Take 1 tablet after meals three times daily as needed for fever or pain.</p>
              <p class="text-[10px] text-teal-700 font-semibold mt-1">Prescribed by Dr. Vikram Malhotra</p>
            </div>

            <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
              <span class="font-bold text-slate-900 text-xs block">Atorvastatin 20mg (Lipitor)</span>
              <p class="text-xs text-slate-600 mt-0.5">Take 1 tablet at bedtime daily after dinner for 30 days.</p>
              <p class="text-[10px] text-teal-700 font-semibold mt-1">Prescribed by Dr. Vikram Malhotra</p>
            </div>
          </div>
        </div>

        <!-- Pathology Lab Findings -->
        <div class="bg-white rounded-xl border border-slate-200/80 shadow-card p-6 space-y-4">
          <div class="flex items-center justify-between pb-2 border-b border-slate-100">
            <div class="flex items-center gap-2">
              <i data-lucide="flask-conical" class="h-4 w-4 text-purple-600"></i>
              <h3 class="text-sm font-bold text-slate-900">Recent Diagnostic Investigation</h3>
            </div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">APPROVED</span>
          </div>

          <div class="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-2">
            <span class="font-bold text-emerald-950 text-xs block">Lipid Profile & Serum Cholesterol</span>
            <p class="text-xs text-emerald-900">Total Cholesterol: 168 mg/dL • LDL: 89 mg/dL (Optimal) • HDL: 48 mg/dL</p>
            <p class="text-[11px] text-emerald-700 font-medium">Pathologist remark: Target lipid control reached. Continue statin therapy.</p>
            <div class="pt-2 flex items-center justify-between border-t border-emerald-200 text-[10px] text-emerald-800">
              <span>Verified: Pathologist Anita Joseph</span>
              <button onclick="HMS.toast('Diagnostic Report PDF downloaded to device', 'success')" class="font-bold underline">Download PDF Report</button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // Initialize Chart.js for Admin view
  initAdminCharts() {
    const canvas1 = document.getElementById("patientRevenueChart");
    if (canvas1) {
      const ctx1 = canvas1.getContext("2d");
      const months = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
      const patientData = [120, 145, 190, 230, 280, 340];
      const revenueData = [420, 510, 640, 780, 910, 1050];

      const blueGradient = ctx1.createLinearGradient(0, 0, 0, 260);
      blueGradient.addColorStop(0, "rgba(37, 99, 235, 0.25)");
      blueGradient.addColorStop(1, "rgba(37, 99, 235, 0.0)");

      const tealGradient = ctx1.createLinearGradient(0, 0, 0, 260);
      tealGradient.addColorStop(0, "rgba(13, 148, 136, 0.25)");
      tealGradient.addColorStop(1, "rgba(13, 148, 136, 0.0)");

      new Chart(ctx1, {
        type: "line",
        data: {
          labels: months,
          datasets: [
            {
              label: "Patients",
              data: patientData,
              borderColor: "#2563eb",
              backgroundColor: blueGradient,
              fill: true,
              tension: 0.4,
              borderWidth: 2,
              pointRadius: 3,
            },
            {
              label: "Revenue (₹k)",
              data: revenueData,
              borderColor: "#0d9488",
              backgroundColor: tealGradient,
              fill: true,
              tension: 0.4,
              borderWidth: 2,
              pointRadius: 3,
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "#0f2336",
              titleColor: "#ffffff",
              bodyColor: "#ffffff",
              cornerRadius: 8,
              padding: 10,
            }
          },
          scales: {
            x: { grid: { display: false } },
            y: { grid: { color: "#f1f5f9" } }
          }
        }
      });
    }

    const canvas2 = document.getElementById("wardOccupancyChart");
    if (canvas2) {
      const ctx2 = canvas2.getContext("2d");
      new Chart(ctx2, {
        type: "bar",
        data: {
          labels: ["ICU-A", "PRIV-1", "GEN-2"],
          datasets: [{
            data: [50, 33, 25],
            backgroundColor: "#0f2b48",
            borderRadius: 4,
          }]
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "#0f2336",
              callbacks: {
                label: (ctx) => `${ctx.raw}% Occupied`
              }
            }
          },
          scales: {
            x: { max: 100, grid: { color: "#f1f5f9" } },
            y: { grid: { display: false } }
          }
        }
      });
    }
  }
};

// Auto-run on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  HMS.getData();
  HMS.renderLayout();
  if (document.getElementById("dashboardContentArea")) {
    HMS.renderDashboard();
  }
});
