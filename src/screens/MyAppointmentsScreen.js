import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { useApp } from '../context/AppContext';
import { ApiService } from '../services/api';
import { Search, Calendar, Clock, User, Phone, CheckCircle2, AlertCircle, XCircle } from 'lucide-react-native';

export const MyAppointmentsScreen = () => {
  const { userBookings, updateBookingStatusLocal, showToast } = useApp();
  const [searchPhone, setSearchPhone] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Combine local bookings with API search
    if (userBookings.length > 0) {
      setAppointments(userBookings);
    } else {
      fetchAppointments('');
    }
  }, [userBookings]);

  const fetchAppointments = async (queryStr) => {
    setLoading(true);
    try {
      const data = await ApiService.searchAppointments(queryStr);
      setAppointments(data);
    } catch (e) {
      console.warn('Fetch appointments error:', e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchAppointments(searchPhone);
  };

  const handleCancelBooking = async (apt) => {
    try {
      await ApiService.updateAppointment(apt.id, { status: 'Cancelled' });
      updateBookingStatusLocal(apt.id, 'Cancelled');
      setAppointments(prev => prev.map(a => a.id === apt.id ? { ...a, status: 'Cancelled' } : a));
      showToast('Appointment cancelled successfully.', 'info');
    } catch (err) {
      showToast('Error cancelling appointment: ' + err.message, 'error');
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBox}>
        <Text style={styles.title}>My Appointments Tracker</Text>
        <Text style={styles.sub}>Enter your phone number or reference code to lookup your bookings:</Text>

        <View style={styles.searchRow}>
          <Search size={18} color={COLORS.textMuted} style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Enter phone number or CAD-2026-XXXX..."
            value={searchPhone}
            onChangeText={setSearchPhone}
            keyboardType="default"
          />
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
            <Text style={styles.searchBtnText}>Lookup</Text>
          </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator size="medium" color={COLORS.primary} style={{ marginVertical: 30 }} />
      ) : appointments.length === 0 ? (
        <View style={styles.emptyState}>
          <Calendar size={48} color={COLORS.textMuted} />
          <Text style={styles.emptyTitle}>No Appointments Found</Text>
          <Text style={styles.emptySub}>Book your consultation online or enter your registered phone number above.</Text>
        </View>
      ) : (
        <View style={styles.listContainer}>
          {appointments.map((apt) => {
            const isCancelled = apt.status === 'Cancelled';
            const isConfirmed = apt.status === 'Confirmed';

            return (
              <View key={apt.id} style={styles.aptCard}>
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={styles.refCode}>{apt.reference_code || apt.id}</Text>
                    <Text style={styles.serviceName}>{apt.service_name}</Text>
                  </View>
                  <View style={[
                    styles.statusBadge,
                    isCancelled ? styles.statusCancelled : isConfirmed ? styles.statusConfirmed : styles.statusPending
                  ]}>
                    <Text style={[
                      styles.statusText,
                      isCancelled ? styles.statusTextCancelled : isConfirmed ? styles.statusTextConfirmed : styles.statusTextPending
                    ]}>
                      {apt.status}
                    </Text>
                  </View>
                </View>

                <View style={styles.detailsRow}>
                  <View style={styles.detailItem}>
                    <Calendar size={14} color={COLORS.primary} style={{ marginRight: 4 }} />
                    <Text style={styles.detailText}>{apt.date}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Clock size={14} color={COLORS.primary} style={{ marginRight: 4 }} />
                    <Text style={styles.detailText}>{apt.time_slot}</Text>
                  </View>
                </View>

                <View style={styles.patientRow}>
                  <User size={14} color={COLORS.textMuted} style={{ marginRight: 4 }} />
                  <Text style={styles.patientText}>{apt.patient_name} ({apt.phone})</Text>
                </View>

                {!isCancelled && (
                  <View style={styles.cardActions}>
                    <TouchableOpacity 
                      style={styles.cancelBtn}
                      onPress={() => handleCancelBooking(apt)}
                    >
                      <XCircle size={14} color={COLORS.emergency} style={{ marginRight: 4 }} />
                      <Text style={styles.cancelBtnText}>Cancel Booking</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      )}

      <View style={{ height: 140 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerBox: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  sub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  searchBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  searchBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    paddingHorizontal: 30,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 12,
  },
  emptySub: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 18,
  },
  listContainer: {
    padding: 16,
    gap: 14,
  },
  aptCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  refCode: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
  },
  serviceName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  statusConfirmed: { backgroundColor: COLORS.successBg },
  statusPending: { backgroundColor: COLORS.warningBg },
  statusCancelled: { backgroundColor: COLORS.emergencyBg },
  statusText: { fontSize: 11, fontWeight: '700' },
  statusTextConfirmed: { color: COLORS.success },
  statusTextPending: { color: COLORS.warning },
  statusTextCancelled: { color: COLORS.emergency },
  detailsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  patientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  patientText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  cardActions: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  cancelBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  cancelBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.emergency,
  }
});
