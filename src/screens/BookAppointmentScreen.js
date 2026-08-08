import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Linking } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { SERVICES, CLINIC_INFO } from '../data/mockData';
import { StepIndicator } from '../components/StepIndicator';
import { useApp } from '../context/AppContext';
import { ApiService } from '../services/api';
import { Calendar as CalendarIcon, Clock, CheckCircle2, User, Phone, Mail, FileText, ChevronRight, AlertCircle, BookmarkCheck } from 'lucide-react-native';

export const BookAppointmentScreen = ({ navigation }) => {
  const { selectedService, setSelectedService, addLocalBooking, showToast } = useApp();

  // Booking Flow State
  const [currentStep, setCurrentStep] = useState(1);
  const [treatment, setTreatment] = useState(selectedService || SERVICES[0]);
  
  // Date & Slot Selection
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotError, setSlotError] = useState(null);

  // Patient Info
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [patientType, setPatientType] = useState('new'); // 'new' | 'returning'
  const [notes, setNotes] = useState('');

  // Confirmation State
  const [bookingConfirmed, setBookingConfirmed] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Sync when selectedService changes from outside
  useEffect(() => {
    if (selectedService) {
      setTreatment(selectedService);
    }
  }, [selectedService]);

  // Load available slots whenever selectedDate changes
  useEffect(() => {
    loadSlots(selectedDate);
  }, [selectedDate]);

  const loadSlots = async (date) => {
    setLoadingSlots(true);
    setSlotError(null);
    try {
      const result = await ApiService.getAvailableSlots(date);
      if (result.isSunday) {
        setSlotError(result.message);
        setAvailableSlots([]);
      } else {
        setAvailableSlots(result.slots || []);
        // Pre-select first available slot
        const firstAvail = (result.slots || []).find(s => s.isAvailable);
        if (firstAvail) setSelectedSlot(firstAvail.time);
      }
    } catch (e) {
      console.warn('Slot load note:', e.message);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleNextStep1 = () => {
    if (!treatment) {
      showToast('Please select a dental service.', 'error');
      return;
    }
    setCurrentStep(2);
  };

  const handleNextStep2 = () => {
    if (!selectedSlot) {
      showToast('Please select an available time slot.', 'error');
      return;
    }
    setCurrentStep(3);
  };

  const handleSubmitBooking = async () => {
    if (!patientName.trim() || !phone.trim()) {
      showToast('Please enter your Name and Phone Number.', 'error');
      return;
    }

    setSubmitting(true);
    const bookingPayload = {
      patient_name: patientName,
      phone,
      email,
      patient_type: patientType,
      service_id: treatment.id,
      service_name: treatment.title,
      date: selectedDate,
      time_slot: selectedSlot,
      notes
    };

    try {
      const res = await ApiService.createAppointment(bookingPayload);
      if (res.success) {
        setBookingConfirmed(res.appointment);
        addLocalBooking(res.appointment);
        setCurrentStep(4);
        showToast('Appointment booked successfully!', 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to submit appointment. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddToCalendar = () => {
    showToast('Appointment saved to calendar!', 'success');
  };

  return (
    <View style={styles.container}>
      <StepIndicator currentStep={currentStep} />

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* STEP 1: SERVICE SELECTION */}
        {currentStep === 1 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Step 1: Select Dental Treatment</Text>
            <Text style={styles.stepSub}>Choose the procedure you require consultation or care for:</Text>

            <View style={styles.grid}>
              {SERVICES.map((item) => {
                const isSelected = treatment?.id === item.id;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.serviceOption, isSelected && styles.selectedOption]}
                    onPress={() => setTreatment(item)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.optionHeader}>
                      <Text style={[styles.optionTitle, isSelected && styles.selectedText]}>{item.title}</Text>
                      {isSelected && <CheckCircle2 size={16} color={COLORS.primary} />}
                    </View>
                    <Text style={styles.optionCategory}>{item.category} • {item.duration}</Text>
                    <Text style={styles.optionFee}>Est. Fee: {item.priceRange}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity style={styles.primaryCta} onPress={handleNextStep1}>
              <Text style={styles.primaryCtaText}>Continue to Date & Time</Text>
              <ChevronRight size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
        )}

        {/* STEP 2: DATE & SLOT SELECTION */}
        {currentStep === 2 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Step 2: Select Date & Time Slot</Text>
            <Text style={styles.stepSub}>Enforcing real-time clinic availability & operating hours:</Text>

            {/* Quick Date Selector */}
            <Text style={styles.fieldLabel}>Select Preferred Date</Text>
            <View style={styles.dateSelectorRow}>
              {[0, 1, 2, 3, 4].map((offset) => {
                const d = new Date();
                d.setDate(d.getDate() + offset);
                const dStr = d.toISOString().split('T')[0];
                const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
                const dayNum = d.getDate();
                const isSelected = selectedDate === dStr;

                return (
                  <TouchableOpacity
                    key={dStr}
                    style={[styles.dateCard, isSelected && styles.selectedDateCard]}
                    onPress={() => setSelectedDate(dStr)}
                  >
                    <Text style={[styles.dayNameText, isSelected && styles.selectedDateText]}>{dayName}</Text>
                    <Text style={[styles.dayNumText, isSelected && styles.selectedDateText]}>{dayNum}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Time Slots Grid */}
            <Text style={styles.fieldLabel}>Available Time Slots on {selectedDate}</Text>
            
            {loadingSlots ? (
              <ActivityIndicator size="small" color={COLORS.primary} style={{ marginVertical: 20 }} />
            ) : slotError ? (
              <View style={styles.errorBox}>
                <AlertCircle size={18} color={COLORS.emergency} style={{ marginRight: 6 }} />
                <Text style={styles.errorText}>{slotError}</Text>
              </View>
            ) : (
              <View style={styles.slotsGrid}>
                {availableSlots.map((slotObj) => {
                  const isSelected = selectedSlot === slotObj.time;
                  return (
                    <TouchableOpacity
                      key={slotObj.time}
                      disabled={!slotObj.isAvailable}
                      style={[
                        styles.slotCard,
                        !slotObj.isAvailable && styles.disabledSlot,
                        isSelected && styles.selectedSlotCard
                      ]}
                      onPress={() => setSelectedSlot(slotObj.time)}
                    >
                      <Clock size={14} color={isSelected ? '#FFF' : slotObj.isAvailable ? COLORS.primary : COLORS.textMuted} style={{ marginRight: 4 }} />
                      <Text style={[
                        styles.slotText,
                        !slotObj.isAvailable && styles.disabledSlotText,
                        isSelected && styles.selectedSlotText
                      ]}>
                        {slotObj.time}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.secondaryCta} onPress={() => setCurrentStep(1)}>
                <Text style={styles.secondaryCtaText}>Back</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.primaryCtaFlex} onPress={handleNextStep2}>
                <Text style={styles.primaryCtaText}>Continue to Patient Info</Text>
                <ChevronRight size={18} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* STEP 3: PATIENT DETAILS */}
        {currentStep === 3 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Step 3: Patient Contact Details</Text>
            <Text style={styles.stepSub}>Your details are kept strictly confidential per healthcare guidelines:</Text>

            {/* Patient Type Toggle */}
            <View style={styles.toggleRow}>
              <TouchableOpacity
                style={[styles.toggleOption, patientType === 'new' && styles.activeToggleOption]}
                onPress={() => setPatientType('new')}
              >
                <Text style={[styles.toggleText, patientType === 'new' && styles.activeToggleText]}>First Visit (New Patient)</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.toggleOption, patientType === 'returning' && styles.activeToggleOption]}
                onPress={() => setPatientType('returning')}
              >
                <Text style={[styles.toggleText, patientType === 'returning' && styles.activeToggleText]}>Returning Patient</Text>
              </TouchableOpacity>
            </View>

            {/* Input Fields */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name *</Text>
              <View style={styles.inputWrapper}>
                <User size={16} color={COLORS.textMuted} style={{ marginRight: 8 }} />
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. Rahul Sharma"
                  value={patientName}
                  onChangeText={setPatientName}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone Number *</Text>
              <View style={styles.inputWrapper}>
                <Phone size={16} color={COLORS.textMuted} style={{ marginRight: 8 }} />
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. +91 98765 43210"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email Address (For Confirmation Receipt)</Text>
              <View style={styles.inputWrapper}>
                <Mail size={16} color={COLORS.textMuted} style={{ marginRight: 8 }} />
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. patient@example.com"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Dental Symptoms or Message (Optional)</Text>
              <View style={[styles.inputWrapper, { height: 80, alignItems: 'flex-start' }]}>
                <FileText size={16} color={COLORS.textMuted} style={{ marginRight: 8, marginTop: 8 }} />
                <TextInput
                  style={[styles.textInput, { height: 70 }]}
                  placeholder="Describe any pain, sensitivity, or previous treatment details..."
                  multiline
                  value={notes}
                  onChangeText={setNotes}
                />
              </View>
            </View>

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.secondaryCta} onPress={() => setCurrentStep(2)}>
                <Text style={styles.secondaryCtaText}>Back</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.primaryCtaFlex} onPress={handleSubmitBooking} disabled={submitting}>
                {submitting ? (
                  <ActivityIndicator size="small" color="#FFF" />
                ) : (
                  <>
                    <Text style={styles.primaryCtaText}>Confirm Booking</Text>
                    <CheckCircle2 size={18} color="#FFF" style={{ marginLeft: 6 }} />
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* STEP 4: CONFIRMATION */}
        {currentStep === 4 && bookingConfirmed && (
          <View style={styles.stepContainer}>
            <View style={styles.successHeader}>
              <View style={styles.successIconCircle}>
                <CheckCircle2 size={36} color={COLORS.primary} />
              </View>
              <Text style={styles.successTitle}>Appointment Confirmed!</Text>
              <Text style={styles.refCodeText}>Reference Code: {bookingConfirmed.reference_code}</Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryHeading}>Booking Summary</Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Clinic:</Text>
                <Text style={styles.summaryVal}>{CLINIC_INFO.name}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Doctor:</Text>
                <Text style={styles.summaryVal}>{CLINIC_INFO.doctorName}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Service:</Text>
                <Text style={styles.summaryVal}>{bookingConfirmed.service_name}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Date & Time:</Text>
                <Text style={styles.summaryVal}>{bookingConfirmed.date} at {bookingConfirmed.time_slot}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Patient:</Text>
                <Text style={styles.summaryVal}>{bookingConfirmed.patient_name} ({bookingConfirmed.phone})</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Status:</Text>
                <View style={styles.confirmedBadge}>
                  <Text style={styles.confirmedBadgeText}>{bookingConfirmed.status}</Text>
                </View>
              </View>
            </View>

            {/* Action Buttons */}
            <TouchableOpacity style={styles.calendarBtn} onPress={handleAddToCalendar}>
              <BookmarkCheck size={18} color="#FFF" style={{ marginRight: 6 }} />
              <Text style={styles.calendarBtnText}>Add Reminder to Device Calendar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.trackBtn}
              onPress={() => navigation.navigate('MyAppointments')}
            >
              <Text style={styles.trackBtnText}>View My Appointments</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 140 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flex: 1,
  },
  stepContainer: {
    padding: 16,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  stepSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 16,
  },
  grid: {
    gap: 10,
    marginBottom: 16,
  },
  serviceOption: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  selectedOption: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.accentLight,
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  selectedText: {
    color: COLORS.primary,
  },
  optionCategory: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  optionFee: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 8,
    marginBottom: 8,
  },
  dateSelectorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dateCard: {
    width: 60,
    height: 64,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedDateCard: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  dayNameText: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  dayNumText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  selectedDateText: {
    color: '#FFF',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  slotCard: {
    width: '48%',
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedSlotCard: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  disabledSlot: {
    backgroundColor: COLORS.surfaceSecondary,
    borderColor: COLORS.borderLight,
    opacity: 0.5,
  },
  slotText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  selectedSlotText: {
    color: '#FFF',
  },
  disabledSlotText: {
    color: COLORS.textMuted,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.emergencyBg,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.emergency,
    fontWeight: '600',
  },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: 14,
    padding: 4,
    marginBottom: 16,
  },
  toggleOption: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeToggleOption: {
    backgroundColor: COLORS.surface,
    ...SHADOWS.small,
  },
  toggleText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  activeToggleText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    height: 44,
  },
  textInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  secondaryCta: {
    backgroundColor: COLORS.surfaceSecondary,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
  },
  secondaryCtaText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  primaryCtaFlex: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
  primaryCta: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
  primaryCtaText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  successHeader: {
    alignItems: 'center',
    marginVertical: 16,
  },
  successIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  refCodeText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 4,
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: 16,
    ...SHADOWS.small,
  },
  summaryHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  summaryLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  summaryVal: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  confirmedBadge: {
    backgroundColor: COLORS.successBg,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  confirmedBadgeText: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '700',
  },
  calendarBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  calendarBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  trackBtn: {
    backgroundColor: COLORS.surfaceSecondary,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  trackBtnText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  }
});
