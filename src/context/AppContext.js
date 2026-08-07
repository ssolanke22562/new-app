import React, { createContext, useState, useEffect, useContext } from 'react';
import { ApiService } from '../services/api';
import { CLINIC_INFO } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [config, setConfig] = useState({
    holiday_banner: "Notice: The clinic is open Mon-Sat (9:00 AM - 8:30 PM). Book your appointment online for zero waiting time.",
    emergency_phone: CLINIC_INFO.emergencyPhone,
    clinic_phone: CLINIC_INFO.phone
  });

  const [selectedService, setSelectedService] = useState(null);
  const [userBookings, setUserBookings] = useState([]);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Load clinic config on initial boot
  useEffect(() => {
    refreshConfig();
  }, []);

  const refreshConfig = async () => {
    try {
      const data = await ApiService.getClinicConfig();
      if (data && data.holiday_banner) {
        setConfig(data);
      }
    } catch (e) {
      console.log('Config refresh note:', e.message);
    }
  };

  const showToast = (msg, type = 'success') => {
    setToastMessage({ text: msg, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const addLocalBooking = (booking) => {
    setUserBookings(prev => [booking, ...prev]);
  };

  const updateBookingStatusLocal = (id, newStatus) => {
    setUserBookings(prev => prev.map(b => (b.id === id || b.reference_code === id) ? { ...b, status: newStatus } : b));
  };

  return (
    <AppContext.Provider
      value={{
        config,
        refreshConfig,
        selectedService,
        setSelectedService,
        userBookings,
        setUserBookings,
        addLocalBooking,
        updateBookingStatusLocal,
        adminLoggedIn,
        setAdminLoggedIn,
        notificationsEnabled,
        setNotificationsEnabled,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
