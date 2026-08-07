import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { useApp } from '../context/AppContext';
import { ApiService } from '../services/api';
import { Lock, Unlock, Calendar, MessageSquare, Bell, CheckCircle2, XCircle, LogOut } from 'lucide-react-native';

export const AdminScreen = () => {
  const { adminLoggedIn, setAdminLoggedIn, config, refreshConfig, showToast } = useApp();

  const [pin, setPin] = useState('');
  const [activeTab, setActiveTab] = useState('appointments'); // 'appointments' | 'contacts' | 'config'
  const [appointments, setAppointments] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Dynamic Notice Edit
  const [holidayBanner, setHolidayBanner] = useState(config.holiday_banner || '');

  useEffect(() => {
    if (adminLoggedIn) {
      loadAdminData();
    }
  }, [adminLoggedIn]);

  const handleLogin = async () => {
    if (!pin.trim()) {
      showToast('Please enter the Admin PIN.', 'error');
      return;
    }

    try {
      const res = await ApiService.loginAdmin(pin);
      if (res.success) {
        setAdminLoggedIn(true);
        showToast('Admin access granted.', 'success');
      }
    } catch {
      showToast('Invalid Admin PIN. (Default: 1234)', 'error');
    }
  };

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const apts = await ApiService.searchAppointments('');
      const cnts = await ApiService.fetchContactInquiries();
      setAppointments(apts);
      setContacts(cnts);
    } catch (e) {
      console.warn('Admin load note:', e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await ApiService.updateAppointment(id, { status: newStatus });
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
      showToast(`Appointment status updated to ${newStatus}`, 'success');
    } catch (err) {
      showToast('Error updating status: ' + err.message, 'error');
    }
  };

  const handleSaveBanner = async () => {
    try {
      await ApiService.updateHolidayBanner(holidayBanner, '1234');
      refreshConfig();
      showToast('Dynamic Announcement Banner updated live!', 'success');
    } catch (err) {
      showToast('Failed to update banner: ' + err.message, 'error');
    }
  };

  if (!adminLoggedIn) {
    return (
      <View style={styles.loginContainer}>
        <View style={styles.loginCard}>
          <View style={styles.lockIconCircle}>
            <Lock size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.loginTitle}>Admin Management Portal</Text>
          <Text style={styles.loginSub}>Enter security PIN to manage appointments and dynamic clinic banners:</Text>

          <TextInput
            style={styles.pinInput}
            placeholder="Enter Admin PIN (Default: 1234)"
            keyboardType="number-pad"
            secureTextEntry
            value={pin}
            onChangeText={setPin}
          />

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Unlock size={16} color="#FFF" style={{ marginRight: 6 }} />
            <Text style={styles.loginBtnText}>Unlock Admin Panel</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.topAdminBar}>
        <Text style={styles.adminTitle}>Admin Portal</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={() => setAdminLoggedIn(false)}>
          <LogOut size={14} color={COLORS.emergency} style={{ marginRight: 4 }} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Admin Tab Switcher */}
      <View style={styles.adminTabs}>
        <TouchableOpacity
          style={[styles.adminTab, activeTab === 'appointments' && styles.activeAdminTab]}
          onPress={() => setActiveTab('appointments')}
        >
          <Calendar size={14} color={activeTab === 'appointments' ? COLORS.primary : COLORS.textMuted} style={{ marginRight: 4 }} />
          <Text style={[styles.adminTabText, activeTab === 'appointments' && styles.activeAdminTabText]}>Appointments ({appointments.length})</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.adminTab, activeTab === 'contacts' && styles.activeAdminTab]}
          onPress={() => setActiveTab('contacts')}
        >
          <MessageSquare size={14} color={activeTab === 'contacts' ? COLORS.primary : COLORS.textMuted} style={{ marginRight: 4 }} />
          <Text style={[styles.adminTabText, activeTab === 'contacts' && styles.activeAdminTabText]}>Inquiries ({contacts.length})</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.adminTab, activeTab === 'config' && styles.activeAdminTab]}
          onPress={() => setActiveTab('config')}
        >
          <Bell size={14} color={activeTab === 'config' ? COLORS.primary : COLORS.textMuted} style={{ marginRight: 4 }} />
          <Text style={[styles.adminTabText, activeTab === 'config' && styles.activeAdminTabText]}>Notice Banner</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.adminScroll} showsVerticalScrollIndicator={false}>
        {loading ? (
          <ActivityIndicator size="medium" color={COLORS.primary} style={{ marginVertical: 30 }} />
        ) : activeTab === 'appointments' ? (
          <View style={styles.listSection}>
            {appointments.map((apt) => (
              <View key={apt.id} style={styles.aptCard}>
                <View style={styles.aptHeader}>
                  <View>
                    <Text style={styles.aptRef}>{apt.reference_code || apt.id}</Text>
                    <Text style={styles.aptService}>{apt.service_name}</Text>
                  </View>
                  <View style={styles.statusPill}>
                    <Text style={styles.statusPillText}>{apt.status}</Text>
                  </View>
                </View>

                <Text style={styles.aptInfo}>Patient: {apt.patient_name} ({apt.phone})</Text>
                <Text style={styles.aptInfo}>Date & Slot: {apt.date} at {apt.time_slot}</Text>

                <View style={styles.actionRow}>
                  <TouchableOpacity style={styles.actionBtnConfirm} onPress={() => handleUpdateStatus(apt.id, 'Confirmed')}>
                    <CheckCircle2 size={12} color="#FFF" style={{ marginRight: 4 }} />
                    <Text style={styles.actionBtnText}>Confirm</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.actionBtnComplete} onPress={() => handleUpdateStatus(apt.id, 'Completed')}>
                    <Text style={styles.actionBtnText}>Mark Completed</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.actionBtnCancel} onPress={() => handleUpdateStatus(apt.id, 'Cancelled')}>
                    <XCircle size={12} color="#FFF" style={{ marginRight: 4 }} />
                    <Text style={styles.actionBtnText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ) : activeTab === 'contacts' ? (
          <View style={styles.listSection}>
            {contacts.map((c) => (
              <View key={c.id} style={styles.contactCard}>
                <Text style={styles.contactName}>{c.name} ({c.phone})</Text>
                <Text style={styles.contactEmail}>{c.email}</Text>
                <Text style={styles.contactMsg}>{c.message}</Text>
                <Text style={styles.contactTime}>{new Date(c.created_at).toLocaleString()}</Text>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.configCard}>
            <Text style={styles.configTitle}>Update Live Holiday / Announcement Notice</Text>
            <Text style={styles.configSub}>This text appears immediately on the app home screen & working hours table for all patients:</Text>

            <TextInput
              style={styles.bannerInput}
              multiline
              value={holidayBanner}
              onChangeText={setHolidayBanner}
              placeholder="e.g. Clinic closed on Independence Day (15th August). Emergency consultations active via phone."
            />

            <TouchableOpacity style={styles.saveBannerBtn} onPress={handleSaveBanner}>
              <Text style={styles.saveBannerText}>Publish Notice Live</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loginContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    padding: 20,
  },
  loginCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.large,
  },
  lockIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  loginTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  loginSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 18,
    lineHeight: 17,
  },
  pinInput: {
    width: '100%',
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 16,
  },
  loginBtn: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
  loginBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  topAdminBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  adminTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    color: COLORS.emergency,
    fontSize: 12,
    fontWeight: '700',
  },
  adminTabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  adminTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceSecondary,
  },
  activeAdminTab: {
    backgroundColor: COLORS.accentLight,
  },
  adminTabText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  activeAdminTabText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  adminScroll: {
    flex: 1,
  },
  listSection: {
    padding: 16,
    gap: 12,
  },
  aptCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  aptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  aptRef: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
  },
  aptService: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  statusPill: {
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  aptInfo: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  actionBtnConfirm: {
    backgroundColor: COLORS.primary,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtnComplete: {
    backgroundColor: COLORS.success,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  actionBtnCancel: {
    backgroundColor: COLORS.emergency,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },
  contactCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  contactName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  contactEmail: {
    fontSize: 11,
    color: COLORS.primary,
  },
  contactMsg: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 6,
    lineHeight: 17,
  },
  contactTime: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 8,
  },
  configCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 18,
    margin: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  configTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  configSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 12,
    lineHeight: 17,
  },
  bannerInput: {
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    height: 90,
    textAlignVertical: 'top',
    fontSize: 13,
    color: COLORS.textPrimary,
    marginBottom: 14,
  },
  saveBannerBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveBannerText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  }
});
