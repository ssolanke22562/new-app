import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Platform } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { PhoneCall, ShieldAlert, Lock, UserCheck } from 'lucide-react-native';
import { useApp } from '../context/AppContext';

export const Header = ({ onOpenAdmin, onNavigateBook }) => {
  const { config, adminLoggedIn } = useApp();

  const handleEmergencyCall = () => {
    const number = config.emergency_phone || '+919876500000';
    Linking.openURL(`tel:${number.replace(/\s+/g, '')}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.brandContainer}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoText}>CAD</Text>
          </View>
          <View>
            <Text style={styles.title}>Centre For Advance Dentistry</Text>
            <Text style={styles.subtitle}>Dr. Ganesh Janjal • B.D.S., M.D.S.</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.adminBtn, adminLoggedIn && styles.adminActiveBtn]} 
          onPress={onOpenAdmin}
          accessibilityLabel="Admin Portal"
        >
          {adminLoggedIn ? (
            <UserCheck size={16} color={COLORS.primary} />
          ) : (
            <Lock size={16} color={COLORS.textSecondary} />
          )}
        </TouchableOpacity>
      </View>

      {/* Emergency Callout Strip */}
      <View style={styles.emergencyBar}>
        <View style={styles.emergencyLeft}>
          <ShieldAlert size={16} color={COLORS.emergency} />
          <Text style={styles.emergencyText}>24/7 Dental Emergency Hotline</Text>
        </View>
        <TouchableOpacity style={styles.callNowBtn} onPress={handleEmergencyCall}>
          <PhoneCall size={12} color="#FFF" style={{ marginRight: 4 }} />
          <Text style={styles.callNowText}>Call Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    paddingTop: Platform.OS === 'ios' ? 44 : 12,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoBadge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  logoText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 1,
  },
  adminBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceSecondary,
  },
  adminActiveBtn: {
    backgroundColor: COLORS.accentLight,
  },
  emergencyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.emergencyBg,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(220, 38, 38, 0.2)',
  },
  emergencyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  emergencyText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.emergency,
  },
  callNowBtn: {
    backgroundColor: COLORS.emergency,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  callNowText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  }
});
