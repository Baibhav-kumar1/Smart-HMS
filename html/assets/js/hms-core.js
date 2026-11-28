/**
 * Smart HMS - Core Browser Runtime & Data Engine
 * Pixel-perfect Tailwind & Lucide layout matching Next.js 15
 */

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
    { id: "pat_1", mrn: "MRN-2026-001", hospitalId: "APEX-MAIN", name: "Rohit Deshmukh", age: 48, gender: "Male", phone: "+91 98201 12345", dept: "Cardiology", doctor: "Dr. Vikram Malhotra", admissionDate: "2026-11-25", bed: "ICU-A-01", status: "ADMITTED", triage: "RED" },
    { id: "pat_2", mrn: "MRN-2026-002", hospitalId: "APEX-MAIN", name: "Meera Krishnan", age: 34, gender: "Female", phone: "+91 98450 67890", dept: "General Medicine", doctor: "Dr. Ananya Sharma", admissionDate: "2026-11-26", bed: "PRIV-101", status: "ADMITTED", triage: "YELLOW" },
    { id: "pat_3", mrn: "MRN-2026-003", hospitalId: "APEX-MAIN", name: "Arjun Verma", age: 62, gender: "Male", phone: "+91 99100 45678", dept: "Neurology", doctor: "Dr. Rajesh Iyer", admissionDate: "2026-11-27", bed: "ICU-A-02", status: "ADMITTED", triage: "RED" },
    { id: "pat_4", mrn: "MRN-2026-004", hospitalId: "APEX-MAIN", name: "Suman Roy", age: 29, gender: "Female", phone: "+91 98311 23456", dept: "Pediatrics", doctor: "Dr. Priya Deshmukh", admissionDate: "2026-11-28", bed: "GEN-204", status: "ADMITTED", triage: "GREEN" },
    { id: "pat_5", mrn: "MRN-2026-005", hospitalId: "METRO-01", name: "Amitabh Sen", age: 55, gender: "Male", phone: "+91 98202 34567", dept: "General Surgery", doctor: "Dr. Rohan Varma", admissionDate: "2026-11-27", bed: "M-ICU-01", status: "ADMITTED", triage: "YELLOW" }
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

  switchRole(role) {
    const data = this.getData();
    data.activeRole = role;
    this.saveData(data);
    window.location.reload();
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
      status: "ADMITTED"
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
  renderLayout(activePage = "dashboard.html") {
    const currentHosp = this.getCurrentHospital();
    const data = this.getData();
    const currentRole = this.getCurrentRole();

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

          <!-- Role Switcher Dropdown -->
          <div class="relative" id="roleDropdownWrapper">
            <button
              id="roleDropdownBtn"
              class="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 transition-colors shadow-xs"
            >
              <div class="flex items-center gap-1.5">
                <i data-lucide="shield" class="h-3.5 w-3.5 text-navy-800"></i>
                <span class="text-xs font-semibold text-slate-800 hidden sm:inline">
                  ${currentRole.replace("_", " ")}
                </span>
              </div>
              <i data-lucide="chevron-down" class="h-3 w-3 text-slate-400"></i>
            </button>

            <div id="roleDropdownMenu" class="hidden absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-card border border-slate-200 py-1.5 z-50">
              <div class="px-3 py-1.5 border-b border-slate-100">
                <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Select User Persona</span>
              </div>
              ${["HOSPITAL_ADMIN", "DOCTOR", "NURSE", "PHARMACIST", "LAB_TECH", "CASHIER", "PATIENT"].map(r => `
                <button
                  onclick="HMS.switchRole('${r}')"
                  class="w-full px-3 py-1.5 text-left text-xs font-medium flex items-center justify-between ${
                    r === currentRole ? 'bg-navy-900 text-white font-bold' : 'text-slate-700 hover:bg-slate-50'
                  }"
                >
                  <span>${r.replace("_", " ")}</span>
                  ${r === currentRole ? `<i data-lucide="check" class="h-3.5 w-3.5 text-teal-400"></i>` : ''}
                </button>
              `).join("")}
            </div>
          </div>

          <!-- Central Notification Center -->
          <button class="relative p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors" onclick="HMS.toast('All systems operational. No unread critical alerts.', 'primary')">
            <i data-lucide="bell" class="h-4 w-4"></i>
            <span class="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
          </button>

          <!-- User Profile Avatar -->
          <div class="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div class="h-8 w-8 rounded-full bg-navy-800 text-white font-semibold flex items-center justify-center text-xs shadow-xs">
              V
            </div>
            <div class="hidden lg:block text-left">
              <p class="text-xs font-semibold text-slate-900 truncate max-w-[120px]">Dr. Vikram Malhotra</p>
              <p class="text-[10px] text-slate-500 capitalize">${currentRole.replace("_", " ").toLowerCase()}</p>
            </div>
          </div>
        </div>
      `;
    }

    // 2. Exact Sidebar
    const sidebarEl = document.getElementById("hmsSidebar");
    if (sidebarEl) {
      sidebarEl.className = "hidden md:flex flex-col border-r border-slate-200/90 bg-white transition-all duration-300 relative select-none w-64 shrink-0";
      
      const navItems = [
        { href: "dashboard.html", icon: "layout-dashboard", title: "Main Dashboard" },
        { href: "emergency.html", icon: "shield-alert", title: "Emergency & Triage", badge: "24/7" },
        { href: "patients.html", icon: "users", title: "Patients Registry" },
        { href: "beds.html", icon: "bed-double", title: "Ward & Bed Matrix" },
        { href: "pharmacy.html", icon: "pill", title: "Pharmacy & Stocks" },
        { href: "laboratory.html", icon: "flask-conical", title: "Laboratory & Diagnostics" },
        { href: "billing.html", icon: "receipt", title: "Billing & Invoices" },
        { href: "doctors.html", icon: "user-check", title: "Doctors Directory" },
        { href: "sign-in.html", icon: "building-2", title: "Switch Hospital" }
      ];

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
          ${navItems.map(item => {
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
  }
};

// Auto-run on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  HMS.getData();
  HMS.renderLayout();
});
