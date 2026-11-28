import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding for Smart Hospital Management System...");

  // Clean existing records in correct relation order
  await prisma.auditLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.leave.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.invoiceItem.deleteMany();
  await prisma.medicineDispenseLog.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.discharge.deleteMany();
  await prisma.admission.deleteMany();
  await prisma.bed.deleteMany();
  await prisma.room.deleteMany();
  await prisma.ward.deleteMany();
  await prisma.labReport.deleteMany();
  await prisma.labRequest.deleteMany();
  await prisma.laboratoryTest.deleteMany();
  await prisma.pharmacyInventory.deleteMany();
  await prisma.prescriptionItem.deleteMany();
  await prisma.prescription.deleteMany();
  await prisma.medicine.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.diagnosis.deleteMany();
  await prisma.medicalRecord.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctorSchedule.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.nurse.deleteMany();
  await prisma.staff.deleteMany();
  await prisma.department.deleteMany();
  await prisma.user.deleteMany();
  await prisma.hospital.deleteMany();

  // 1. Hospital Foundation
  const hospital = await prisma.hospital.create({
    data: {
      name: "Apex International Super Specialty Hospital",
      code: "APEX-MAIN",
      slug: "apex-hospital",
      address: "Plot 42, Health City Boulevard, Sector 18",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110025",
      country: "India",
      phone: "+91 (011) 4988-7700",
      email: "contact@apexhealth.in",
      website: "https://apexhealth.in",
      currency: "INR",
      currencySymbol: "₹",
      taxRatePercent: 5.0,
      status: "ACTIVE",
    },
  });

  console.log(`✅ Hospital created: ${hospital.name}`);

  // 2. Departments
  const departmentsData = [
    { name: "Cardiology", code: "CARD", description: "Comprehensive heart and cardiovascular care", floor: "3rd Floor", icon: "HeartPulse" },
    { name: "Neurology", code: "NEUR", description: "Brain, spine and nervous system diagnostics and surgery", floor: "4th Floor", icon: "Brain" },
    { name: "Orthopedics", code: "ORTH", description: "Joint replacements, sports medicine, and bone trauma", floor: "2nd Floor", icon: "Bone" },
    { name: "Pediatrics", code: "PEDI", description: "Child wellness, infant intensive care, and neonatal therapy", floor: "2nd Floor", icon: "Baby" },
    { name: "Emergency & Trauma", code: "EMER", description: "24/7 Level-1 trauma, resuscitation, and critical emergency response", floor: "Ground Floor", icon: "ShieldAlert" },
    { name: "General Medicine", code: "GMED", description: "Primary healthcare, internal medicine, and chronic disease management", floor: "1st Floor", icon: "Stethoscope" },
    { name: "Surgery", code: "SURG", description: "Minimally invasive, laparoscopic, and general surgical interventions", floor: "3rd Floor", icon: "Scissors" },
    { name: "Gynecology & Obstetrics", code: "GYNE", description: "Maternity care, fetal medicine, and women's wellness", floor: "2nd Floor", icon: "HeartHandshake" },
    { name: "Dermatology", code: "DERM", description: "Skin, hair, allergy testing and laser procedures", floor: "1st Floor", icon: "Sparkles" },
    { name: "Radiology", code: "RADI", description: "Advanced MRI, CT Scan, Ultrasound, and Digital X-Ray imaging", floor: "Basement 1", icon: "Activity" },
    { name: "Pathology & Lab", code: "PATH", description: "Fully automated clinical biochemistry, hematology, and histopathology", floor: "1st Floor", icon: "FlaskConical" },
    { name: "Dentistry", code: "DENT", description: "Dental implants, maxillofacial surgery, and oral hygiene", floor: "1st Floor", icon: "Smile" },
  ];

  const depts: Record<string, any> = {};
  for (const d of departmentsData) {
    const createdDept = await prisma.department.create({
      data: {
        hospitalId: hospital.id,
        name: d.name,
        code: d.code,
        description: d.description,
        floor: d.floor,
        icon: d.icon,
      },
    });
    depts[d.code] = createdDept;
  }
  console.log(`✅ 12 Departments created`);

  // 3. System Accounts for all 9 Roles
  // Super Admin
  const superAdminUser = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "superadmin@smarthms.local",
      name: "Dr. Alexander Wright",
      phone: "+91 98100 11001",
      role: "SUPER_ADMIN",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    },
  });

  // Hospital Admin
  const hospitalAdminUser = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "admin@smarthms.local",
      name: "Priya Sharma",
      phone: "+91 98100 22002",
      role: "HOSPITAL_ADMIN",
      avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
    },
  });

  // Doctor User 1 (Senior Cardiologist)
  const doctorUser1 = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "doctor@smarthms.local",
      name: "Dr. Rajesh Koothrappali",
      phone: "+91 98100 33003",
      role: "DOCTOR",
      avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150",
    },
  });

  const doctor1 = await prisma.doctor.create({
    data: {
      userId: doctorUser1.id,
      hospitalId: hospital.id,
      departmentId: depts["CARD"].id,
      licenseNumber: "MCI-CARD-2012-8874",
      specialization: "Senior Interventional Cardiologist",
      qualifications: "MBBS, MD (Cardiology), DM, FACC",
      experienceYears: 16,
      consultationFee: 1200.0,
      roomNumber: "Consultation Suite 302",
      bio: "Over 16 years of expertise in coronary angioplasty, heart failure management, and structural cardiology.",
    },
  });

  // Additional Doctors
  const doctorUser2 = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "dr.mehta@smarthms.local",
      name: "Dr. Aarti Mehta",
      phone: "+91 98100 33004",
      role: "DOCTOR",
      avatarUrl: "https://images.unsplash.com/photo-1594824813637-2303531b4632?w=150",
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      userId: doctorUser2.id,
      hospitalId: hospital.id,
      departmentId: depts["NEUR"].id,
      licenseNumber: "MCI-NEUR-2015-4421",
      specialization: "Neurosurgeon & Spine Specialist",
      qualifications: "MBBS, MS, MCh (Neurosurgery)",
      experienceYears: 12,
      consultationFee: 1500.0,
      roomNumber: "Suite 405",
      bio: "Pioneer in endoscopic spine surgeries and cerebrovascular interventions.",
    },
  });

  const doctorUser3 = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "dr.vikas@smarthms.local",
      name: "Dr. Vikas Deshmukh",
      phone: "+91 98100 33005",
      role: "DOCTOR",
      avatarUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150",
    },
  });

  const doctor3 = await prisma.doctor.create({
    data: {
      userId: doctorUser3.id,
      hospitalId: hospital.id,
      departmentId: depts["EMER"].id,
      licenseNumber: "MCI-EMER-2018-9902",
      specialization: "Trauma & Critical Care Specialist",
      qualifications: "MBBS, MEM (Emergency Medicine)",
      experienceYears: 9,
      consultationFee: 800.0,
      roomNumber: "Emergency Triage A-1",
      bio: "Lead emergency resuscitation director handling multi-casualty triage and advanced life support.",
    },
  });

  const doctorUser4 = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "dr.sneha@smarthms.local",
      name: "Dr. Sneha Roy",
      phone: "+91 98100 33006",
      role: "DOCTOR",
      avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150",
    },
  });

  const doctor4 = await prisma.doctor.create({
    data: {
      userId: doctorUser4.id,
      hospitalId: hospital.id,
      departmentId: depts["PEDI"].id,
      licenseNumber: "MCI-PEDI-2016-5512",
      specialization: "Senior Pediatrician & Neonatologist",
      qualifications: "MBBS, MD (Pediatrics), DNB",
      experienceYears: 11,
      consultationFee: 700.0,
      roomNumber: "Pediatric Clinic 204",
      bio: "Dedicated child care, developmental milestones, and pediatric emergency management.",
    },
  });

  // Doctor Schedules (Mon-Fri 09:00 - 17:00)
  for (const doc of [doctor1, doctor2, doctor3, doctor4]) {
    for (let day = 1; day <= 6; day++) {
      await prisma.doctorSchedule.create({
        data: {
          doctorId: doc.id,
          dayOfWeek: day,
          startTime: "09:00",
          endTime: "17:00",
          slotDurationMinutes: 30,
          isAvailable: true,
        },
      });
    }
  }

  // Nurse User
  const nurseUser = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "nurse@smarthms.local",
      name: "Nurse Sarah Jenkins",
      phone: "+91 98100 44004",
      role: "NURSE",
      avatarUrl: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150",
    },
  });

  await prisma.nurse.create({
    data: {
      userId: nurseUser.id,
      hospitalId: hospital.id,
      departmentId: depts["EMER"].id,
      licenseNumber: "NURSE-DEL-2017-7712",
      qualification: "B.Sc Nursing, Critical Care Specialist",
      shiftSchedule: "MORNING",
    },
  });

  // Receptionist User
  const receptionistUser = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "receptionist@smarthms.local",
      name: "Amit Verma",
      phone: "+91 98100 55005",
      role: "RECEPTIONIST",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    },
  });

  await prisma.staff.create({
    data: {
      userId: receptionistUser.id,
      hospitalId: hospital.id,
      departmentId: depts["GMED"].id,
      staffNumber: "STF-REC-001",
      designation: "Front Desk & Patient Intake Lead",
      employmentStatus: "FULL_TIME",
      salary: 45000,
    },
  });

  // Pharmacist User
  const pharmacistUser = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "pharmacist@smarthms.local",
      name: "Vikram Patel",
      phone: "+91 98100 66006",
      role: "PHARMACIST",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    },
  });

  await prisma.staff.create({
    data: {
      userId: pharmacistUser.id,
      hospitalId: hospital.id,
      staffNumber: "STF-PHARM-001",
      designation: "Chief Clinical Pharmacist",
      employmentStatus: "FULL_TIME",
      salary: 65000,
    },
  });

  // Lab Technician User
  const labTechUser = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "lab@smarthms.local",
      name: "Dr. Ananya Sen",
      phone: "+91 98100 77007",
      role: "LAB_TECHNICIAN",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    },
  });

  await prisma.staff.create({
    data: {
      userId: labTechUser.id,
      hospitalId: hospital.id,
      departmentId: depts["PATH"].id,
      staffNumber: "STF-LAB-001",
      designation: "Head Diagnostic Biochemist & Lab In-charge",
      employmentStatus: "FULL_TIME",
      salary: 70000,
    },
  });

  // Accountant User
  const accountantUser = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "accountant@smarthms.local",
      name: "Neha Gupta",
      phone: "+91 98100 88008",
      role: "ACCOUNTANT",
      avatarUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150",
    },
  });

  await prisma.staff.create({
    data: {
      userId: accountantUser.id,
      hospitalId: hospital.id,
      staffNumber: "STF-ACC-001",
      designation: "Senior Revenue Cycle & Billing Officer",
      employmentStatus: "FULL_TIME",
      salary: 60000,
    },
  });

  // Patient User
  const patientPortalUser = await prisma.user.create({
    data: {
      hospitalId: hospital.id,
      email: "patient@smarthms.local",
      name: "Rahul Sharma",
      phone: "+91 98100 99009",
      role: "PATIENT",
      avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    },
  });

  console.log(`✅ 9 Role-based primary users created`);

  // 4. Patients Registry
  const patientDataList = [
    {
      userId: patientPortalUser.id,
      patientNumber: "PAT-2026-0001",
      firstName: "Rahul",
      lastName: "Sharma",
      dateOfBirth: new Date("1989-06-15"),
      gender: "MALE",
      bloodGroup: "O+",
      phone: "+91 98100 99009",
      email: "patient@smarthms.local",
      address: "B-404, Maple Woods Residency, Vasant Kunj",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110070",
      emergencyContactName: "Kavita Sharma",
      emergencyContactPhone: "+91 98100 99010",
      emergencyRelation: "Spouse",
      allergies: "Penicillin, Sulfa drugs",
      chronicConditions: "Stage 1 Essential Hypertension, Mild Asthma",
      status: "ACTIVE",
    },
    {
      patientNumber: "PAT-2026-0002",
      firstName: "Sunita",
      lastName: "Kashyap",
      dateOfBirth: new Date("1974-11-22"),
      gender: "FEMALE",
      bloodGroup: "B+",
      phone: "+91 98711 44551",
      email: "sunita.k@gmail.com",
      address: "12/A, Defence Colony, Ring Road",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110024",
      emergencyContactName: "Ramesh Kashyap",
      emergencyContactPhone: "+91 98711 44552",
      emergencyRelation: "Husband",
      allergies: "Iodinated Contrast Media",
      chronicConditions: "Type 2 Diabetes Mellitus, Hyperlipidemia",
      status: "ADMITTED",
    },
    {
      patientNumber: "PAT-2026-0003",
      firstName: "Aarav",
      lastName: "Patel",
      dateOfBirth: new Date("2017-03-08"),
      gender: "MALE",
      bloodGroup: "A+",
      phone: "+91 98223 88990",
      email: "manish.patel@gmail.com",
      address: "Flat 202, Palm Meadows, Greater Kailash",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110048",
      emergencyContactName: "Manish Patel",
      emergencyContactPhone: "+91 98223 88990",
      emergencyRelation: "Father",
      allergies: "Peanuts",
      chronicConditions: "Childhood Wheezing",
      status: "ACTIVE",
    },
    {
      patientNumber: "PAT-2026-0004",
      firstName: "Gurpreet",
      lastName: "Singh",
      dateOfBirth: new Date("1965-08-30"),
      gender: "MALE",
      bloodGroup: "AB+",
      phone: "+91 99110 33445",
      email: "gurpreet.s65@yahoo.com",
      address: "H-88, Lajpat Nagar III",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110024",
      emergencyContactName: "Harpreet Kaur",
      emergencyContactPhone: "+91 99110 33446",
      emergencyRelation: "Wife",
      allergies: "Aspirin (NSAIDs)",
      chronicConditions: "Coronary Artery Disease, Prior PCI (2023)",
      status: "ADMITTED",
    },
    {
      patientNumber: "PAT-2026-0005",
      firstName: "Meenakshi",
      lastName: "Iyer",
      dateOfBirth: new Date("1996-01-14"),
      gender: "FEMALE",
      bloodGroup: "O-",
      phone: "+91 97188 55667",
      email: "meenakshi.iyer@outlook.com",
      address: "Tower 3, Apt 1102, Green Park Extension",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110016",
      emergencyContactName: "Siddharth Iyer",
      emergencyContactPhone: "+91 97188 55668",
      emergencyRelation: "Brother",
      allergies: "None known",
      chronicConditions: "Migraine with Aura",
      status: "ACTIVE",
    },
    {
      patientNumber: "PAT-2026-0006",
      firstName: "Mohammad",
      lastName: "Tariq",
      dateOfBirth: new Date("1982-05-19"),
      gender: "MALE",
      bloodGroup: "A-",
      phone: "+91 98119 66778",
      email: "m.tariq@gmail.com",
      address: "House 54, Nizamuddin East",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110013",
      emergencyContactName: "Farida Tariq",
      emergencyContactPhone: "+91 98119 66779",
      emergencyRelation: "Wife",
      allergies: "Dust mites, Ciprofloxacin",
      chronicConditions: "Chronic Kidney Disease Stage 2",
      status: "ACTIVE",
    },
    {
      patientNumber: "PAT-2026-0007",
      firstName: "Deepika",
      lastName: "Menon",
      dateOfBirth: new Date("1991-09-03"),
      gender: "FEMALE",
      bloodGroup: "B-",
      phone: "+91 99990 12345",
      email: "deepika.m@gmail.com",
      address: "C-14, Hauz Khas Enclave",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110016",
      emergencyContactName: "Karan Menon",
      emergencyContactPhone: "+91 99990 12346",
      emergencyRelation: "Husband",
      allergies: "None",
      chronicConditions: "Hypothyroidism",
      status: "ACTIVE",
    },
    {
      patientNumber: "PAT-2026-0008",
      firstName: "Vijay",
      lastName: "Chawla",
      dateOfBirth: new Date("1958-12-10"),
      gender: "MALE",
      bloodGroup: "O+",
      phone: "+91 98101 77889",
      email: "v.chawla@gmail.com",
      address: "Pocket 1, Sector 23, Dwarka",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110077",
      emergencyContactName: "Nitin Chawla",
      emergencyContactPhone: "+91 98101 77890",
      emergencyRelation: "Son",
      allergies: "Codeine",
      chronicConditions: "Osteoarthritis bilateral knees, Hypertension",
      status: "ACTIVE",
    },
  ];

  const patients: any[] = [];
  for (const p of patientDataList) {
    const createdPatient = await prisma.patient.create({
      data: {
        hospitalId: hospital.id,
        ...p,
      },
    });
    patients.push(createdPatient);
  }
  console.log(`✅ ${patients.length} Patient records created`);

  // 5. Wards, Rooms & Bed Matrix
  const wardsConfig = [
    { name: "Intensive Care Unit (ICU)", code: "ICU-A", floor: "3rd Floor", totalBeds: 6 },
    { name: "Emergency & Trauma Ward", code: "EMER-W", floor: "Ground Floor", totalBeds: 8 },
    { name: "General Inpatient Ward", code: "GEN-1", floor: "2nd Floor", totalBeds: 12 },
    { name: "Deluxe Private Ward", code: "PRIV-1", floor: "4th Floor", totalBeds: 6 },
  ];

  const beds: any[] = [];
  for (const w of wardsConfig) {
    const ward = await prisma.ward.create({
      data: {
        hospitalId: hospital.id,
        name: w.name,
        code: w.code,
        floor: w.floor,
        totalBeds: w.totalBeds,
      },
    });

    // Create 2 rooms per ward
    for (let r = 1; r <= 2; r++) {
      const roomType = w.code.includes("ICU") ? "ICU" : w.code.includes("EMER") ? "EMERGENCY" : w.code.includes("PRIV") ? "PRIVATE" : "GENERAL";
      const roomRate = roomType === "ICU" ? 5000 : roomType === "EMERGENCY" ? 2500 : roomType === "PRIVATE" ? 4000 : 1500;
      
      const room = await prisma.room.create({
        data: {
          hospitalId: hospital.id,
          wardId: ward.id,
          roomNumber: `${w.code}-RM${r}`,
          type: roomType,
          dailyRate: roomRate,
          floor: w.floor,
        },
      });

      // Create beds in room
      const bedsPerRoom = Math.ceil(w.totalBeds / 2);
      for (let b = 1; b <= bedsPerRoom; b++) {
        const bedNum = `${w.code}-R${r}-B${b}`;
        const bed = await prisma.bed.create({
          data: {
            hospitalId: hospital.id,
            wardId: ward.id,
            roomId: room.id,
            bedNumber: bedNum,
            type: roomType === "ICU" ? "CRITICAL_CARE" : "STANDARD",
            status: "AVAILABLE",
            dailyCharge: roomRate,
          },
        });
        beds.push(bed);
      }
    }
  }
  console.log(`✅ ${beds.length} Hospital Beds created across Wards`);

  // 6. Inpatient Admissions for 2 patients
  // Sunita Kashyap in ICU Bed
  const icuBed = beds[0];
  await prisma.bed.update({ where: { id: icuBed.id }, data: { status: "OCCUPIED" } });
  const admission1 = await prisma.admission.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[1].id, // Sunita Kashyap
      doctorId: doctor1.id,
      bedId: icuBed.id,
      admissionNumber: "ADM-2026-0001",
      admissionDate: new Date(Date.now() - 48 * 3600 * 1000), // 2 days ago
      admittingDiagnosis: "Acute Coronary Syndrome with Troponin Elevation",
      status: "ADMITTED",
      emergencyAdmission: true,
    },
  });

  // Gurpreet Singh in General Bed
  const genBed = beds[14];
  await prisma.bed.update({ where: { id: genBed.id }, data: { status: "OCCUPIED" } });
  const admission2 = await prisma.admission.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[3].id, // Gurpreet Singh
      doctorId: doctor1.id,
      bedId: genBed.id,
      admissionNumber: "ADM-2026-0002",
      admissionDate: new Date(Date.now() - 24 * 3600 * 1000), // 1 day ago
      admittingDiagnosis: "Post-PCI Clinical Monitoring and Anticoagulation Adjustment",
      status: "ADMITTED",
      emergencyAdmission: false,
    },
  });

  // Reserve one bed and mark one under maintenance to test bed matrix statuses
  await prisma.bed.update({ where: { id: beds[1].id }, data: { status: "RESERVED" } });
  await prisma.bed.update({ where: { id: beds[2].id }, data: { status: "UNDER_MAINTENANCE" } });

  console.log(`✅ Inpatient admissions and Bed status matrix configured`);

  // 7. Pharmacy Inventory & Medicines
  const medicinesData = [
    { name: "Augmentin 625 Duo", genericName: "Amoxicillin + Potassium Clavulanate", manufacturer: "GSK", category: "Antibiotic", dosageForm: "TABLET", strength: "625mg", unitPrice: 210, purchasePrice: 155, stock: 120, reorder: 25 },
    { name: "Azithral 500", genericName: "Azithromycin", manufacturer: "Alembic", category: "Antibiotic", dosageForm: "TABLET", strength: "500mg", unitPrice: 140, purchasePrice: 95, stock: 80, reorder: 20 },
    { name: "Telma 40", genericName: "Telmisartan", manufacturer: "Glenmark", category: "Antihypertensive", dosageForm: "TABLET", strength: "40mg", unitPrice: 110, purchasePrice: 72, stock: 15, reorder: 30 }, // LOW STOCK!
    { name: "Atorva 20", genericName: "Atorvastatin Calcium", manufacturer: "Zydus Cadila", category: "Lipid Lowering", dosageForm: "TABLET", strength: "20mg", unitPrice: 185, purchasePrice: 125, stock: 95, reorder: 20 },
    { name: "Ecosprin 75", genericName: "Aspirin Gastro-Resistant", manufacturer: "USV Ltd", category: "Antiplatelet", dosageForm: "TABLET", strength: "75mg", unitPrice: 32, purchasePrice: 18, stock: 250, reorder: 40 },
    { name: "Pan 40", genericName: "Pantoprazole Gastro-resistant", manufacturer: "Alkem", category: "Gastrointestinal", dosageForm: "TABLET", strength: "40mg", unitPrice: 98, purchasePrice: 62, stock: 180, reorder: 30 },
    { name: "Metformin 500 SR", genericName: "Metformin Hydrochloride", manufacturer: "Sun Pharma", category: "Antidiabetic", dosageForm: "TABLET", strength: "500mg", unitPrice: 45, purchasePrice: 28, stock: 12, reorder: 25 }, // LOW STOCK!
    { name: "Dolo 650", genericName: "Paracetamol", manufacturer: "Micro Labs", category: "Analgesic / Antipyretic", dosageForm: "TABLET", strength: "650mg", unitPrice: 35, purchasePrice: 20, stock: 350, reorder: 50 },
    { name: "Monocef 1g IV", genericName: "Ceftriaxone Sodium", manufacturer: "Aristo", category: "Injectable Antibiotic", dosageForm: "INJECTION", strength: "1000mg", unitPrice: 85, purchasePrice: 52, stock: 60, reorder: 15 },
    { name: "Budecort 0.5mg Respules", genericName: "Budesonide Inhalation Suspension", manufacturer: "Cipla", category: "Respiratory", dosageForm: "RESPULE", strength: "0.5mg/2ml", unitPrice: 165, purchasePrice: 110, stock: 45, reorder: 15 },
    { name: "Clopilet 75", genericName: "Clopidogrel Bisulfate", manufacturer: "Sun Pharma", category: "Antiplatelet", dosageForm: "TABLET", strength: "75mg", unitPrice: 115, purchasePrice: 78, stock: 70, reorder: 20 },
    { name: "Glycomet GP 1", genericName: "Glimepiride + Metformin", manufacturer: "USV", category: "Antidiabetic", dosageForm: "TABLET", strength: "1mg/500mg", unitPrice: 130, purchasePrice: 85, stock: 55, reorder: 20 },
  ];

  const createdMedicines: any[] = [];
  for (const m of medicinesData) {
    const med = await prisma.medicine.create({
      data: {
        hospitalId: hospital.id,
        name: m.name,
        genericName: m.genericName,
        manufacturer: m.manufacturer,
        category: m.category,
        dosageForm: m.dosageForm,
        strength: m.strength,
        unitPrice: m.unitPrice,
        purchasePrice: m.purchasePrice,
        requiresPrescription: true,
      },
    });
    createdMedicines.push(med);

    // Create Inventory batch
    await prisma.pharmacyInventory.create({
      data: {
        hospitalId: hospital.id,
        medicineId: med.id,
        batchNumber: `BAT-${Math.floor(1000 + Math.random() * 9000)}`,
        expiryDate: new Date(Date.now() + 180 * 24 * 3600 * 1000), // 6 months in future
        quantityInStock: m.stock,
        reorderLevel: m.reorder,
        rackLocation: `Bay ${m.category.charAt(0)}-${Math.floor(1 + Math.random() * 4)}`,
        status: m.stock <= m.reorder ? "LOW_STOCK" : "IN_STOCK",
      },
    });
  }
  console.log(`✅ 12 Pharmacy Medicines & Inventory Batches seeded with low stock triggers`);

  // 8. Laboratory Tests Catalog
  const labTestsData = [
    { name: "Complete Blood Count (CBC) with ESR", code: "CBC-01", category: "HEMATOLOGY", normalRange: "Hb: 13.0-17.0 g/dL, WBC: 4000-11000 /mcL, Platelets: 1.5-4.5 Lakh/mcL", unit: "g/dL", price: 450, turnaroundHours: 3 },
    { name: "Comprehensive Lipid Profile", code: "LIPID-01", category: "BIOCHEMISTRY", normalRange: "Total Chol: <200 mg/dL, HDL: >40 mg/dL, LDL: <100 mg/dL, Triglycerides: <150 mg/dL", unit: "mg/dL", price: 850, turnaroundHours: 4 },
    { name: "Liver Function Test (LFT)", code: "LFT-01", category: "BIOCHEMISTRY", normalRange: "Bilirubin: 0.2-1.2 mg/dL, SGOT/AST: <40 U/L, SGPT/ALT: <45 U/L, Alk Phos: 44-147 U/L", unit: "U/L", price: 750, turnaroundHours: 4 },
    { name: "Kidney Function Test (KFT / RFT)", code: "KFT-01", category: "BIOCHEMISTRY", normalRange: "Serum Creatinine: 0.7-1.3 mg/dL, Blood Urea: 15-40 mg/dL, Uric Acid: 3.5-7.2 mg/dL", unit: "mg/dL", price: 650, turnaroundHours: 4 },
    { name: "HbA1c (Glycosylated Hemoglobin)", code: "HBA1C-01", category: "BIOCHEMISTRY", normalRange: "Normal: <5.7%, Prediabetes: 5.7-6.4%, Diabetes: >=6.5%", unit: "%", price: 600, turnaroundHours: 3 },
    { name: "High-Sensitivity Cardiac Troponin-I", code: "TROP-I", category: "CARDIOLOGY", normalRange: "<0.04 ng/mL (Normal), >=0.4 ng/mL (Myocardial Infarction)", unit: "ng/mL", price: 1200, turnaroundHours: 1 },
    { name: "Thyroid Profile (T3, T4, TSH)", code: "THY-01", category: "BIOCHEMISTRY", normalRange: "TSH: 0.4-4.5 mIU/L, Total T3: 80-200 ng/dL, Total T4: 5.0-12.0 mcg/dL", unit: "mIU/L", price: 900, turnaroundHours: 5 },
    { name: "Digital Chest X-Ray PA View", code: "XRAY-CHEST", category: "RADIOLOGY", normalRange: "Bilateral lung fields clear, normal cardiothoracic ratio (<50%)", unit: "Imaging", price: 500, turnaroundHours: 2 },
  ];

  const createdLabTests: any[] = [];
  for (const t of labTestsData) {
    const test = await prisma.laboratoryTest.create({
      data: {
        hospitalId: hospital.id,
        name: t.name,
        code: t.code,
        category: t.category,
        normalRange: t.normalRange,
        unit: t.unit,
        price: t.price,
        turnaroundHours: t.turnaroundHours,
      },
    });
    createdLabTests.push(test);
  }
  console.log(`✅ 8 Standard Diagnostic Tests cataloged`);

  // 9. Appointments & Clinical Consultations
  const today = new Date();
  const appointment1 = await prisma.appointment.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[0].id, // Rahul Sharma
      doctorId: doctor1.id, // Dr. Rajesh Koothrappali
      departmentId: depts["CARD"].id,
      appointmentDate: today,
      timeSlot: "10:30 AM",
      status: "COMPLETED",
      type: "CONSULTATION",
      reason: "Follow-up for blood pressure medication titration and routine ECG",
      consultationFee: 1200.0,
      isPaid: true,
      tokenNumber: 101,
    },
  });

  const appointment2 = await prisma.appointment.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[2].id, // Aarav Patel
      doctorId: doctor4.id, // Dr. Sneha Roy (Pediatrics)
      departmentId: depts["PEDI"].id,
      appointmentDate: today,
      timeSlot: "11:30 AM",
      status: "CHECKED_IN",
      type: "CONSULTATION",
      reason: "Persistent nighttime cough and mild wheeze",
      consultationFee: 700.0,
      isPaid: true,
      tokenNumber: 102,
    },
  });

  const appointment3 = await prisma.appointment.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[4].id, // Meenakshi Iyer
      doctorId: doctor2.id, // Dr. Aarti Mehta (Neurology)
      departmentId: depts["NEUR"].id,
      appointmentDate: today,
      timeSlot: "02:00 PM",
      status: "CONFIRMED",
      type: "CONSULTATION",
      reason: "Severe unilateral throbbing headache with photophobia",
      consultationFee: 1500.0,
      isPaid: false,
      tokenNumber: 103,
    },
  });

  const appointment4 = await prisma.appointment.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[5].id, // Mohammad Tariq
      doctorId: doctor1.id,
      departmentId: depts["CARD"].id,
      appointmentDate: today,
      timeSlot: "03:30 PM",
      status: "PENDING",
      type: "ROUTINE_CHECKUP",
      reason: "Quarterly cardiovascular assessment",
      consultationFee: 1200.0,
      isPaid: false,
      tokenNumber: 104,
    },
  });

  console.log(`✅ Real today's appointments created across statuses`);

  // 10. Electronic Medical Record (EMR) for Rahul Sharma
  const emr1 = await prisma.medicalRecord.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[0].id,
      doctorId: doctor1.id,
      appointmentId: appointment1.id,
      visitDate: today,
      chiefComplaint: "Presents for 3-month review of essential hypertension. Denies chest pain, palpitation, or orthopnea.",
      vitalSigns: JSON.stringify({
        bp: "128/82 mmHg",
        pulse: 74,
        temp: 98.4,
        spo2: 99,
        respiratoryRate: 16,
        weight: 74.5,
        height: 176,
        bmi: 24.1,
      }),
      doctorNotes: "Cardiovascular examination revealed normal S1, S2 without murmurs. Lungs clear to auscultation bilaterally. Blood pressure is well-controlled on current ACE-inhibitor regimen. Ordered lipid panel to verify LDL targets.",
      treatmentPlan: "Continue current lifestyle modifications. Restrict dietary sodium < 2.0g/day. Return for follow-up in 12 weeks.",
      followUpDate: new Date(Date.now() + 84 * 24 * 3600 * 1000),
    },
  });

  // Diagnosis
  await prisma.diagnosis.create({
    data: {
      medicalRecordId: emr1.id,
      condition: "Essential (Primary) Hypertension",
      icdCode: "I10",
      type: "PRIMARY",
      severity: "MODERATE",
      notes: "Stage 1, well maintained on Telmisartan therapy.",
    },
  });

  // Prescription
  const rx1 = await prisma.prescription.create({
    data: {
      hospitalId: hospital.id,
      medicalRecordId: emr1.id,
      patientId: patients[0].id,
      doctorId: doctor1.id,
      prescriptionNumber: "RX-2026-0001",
      notes: "Take strictly after breakfast with full glass of water.",
      status: "DISPENSED",
      dispensedAt: new Date(),
    },
  });

  await prisma.prescriptionItem.create({
    data: {
      prescriptionId: rx1.id,
      medicineId: createdMedicines[2].id, // Telma 40
      medicineName: "Telma 40 (Telmisartan 40mg)",
      dosage: "1 Tablet",
      frequency: "Once Daily (OD Morning)",
      durationDays: 30,
      instructions: "Take post breakfast",
      quantity: 30,
      dispensedQuantity: 30,
    },
  });

  await prisma.prescriptionItem.create({
    data: {
      prescriptionId: rx1.id,
      medicineId: createdMedicines[3].id, // Atorva 20
      medicineName: "Atorva 20 (Atorvastatin 20mg)",
      dosage: "1 Tablet",
      frequency: "Once Daily (OD Bedtime)",
      durationDays: 30,
      instructions: "Take after dinner at bedtime",
      quantity: 30,
      dispensedQuantity: 30,
    },
  });

  console.log(`✅ EMR, Diagnoses, and Prescriptions seeded`);

  // 11. Laboratory Requests & Completed Reports
  // Request for Rahul Sharma (Lipid Profile)
  const labReq1 = await prisma.labRequest.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[0].id,
      doctorId: doctor1.id,
      appointmentId: appointment1.id,
      testId: createdLabTests[1].id, // Lipid Profile
      priority: "ROUTINE",
      clinicalNotes: "Evaluate cardiovascular risk profile during hypertensive follow-up.",
      status: "APPROVED",
      sampleCollectionTime: new Date(Date.now() - 2 * 3600 * 1000),
    },
  });

  await prisma.labReport.create({
    data: {
      labRequestId: labReq1.id,
      hospitalId: hospital.id,
      testId: createdLabTests[1].id,
      patientId: patients[0].id,
      technicianName: "Dr. Ananya Sen",
      approvedById: labTechUser.id,
      resultSummary: "Desirable lipid levels achieved with statin therapy.",
      testValues: JSON.stringify({
        "Total Cholesterol": { value: 168, unit: "mg/dL", flag: "NORMAL", reference: "< 200" },
        "HDL Cholesterol": { value: 48, unit: "mg/dL", flag: "NORMAL", reference: "> 40" },
        "LDL Cholesterol": { value: 89, unit: "mg/dL", flag: "OPTIMAL", reference: "< 100" },
        "Serum Triglycerides": { value: 142, unit: "mg/dL", flag: "NORMAL", reference: "< 150" },
      }),
      normalRangeSnapshot: createdLabTests[1].normalRange,
      conclusion: "Target LDL cholesterol <100 achieved. Maintain current dosage.",
      approvedAt: new Date(),
    },
  });

  // Emergency Cardiac Troponin Request for Sunita Kashyap (Admitted in ICU)
  const labReq2 = await prisma.labRequest.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[1].id,
      doctorId: doctor1.id,
      testId: createdLabTests[5].id, // Troponin-I
      priority: "EMERGENCY",
      clinicalNotes: "Acute chest pain episode, r/o NSTEMI recurrence.",
      status: "APPROVED",
      sampleCollectionTime: new Date(Date.now() - 1 * 3600 * 1000),
    },
  });

  await prisma.labReport.create({
    data: {
      labRequestId: labReq2.id,
      hospitalId: hospital.id,
      testId: createdLabTests[5].id,
      patientId: patients[1].id,
      technicianName: "Dr. Ananya Sen",
      approvedById: labTechUser.id,
      resultSummary: "Elevated Troponin-I confirming ongoing myocardial strain.",
      testValues: JSON.stringify({
        "Cardiac Troponin-I": { value: 1.84, unit: "ng/mL", flag: "HIGH_ALERT", reference: "< 0.04" },
      }),
      normalRangeSnapshot: createdLabTests[5].normalRange,
      conclusion: "Significant elevation indicative of myocardial ischemia. Urgent cardiology review.",
      approvedAt: new Date(),
    },
  });

  console.log(`✅ Laboratory investigations and validated reports linked`);

  // 12. Billing & Invoices
  // Invoice 1 for Rahul Sharma (Consultation + Tests + Pharmacy) - PAID
  const inv1 = await prisma.invoice.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[0].id,
      invoiceNumber: "INV-2026-0001",
      issueDate: today,
      dueDate: today,
      subtotal: 2345.0,
      discount: 100.0,
      tax: 112.25,
      totalAmount: 2357.25,
      paidAmount: 2357.25,
      status: "PAID",
      notes: "Fully settled via UPI payment.",
    },
  });

  await prisma.invoiceItem.create({
    data: {
      invoiceId: inv1.id,
      itemType: "CONSULTATION",
      description: "Specialist Cardiology Consultation - Dr. Rajesh Koothrappali",
      quantity: 1,
      unitPrice: 1200.0,
      totalPrice: 1200.0,
    },
  });

  await prisma.invoiceItem.create({
    data: {
      invoiceId: inv1.id,
      itemType: "LAB_TEST",
      description: "Diagnostic Investigation: Lipid Profile Test",
      quantity: 1,
      unitPrice: 850.0,
      totalPrice: 850.0,
    },
  });

  await prisma.invoiceItem.create({
    data: {
      invoiceId: inv1.id,
      itemType: "PHARMACY",
      description: "Telma 40 (30 Tabs) + Atorva 20 (30 Tabs)",
      quantity: 1,
      unitPrice: 295.0,
      totalPrice: 295.0,
    },
  });

  // Payment Record
  await prisma.payment.create({
    data: {
      hospitalId: hospital.id,
      invoiceId: inv1.id,
      paymentNumber: "PAY-2026-0001",
      amount: 2357.25,
      paymentMethod: "UPI",
      transactionId: "UPI/20261128/99812481",
      receiptNumber: "REC-2026-0001",
      notes: "Settled via Google Pay UPI.",
      receivedByUserId: accountantUser.id,
    },
  });

  // Invoice 2 for Admitted Patient (Sunita Kashyap) - PARTIALLY PAID
  const inv2 = await prisma.invoice.create({
    data: {
      hospitalId: hospital.id,
      patientId: patients[1].id,
      admissionId: admission1.id,
      invoiceNumber: "INV-2026-0002",
      issueDate: today,
      dueDate: new Date(Date.now() + 3 * 24 * 3600 * 1000),
      subtotal: 16500.0,
      discount: 500.0,
      tax: 800.0,
      totalAmount: 16800.0,
      paidAmount: 10000.0,
      status: "PARTIALLY_PAID",
      notes: "Advance deposit collected during emergency ICU intake.",
    },
  });

  await prisma.invoiceItem.create({
    data: {
      invoiceId: inv2.id,
      itemType: "ROOM_CHARGE",
      description: "ICU Bed Daily Tariff (2 Nights @ ₹5000/day)",
      quantity: 2,
      unitPrice: 5000.0,
      totalPrice: 10000.0,
    },
  });

  await prisma.invoiceItem.create({
    data: {
      invoiceId: inv2.id,
      itemType: "LAB_TEST",
      description: "Emergency High-Sensitivity Cardiac Troponin-I",
      quantity: 1,
      unitPrice: 1200.0,
      totalPrice: 1200.0,
    },
  });

  await prisma.invoiceItem.create({
    data: {
      invoiceId: inv2.id,
      itemType: "PROCEDURE",
      description: "Continuous Multi-parameter ICU Monitoring & Nursing",
      quantity: 2,
      unitPrice: 2650.0,
      totalPrice: 5300.0,
    },
  });

  await prisma.payment.create({
    data: {
      hospitalId: hospital.id,
      invoiceId: inv2.id,
      paymentNumber: "PAY-2026-0002",
      amount: 10000.0,
      paymentMethod: "CARD",
      transactionId: "HDFC-POS-893120",
      receiptNumber: "REC-2026-0002",
      notes: "Credit card initial deposit by husband Ramesh Kashyap.",
      receivedByUserId: accountantUser.id,
    },
  });

  console.log(`✅ Invoices, Items, and Financial Payments recorded`);

  // 13. System Notifications
  const notificationsData = [
    {
      title: "Critical Lab Alert: Cardiac Troponin Elevation",
      message: "Patient Sunita Kashyap (ICU Bed ICU-A-R1-B1) has critical Troponin-I: 1.84 ng/mL.",
      type: "EMERGENCY",
      recipientRole: "DOCTOR",
      link: "/laboratory",
      isRead: false,
    },
    {
      title: "Low Pharmacy Stock Warning",
      message: "Telma 40mg and Metformin 500 SR have dropped below hospital reorder thresholds.",
      type: "PHARMACY_ALERT",
      recipientRole: "PHARMACIST",
      link: "/pharmacy",
      isRead: false,
    },
    {
      title: "Patient Checked In",
      message: "Aarav Patel has arrived at reception for appointment with Dr. Sneha Roy.",
      type: "APPOINTMENT",
      recipientRole: "DOCTOR",
      link: "/appointments",
      isRead: false,
    },
    {
      title: "Emergency Bed Occupancy: 85%",
      message: "High inpatient demand: 2 critical care beds remaining in ICU Ward A.",
      type: "SYSTEM",
      recipientRole: "HOSPITAL_ADMIN",
      link: "/beds",
      isRead: true,
    },
  ];

  for (const n of notificationsData) {
    await prisma.notification.create({
      data: {
        hospitalId: hospital.id,
        ...n,
      },
    });
  }
  console.log(`✅ Centralized Notifications seeded`);

  // 14. Audit Log Trail
  const auditLogsData = [
    {
      action: "PATIENT_ADMISSION",
      entityType: "Admission",
      entityId: admission1.id,
      details: JSON.stringify({ patient: "Sunita Kashyap", bed: icuBed.bedNumber, reason: "Acute Coronary Syndrome" }),
      userId: doctorUser1.id,
    },
    {
      action: "PRESCRIPTION_DISPENSED",
      entityType: "Prescription",
      entityId: rx1.id,
      details: JSON.stringify({ prescriptionNumber: rx1.prescriptionNumber, dispensedTo: "Rahul Sharma", itemsCount: 2 }),
      userId: pharmacistUser.id,
    },
    {
      action: "PAYMENT_COLLECTED",
      entityType: "Payment",
      entityId: inv1.id,
      details: JSON.stringify({ amount: 2357.25, method: "UPI", invoiceNumber: inv1.invoiceNumber }),
      userId: accountantUser.id,
    },
  ];

  for (const a of auditLogsData) {
    await prisma.auditLog.create({
      data: {
        hospitalId: hospital.id,
        ...a,
      },
    });
  }
  console.log(`✅ Audit Log trail recorded`);

  // ==========================================
  // SEED HOSPITAL 2: METRO CARE MULTI-SPECIALTY
  // ==========================================
  const metroHospital = await prisma.hospital.create({
    data: {
      name: "Metro Care Multi-Specialty Hospital",
      code: "METRO-01",
      slug: "metro-care",
      address: "Bandra Kurla Complex, Bandra East",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400051",
      country: "India",
      phone: "+91 (022) 6755-4300",
      email: "helpdesk@metrocare.in",
      website: "https://metrocare.in",
      currency: "INR",
      currencySymbol: "₹",
      taxRatePercent: 5.0,
      status: "ACTIVE",
    },
  });

  const metroDepts = await Promise.all([
    prisma.department.create({
      data: {
        hospitalId: metroHospital.id,
        name: "Cardiology & Vascular Center",
        code: "MC-CARD",
        floor: "2nd Floor",
        description: "Comprehensive cardiac and vascular critical care.",
      },
    }),
    prisma.department.create({
      data: {
        hospitalId: metroHospital.id,
        name: "Emergency & Trauma Center",
        code: "MC-EMER",
        floor: "Ground Floor",
        description: "24/7 Level-1 Resuscitation and emergency intake.",
      },
    }),
    prisma.department.create({
      data: {
        hospitalId: metroHospital.id,
        name: "Orthopedics & Joint Surgery",
        code: "MC-ORTH",
        floor: "3rd Floor",
        description: "Arthroplasty and sports medicine.",
      },
    }),
  ]);

  const metroAdminUser = await prisma.user.create({
    data: {
      hospitalId: metroHospital.id,
      email: "admin@metrocare.in",
      name: "Dr. Vikram Malhotra",
      role: "HOSPITAL_ADMIN",
      status: "ACTIVE",
    },
  });

  const metroDocUser = await prisma.user.create({
    data: {
      hospitalId: metroHospital.id,
      email: "dr.neha@metrocare.in",
      name: "Dr. Neha Kapoor",
      role: "DOCTOR",
      status: "ACTIVE",
    },
  });

  await prisma.doctor.create({
    data: {
      userId: metroDocUser.id,
      hospitalId: metroHospital.id,
      departmentId: metroDepts[0].id,
      licenseNumber: "MMC-2026-7890",
      specialization: "Consultant Cardiologist",
      qualifications: "MBBS, MD, DM (Cardiology)",
      experienceYears: 10,
      consultationFee: 750.0,
    },
  });

  const metroNurseUser = await prisma.user.create({
    data: {
      hospitalId: metroHospital.id,
      email: "priya@metrocare.in",
      name: "Sister Priya Nair",
      role: "NURSE",
      status: "ACTIVE",
    },
  });

  await prisma.nurse.create({
    data: {
      userId: metroNurseUser.id,
      hospitalId: metroHospital.id,
      departmentId: metroDepts[0].id,
      licenseNumber: "NUR-MUM-4401",
      qualification: "B.Sc Nursing, Critical Care",
      shiftSchedule: "MORNING",
    },
  });

  const metroReceptionUser = await prisma.user.create({
    data: {
      hospitalId: metroHospital.id,
      email: "reception@metrocare.in",
      name: "Amit Sharma",
      role: "RECEPTIONIST",
      status: "ACTIVE",
    },
  });

  await prisma.staff.create({
    data: {
      userId: metroReceptionUser.id,
      hospitalId: metroHospital.id,
      staffNumber: "STF-MC-001",
      designation: "Front Desk Coordinator",
    },
  });

  const metroPatient = await prisma.patient.create({
    data: {
      hospitalId: metroHospital.id,
      patientNumber: "PAT-MC-001",
      firstName: "Sunita",
      lastName: "Rao",
      dateOfBirth: new Date("1988-06-15"),
      gender: "FEMALE",
      bloodGroup: "B+",
      phone: "+91 98205 67890",
      email: "sunita.rao@gmail.com",
      status: "ACTIVE",
    },
  });

  const metroWard = await prisma.ward.create({
    data: {
      hospitalId: metroHospital.id,
      name: "Executive Care Ward",
      code: "MC-EXEC",
      floor: "2nd Floor",
      totalBeds: 6,
    },
  });

  const metroRoom = await prisma.room.create({
    data: {
      hospitalId: metroHospital.id,
      wardId: metroWard.id,
      roomNumber: "Room 201",
      type: "PRIVATE",
      dailyRate: 3500,
    },
  });

  for (let b = 1; b <= 6; b++) {
    await prisma.bed.create({
      data: {
        hospitalId: metroHospital.id,
        wardId: metroWard.id,
        roomId: metroRoom.id,
        bedNumber: `MC-BED-${b.toString().padStart(2, "0")}`,
        type: b <= 2 ? "ICU" : "STANDARD",
        dailyCharge: b <= 2 ? 4500 : 2500,
        status: b === 1 ? "OCCUPIED" : "AVAILABLE",
      },
    });
  }

  // ==========================================
  // SEED HOSPITAL 3: LIFELINE CHILDREN & WOMEN
  // ==========================================
  const lifelineHospital = await prisma.hospital.create({
    data: {
      name: "LifeLine Children & Women Hospital",
      code: "LIFELINE-02",
      slug: "lifeline-hospital",
      address: "Indiranagar 100ft Road, Stage 2",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560038",
      country: "India",
      phone: "+91 (080) 4122-8800",
      email: "care@lifelinehealth.in",
      website: "https://lifelinehealth.in",
      currency: "INR",
      currencySymbol: "₹",
      taxRatePercent: 5.0,
      status: "ACTIVE",
    },
  });

  const lifelineDept = await prisma.department.create({
    data: {
      hospitalId: lifelineHospital.id,
      name: "Pediatrics & Neonatal Care",
      code: "LL-PED",
      floor: "1st Floor",
      description: "Specialized child health, vaccination, and neonatal intensive care.",
    },
  });

  const lifelineAdminUser = await prisma.user.create({
    data: {
      hospitalId: lifelineHospital.id,
      email: "admin@lifeline.in",
      name: "Dr. Sarah Thomas",
      role: "HOSPITAL_ADMIN",
      status: "ACTIVE",
    },
  });

  const lifelineDocUser = await prisma.user.create({
    data: {
      hospitalId: lifelineHospital.id,
      email: "dr.anita@lifeline.in",
      name: "Dr. Anita Desai",
      role: "DOCTOR",
      status: "ACTIVE",
    },
  });

  await prisma.doctor.create({
    data: {
      userId: lifelineDocUser.id,
      hospitalId: lifelineHospital.id,
      departmentId: lifelineDept.id,
      licenseNumber: "KMC-2026-9921",
      specialization: "Senior Pediatrician & Neonatologist",
      qualifications: "MBBS, MD (Pediatrics)",
      experienceYears: 14,
      consultationFee: 700.0,
    },
  });

  console.log(`✅ Seeded multi-hospital tenants: Metro Care & LifeLine Hospital`);

  console.log("\n🎉 Database seeded successfully with production-grade hospital records!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
