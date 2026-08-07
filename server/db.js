const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'data.json');

const defaultData = {
  config: {
    holiday_banner: "Notice: The clinic will remain open on all working days (Mon-Sat 9 AM - 8 PM). Prior booking recommended for Sunday consultations.",
    emergency_phone: "+91 98765 00000",
    clinic_phone: "+91 98765 43210",
    whatsapp_number: "+919876543210",
    admin_pin: "1234"
  },
  appointments: [
    {
      id: "apt_101",
      reference_code: "CAD-2026-8941",
      patient_name: "Rahul Sharma",
      phone: "+91 98111 22233",
      email: "rahul.s@example.com",
      patient_type: "returning",
      service_id: "root-canal",
      service_name: "Root Canal Treatment",
      date: "2026-08-10",
      time_slot: "10:30 AM",
      status: "Confirmed",
      notes: "Follow up checkup after crown placement",
      created_at: "2026-08-05T10:00:00.000Z"
    },
    {
      id: "apt_102",
      reference_code: "CAD-2026-8942",
      patient_name: "Priya Patel",
      phone: "+91 98222 33344",
      email: "priya.p@example.com",
      patient_type: "new",
      service_id: "teeth-whitening",
      service_name: "Teeth Whitening",
      date: "2026-08-10",
      time_slot: "02:00 PM",
      status: "Confirmed",
      notes: "First time consultation for laser whitening",
      created_at: "2026-08-06T14:30:00.000Z"
    }
  ],
  contacts: [
    {
      id: "cnt_201",
      name: "Amit Deshmukh",
      email: "amit.d@example.com",
      phone: "+91 97654 32109",
      message: "Hi Doctor, do you provide invisible aligners (Invisalign) EMI options?",
      status: "New",
      created_at: "2026-08-06T18:20:00.000Z"
    }
  ]
};

function loadDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2));
      return defaultData;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading database file, using defaults:", err);
    return defaultData;
  }
}

function saveDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Error writing database file:", err);
  }
}

module.exports = {
  loadDb,
  saveDb
};
