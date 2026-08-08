import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { ShieldCheck } from 'lucide-react-native';

export const PrivacyPolicyScreen = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.card}>
        <View style={styles.header}>
          <ShieldCheck size={24} color={COLORS.primary} style={{ marginRight: 8 }} />
          <Text style={styles.title}>Patient Privacy & Data Policy</Text>
        </View>

        <Text style={styles.sectionHeading}>1. Information We Collect</Text>
        <Text style={styles.body}>
          Centre For Advance Dentistry collects patient names, contact numbers, email addresses, and voluntary symptom notes strictly for scheduling appointments, sending appointment reminder SMS/WhatsApp notifications, and maintaining digital dental history records under Dr. Ganesh Janjal.
        </Text>

        <Text style={styles.sectionHeading}>2. Medical Record Confidentiality</Text>
        <Text style={styles.body}>
          All health details and dental consultation records are maintained with strict medical confidentiality. We do not sell, share, or lease patient data to any third-party marketing companies.
        </Text>

        <Text style={styles.sectionHeading}>3. Device Permissions</Text>
        <Text style={styles.body}>
          • Location Permission: Used solely to calculate distance and provide turn-by-turn navigation map directions to the clinic.
          {'\n'}• Push Notifications: Used for appointment reminders and critical clinic status announcements.
        </Text>

        <Text style={styles.sectionHeading}>4. Contact Us</Text>
        <Text style={styles.body}>
          For any data requests or privacy inquiries, contact our clinic administration at contact@advancedentistry.in.
        </Text>
      </View>

      <View style={{ height: 140 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 18,
    margin: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 12,
    marginBottom: 6,
  },
  body: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  }
});
