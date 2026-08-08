import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Platform, Image } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { PhoneCall, ShieldAlert, Lock, UserCheck } from 'lucide-react-native';
import { useApp } from '../context/AppContext';

export const Header = ({ onOpenAdmin }) => {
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
            <Image 
              source={require('../../assets/logo.png')} 
              style={styles.logoImage} 
              resizeMode="contain" 
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.title} numberOfLines={1}>
              Dr. Patil's Centre of Advance Dentistry
            </Text>
            <Text style={styles.subtitle}>
              Dr. Ganesh Janjal • B.D.S., M.D.S.
            </Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.adminBtn, adminLoggedIn && styles.adminActiveBtn]} 
          onPress={onOpenAdmin}
          accessibilityLabel="Admin Portal"
        >
          {adminLoggedIn ? (
            <UserCheck size={18} color={COLORS.primary} />
          ) : (
            <Lock size={18} color={COLORS.textSecondary} />
          )}
        </TouchableOpacity>
      </View>

      {/* Emergency Callout Strip */}
      <View style={styles.emergencyBar}>
        <View style={styles.emergencyLeft}>
          <ShieldAlert size={16} color={COLORS.emergency} />
          <Text style={styles.emergencyText}>24/7 Dental Emergency</Text>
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
    paddingTop: Platform.OS === 'ios' ? 48 : 14,
    paddingBottom: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  logoBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 3,
    ...SHADOWS.small,
  },
  logoImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '700',
    marginTop: 1,
  },
  adminBtn: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: COLORS.surfaceSecondary,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  adminActiveBtn: {
    backgroundColor: COLORS.accentLight,
    borderColor: COLORS.accent,
  },
  emergencyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.emergencyBg,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(225, 29, 72, 0.25)',
  },
  emergencyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  emergencyText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.emergency,
  },
  callNowBtn: {
    backgroundColor: COLORS.emergency,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  callNowText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
  }
});
