/**
 * Smart HMS - Core Browser Runtime & Data Engine
 * Powered by LocalStorage with multi-tenant hospital support,
 * real-time bed management, pharmacy inventory, and Razorpay simulation.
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

// Singleton Controller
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
      console.warn("Using in-memory HMS fallback:", e);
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

  // Patients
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

    // If bed assigned, mark bed as occupied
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

  // Beds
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

  // Invoices & Billing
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

  // Medicines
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

  // Doctors
  getDoctors() {
    const data = this.getData();
    return data.doctors.filter(d => d.hospitalId === data.activeHospitalId);
  },

  // Labs
  getLabTests() {
    const data = this.getData();
    return data.labTests.filter(l => l.hospitalId === data.activeHospitalId);
  },

  // Emergency
  getEmergency() {
    const data = this.getData();
    return data.emergency.filter(e => e.hospitalId === data.activeHospitalId);
  },

  // Notification Toast Helper
  toast(message, type = "success") {
    const container = document.getElementById("toastContainer") || (() => {
      const div = document.createElement("div");
      div.id = "toastContainer";
      div.className = "toast-container position-fixed bottom-0 end-0 p-3";
      div.style.zIndex = "99999";
      document.body.appendChild(div);
      return div;
    })();

    const toastEl = document.createElement("div");
    const bgClass = type === "success" ? "text-bg-success" : type === "danger" ? "text-bg-danger" : "text-bg-primary";
    toastEl.className = `toast align-items-center ${bgClass} border-0 show shadow-lg`;
    toastEl.setAttribute("role", "alert");
    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body fw-semibold py-3 px-3">
          ${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    `;
    container.appendChild(toastEl);
    setTimeout(() => {
      toastEl.classList.remove("show");
      setTimeout(() => toastEl.remove(), 400);
    }, 3500);
  },

  // Renders standard header and sidebar across all HTML pages
  renderLayout(activePageTitle = "Dashboard") {
    const currentHosp = this.getCurrentHospital();
    const data = this.getData();
    const currentRole = this.getCurrentRole();

    // Top Navigation
    const headerEl = document.getElementById("hmsHeader");
    if (headerEl) {
      headerEl.innerHTML = `
        <div class="d-flex align-items-center justify-content-between w-100">
          <div class="d-flex align-items-center gap-3">
            <button class="btn btn-sm btn-outline-secondary d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebarOffcanvas">
              <i class="bi bi-list fs-5"></i>
            </button>
            <div class="d-flex align-items-center gap-2">
              <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-1.5 fw-bold">
                <i class="bi bi-hospital me-1"></i> ${currentHosp.code}
              </span>
              <div class="dropdown">
                <button class="btn btn-sm btn-light border dropdown-toggle fw-bold text-dark text-start" type="button" data-bs-toggle="dropdown">
                  ${currentHosp.name} <span class="badge text-bg-secondary ms-1">${currentHosp.city}</span>
                </button>
                <ul class="dropdown-menu shadow-lg">
                  <li class="dropdown-header text-uppercase fs-7 fw-bold">Select Active Facility</li>
                  ${data.hospitals.map(h => `
                    <li>
                      <a class="dropdown-item d-flex align-items-center justify-content-between ${h.id === currentHosp.id ? 'active fw-bold' : ''}" 
                         href="javascript:void(0)" onclick="HMS.switchHospital('${h.id}')">
                        <span><i class="bi bi-building me-2"></i>${h.name}</span>
                        <small class="text-muted ms-2">${h.city}</small>
                      </a>
                    </li>
                  `).join("")}
                  <li><hr class="dropdown-divider"></li>
                  <li>
                    <a class="dropdown-item text-primary fw-semibold" href="sign-in.html">
                      <i class="bi bi-plus-circle me-2"></i>Switch or Join Facility...
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div class="d-flex align-items-center gap-3">
            <!-- Role Switcher -->
            <div class="dropdown d-none d-sm-block">
              <button class="btn btn-sm btn-outline-dark dropdown-toggle fw-semibold" type="button" data-bs-toggle="dropdown">
                <i class="bi bi-person-badge me-1"></i> Role: <strong>${currentRole.replace('_', ' ')}</strong>
              </button>
              <ul class="dropdown-menu dropdown-menu-end shadow-sm">
                <li class="dropdown-header text-uppercase fs-7 fw-bold">Switch Simulation Role</li>
                ${["HOSPITAL_ADMIN", "DOCTOR", "NURSE", "PHARMACIST", "LAB_TECH", "CASHIER", "PATIENT"].map(r => `
                  <li>
                    <a class="dropdown-item ${r === currentRole ? 'active fw-bold' : ''}" href="javascript:void(0)" onclick="HMS.switchRole('${r}')">
                      ${r.replace('_', ' ')}
                    </a>
                  </li>
                `).join("")}
              </ul>
            </div>

            <!-- Emergency Alert Pill -->
            <a href="emergency.html" class="btn btn-sm btn-danger fw-bold pulse-badge shadow-sm">
              <i class="bi bi-exclamation-triangle-fill me-1"></i> CODE BLUE
            </a>
          </div>
        </div>
      `;
    }

    // Sidebar Navigation
    const sidebarItems = [
      { href: "dashboard.html", icon: "bi-speedometer2", label: "Dashboard" },
      { href: "beds.html", icon: "bi-hospital", label: "Bed Matrix & ICU" },
      { href: "billing.html", icon: "bi-credit-card-2-front", label: "Billing & Razorpay" },
      { href: "patients.html", icon: "bi-people", label: "Patients & EMR" },
      { href: "pharmacy.html", icon: "bi-capsule", label: "Pharmacy Stock" },
      { href: "doctors.html", icon: "bi-person-badge", label: "Doctors & OPD" },
      { href: "emergency.html", icon: "bi-heart-pulse", label: "Emergency Triage" },
      { href: "laboratory.html", icon: "bi-clipboard2-pulse", label: "Laboratory" },
      { href: "sign-in.html", icon: "bi-box-arrow-right", label: "Switch Hospital" }
    ];

    const makeNavLinks = () => sidebarItems.map(item => {
      const isActive = window.location.pathname.endsWith(item.href) || 
                      (item.href === "dashboard.html" && (window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/")));
      return `
        <li class="nav-item">
          <a class="nav-link py-2.5 px-3 rounded-3 d-flex align-items-center gap-2.5 ${isActive ? 'active bg-primary text-white fw-bold shadow-sm' : 'text-slate-600 hover-bg-slate'}" 
             href="${item.href}">
            <i class="bi ${item.icon} fs-5"></i>
            <span>${item.label}</span>
          </a>
        </li>
      `;
    }).join("");

    const sidebarEl = document.getElementById("hmsSidebar");
    if (sidebarEl) {
      sidebarEl.innerHTML = `
        <div class="p-3 border-bottom d-flex align-items-center gap-2">
          <div class="h-9 w-9 rounded-3 bg-primary text-white d-flex align-items-center justify-content-center shadow-sm">
            <i class="bi bi-heart-pulse-fill fs-5"></i>
          </div>
          <div>
            <h6 class="mb-0 fw-bold text-dark lh-sm">Smart HMS</h6>
            <small class="text-muted fs-8 fw-semibold text-uppercase tracking-wider">Enterprise HTML</small>
          </div>
        </div>
        <div class="p-3">
          <ul class="nav nav-pills flex-column gap-1">
            ${makeNavLinks()}
          </ul>
        </div>
        <div class="mt-auto p-3 border-top bg-light-subtle">
          <div class="d-flex align-items-center gap-2">
            <div class="rounded-circle bg-success text-white p-1 d-flex align-items-center justify-content-center" style="width: 28px; height: 28px;">
              <i class="bi bi-shield-check fs-6"></i>
            </div>
            <div>
              <div class="fw-bold fs-7 text-dark">Standalone Edition</div>
              <div class="text-muted fs-8">100% Zero-Server HTML</div>
            </div>
          </div>
        </div>
      `;
    }
  }
};

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  HMS.getData();
  HMS.renderLayout();
});
