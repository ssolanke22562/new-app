const express = require('express');
const cors = require('cors');
const { loadDb, saveDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Available time slots configuration
const ALL_SLOTS = [
  "09:30 AM", "10:30 AM", "11:30 AM", "12:30 PM",
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
  "06:00 PM", "07:00 PM"
];

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', clinic: "Dr. Patil's Centre of Advance Dentistry", timestamp: new Date() });
});

// Clinic Config (Holiday Banner, Working Hours)
app.get('/api/config', (req, res) => {
  const db = loadDb();
  res.json(db.config);
});

app.post('/api/config', (req, res) => {
  const { holiday_banner, admin_pin } = req.body;
  const db = loadDb();
  
  if (admin_pin !== db.config.admin_pin) {
    return res.status(401).json({ error: 'Unauthorized: Invalid Admin PIN' });
  }

  if (holiday_banner !== undefined) {
    db.config.holiday_banner = holiday_banner;
  }
  
  saveDb(db);
  res.json({ success: true, config: db.config });
});

// Admin Authentication
app.post('/api/admin/login', (req, res) => {
  const { pin } = req.body;
  const db = loadDb();
  if (pin === db.config.admin_pin) {
    res.json({ success: true, token: 'admin_authenticated_session' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid Admin PIN' });
  }
});

// Slot Availability for a given date
app.get('/api/slots', (req, res) => {
  const { date } = req.query;
  if (!date) {
    return res.status(400).json({ error: 'Date query parameter is required (YYYY-MM-DD)' });
  }

  // Check if date is Sunday
  const dateObj = new Date(date);
  const isSunday = dateObj.getDay() === 0;

  if (isSunday) {
    return res.json({
      date,
      isSunday: true,
      availableSlots: [],
      message: 'Sunday visits are strictly by emergency appointment.'
    });
  }

  const db = loadDb();
  const bookedSlots = db.appointments
    .filter(apt => apt.date === date && apt.status !== 'Cancelled')
    .map(apt => apt.time_slot);

  const availableSlots = ALL_SLOTS.map(slot => ({
    time: slot,
    isAvailable: !bookedSlots.includes(slot)
  }));

  res.json({ date, slots: availableSlots });
});

// Appointments API
app.get('/api/appointments', (req, res) => {
  const { phone, query } = req.query;
  const db = loadDb();
  let list = db.appointments;

  if (phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    list = list.filter(apt => apt.phone.replace(/\D/g, '').includes(cleanPhone));
  } else if (query) {
    const q = query.toLowerCase();
    list = list.filter(apt => 
      apt.patient_name.toLowerCase().includes(q) || 
      apt.phone.includes(q) ||
      apt.reference_code.toLowerCase().includes(q)
    );
  }

  // Sort newest first
  list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  res.json(list);
});

app.post('/api/appointments', (req, res) => {
  const {
    patient_name,
    phone,
    email,
    patient_type,
    service_id,
    service_name,
    date,
    time_slot,
    notes
  } = req.body;

  if (!patient_name || !phone || !service_name || !date || !time_slot) {
    return res.status(400).json({ error: 'Missing required booking fields.' });
  }

  const db = loadDb();

  // Double check if slot is already booked for that date
  const existing = db.appointments.find(
    apt => apt.date === date && apt.time_slot === time_slot && apt.status !== 'Cancelled'
  );

  if (existing) {
    return res.status(409).json({ error: 'This time slot was just booked. Please select another slot.' });
  }

  const refCode = `CAD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const newAppointment = {
    id: `apt_${Date.now()}`,
    reference_code: refCode,
    patient_name,
    phone,
    email: email || '',
    patient_type: patient_type || 'new',
    service_id: service_id || 'general',
    service_name,
    date,
    time_slot,
    status: 'Confirmed',
    notes: notes || '',
    created_at: new Date().toISOString()
  };

  db.appointments.unshift(newAppointment);
  saveDb(db);

  res.status(201).json({
    success: true,
    message: 'Appointment booked successfully!',
    appointment: newAppointment
  });
});

app.patch('/api/appointments/:id', (req, res) => {
  const { id } = req.params;
  const { status, date, time_slot, notes } = req.body;
  const db = loadDb();

  const aptIndex = db.appointments.findIndex(a => a.id === id || a.reference_code === id);
  if (aptIndex === -1) {
    return res.status(404).json({ error: 'Appointment not found.' });
  }

  if (status) db.appointments[aptIndex].status = status;
  if (date) db.appointments[aptIndex].date = date;
  if (time_slot) db.appointments[aptIndex].time_slot = time_slot;
  if (notes !== undefined) db.appointments[aptIndex].notes = notes;

  saveDb(db);
  res.json({ success: true, appointment: db.appointments[aptIndex] });
});

// Contact Form Submissions API
app.get('/api/contact', (req, res) => {
  const db = loadDb();
  res.json(db.contacts);
});

app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Name, phone, and message are required.' });
  }

  const db = loadDb();
  const newContact = {
    id: `cnt_${Date.now()}`,
    name,
    email: email || '',
    phone,
    message,
    status: 'New',
    created_at: new Date().toISOString()
  };

  db.contacts.unshift(newContact);
  saveDb(db);

  res.status(201).json({
    success: true,
    message: 'Inquiry received. Dr. Ganesh Janjal\'s team will call you back shortly.',
    contact: newContact
  });
});

app.listen(PORT, () => {
  console.log(`CAD Dentistry API Server running on port ${PORT}`);
});
