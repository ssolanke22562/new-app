import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Phone, MessageCircle, Calendar } from 'lucide-react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { CLINIC_INFO } from '../data/mockData';

export const QuickActions = ({ onBookPress }) => {
  const handleCall = () => {
    Linking.openURL(`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Dr. Ganesh Janjal, I would like to inquire about an appointment at Dr. Patil's Centre of Advance Dentistry.");
    const url = `whatsapp://send?phone=${CLINIC_INFO.whatsapp}&text=${text}`;
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Linking.openURL(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`);
      }
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconBtn} onPress={handleCall} accessibilityLabel="Call Clinic">
        <Phone size={20} color={COLORS.primary} />
        <Text style={styles.iconLabel}>Call</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconBtn} onPress={handleWhatsApp} accessibilityLabel="WhatsApp Chat">
        <MessageCircle size={20} color="#25D366" />
        <Text style={styles.iconLabel}>WhatsApp</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.bookBtn} onPress={onBookPress} accessibilityLabel="Book Appointment">
        <Calendar size={18} color="#FFF" style={{ marginRight: 6 }} />
        <Text style={styles.bookBtnText}>Book Appointment</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 74,
    left: 14,
    right: 14,
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    zIndex: 100,
    elevation: 8,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  iconBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  iconLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  bookBtn: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
  bookBtnText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  }
});
