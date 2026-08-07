import { CLINIC_INFO } from '../data/mockData';

const BASE_URL = 'http://localhost:5000/api';

async function safeFetch(url, options = {}) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error! Status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn(`API call failed for ${url}:`, error.message);
    throw error;
  }
}

export const ApiService = {
  async getClinicConfig() {
    try {
      return await safeFetch(`${BASE_URL}/config`);
    } catch {
      return {
        holiday_banner: "Notice: The clinic is open Mon-Sat 9 AM - 8:30 PM. Book your slot online for zero waiting time.",
        emergency_phone: CLINIC_INFO.emergencyPhone,
        clinic_phone: CLINIC_INFO.phone
      };
    }
  },

  async updateHolidayBanner(holiday_banner, admin_pin) {
    return await safeFetch(`${BASE_URL}/config`, {
      method: 'POST',
      body: JSON.stringify({ holiday_banner, admin_pin })
    });
  },

  async getAvailableSlots(dateString) {
    try {
      return await safeFetch(`${BASE_URL}/slots?date=${dateString}`);
    } catch {
      // Fallback slots generator
      const defaultSlots = [
        "09:30 AM", "10:30 AM", "11:30 AM", "12:30 PM",
        "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
        "06:00 PM", "07:00 PM"
      ];
      return {
        date: dateString,
        slots: defaultSlots.map(t => ({ time: t, isAvailable: true }))
      };
    }
  },

  async createAppointment(appointmentData) {
    return await safeFetch(`${BASE_URL}/appointments`, {
      method: 'POST',
      body: JSON.stringify(appointmentData)
    });
  },

  async searchAppointments(query = '') {
    try {
      return await safeFetch(`${BASE_URL}/appointments?query=${encodeURIComponent(query)}`);
    } catch {
      return [];
    }
  },

  async updateAppointment(id, updateData) {
    return await safeFetch(`${BASE_URL}/appointments/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updateData)
    });
  },

  async submitContact(contactData) {
    return await safeFetch(`${BASE_URL}/contact`, {
      method: 'POST',
      body: JSON.stringify(contactData)
    });
  },

  async fetchContactInquiries() {
    try {
      return await safeFetch(`${BASE_URL}/contact`);
    } catch {
      return [];
    }
  },

  async loginAdmin(pin) {
    return await safeFetch(`${BASE_URL}/admin/login`, {
      method: 'POST',
      body: JSON.stringify({ pin })
    });
  }
};
