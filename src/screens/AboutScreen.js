import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Linking, Platform } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { CLINIC_INFO } from '../data/mockData';
import { LightboxGallery } from '../components/LightboxGallery';
import { WorkingHoursTable } from '../components/WorkingHoursTable';
import { Award, MapPin, Navigation, CheckCircle2, Phone, Mail, Globe, ShieldAlert, Download } from 'lucide-react-native';

export const AboutScreen = () => {
  const handleOpenMaps = () => {
    const lat = CLINIC_INFO.coordinates.latitude;
    const lng = CLINIC_INFO.coordinates.longitude;
    const label = encodeURIComponent(CLINIC_INFO.name);
    
    const url = Platform.select({
      ios: `maps:0,0?q=${label}@${lat},${lng}`,
      android: `geo:0,0?q=${lat},${lng}(${label})`,
      web: `https://maps.google.com/?q=${lat},${lng}`
    });

    Linking.openURL(url).catch(() => {
      Linking.openURL(`https://maps.google.com/?q=${lat},${lng}`);
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Clinic Banner Header */}
      <View style={styles.bannerCard}>
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logoBannerImg}
          resizeMode="contain"
        />
        <Text style={styles.bannerTitle}>{CLINIC_INFO.name}</Text>
        <Text style={styles.bannerTagline}>{CLINIC_INFO.tagline}</Text>
      </View>

      {/* Doctor Profile Detailed Card */}
      <View style={styles.doctorDetailCard}>
        <View style={styles.doctorHeader}>
          <Image
            source={require('../../assets/dr_ganesh_janjal.png')}
            style={styles.docAvatar}
            resizeMode="cover"
          />
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.docName}>{CLINIC_INFO.doctorName}</Text>
            <Text style={styles.docQual}>{CLINIC_INFO.qualifications}</Text>
            <View style={styles.badgeRow}>
              <Award size={14} color={COLORS.primary} />
              <Text style={styles.badgeText}>Lead Dental Surgeon & Implantologist</Text>
            </View>
          </View>
        </View>

        <Text style={styles.bioHeading}>About Dr. Ganesh Janjal</Text>
        <Text style={styles.bioBody}>{CLINIC_INFO.bio}</Text>

        <Text style={styles.subHeading}>Memberships & Certifications</Text>
        {CLINIC_INFO.certifications.map((cert, index) => (
          <View key={index} style={styles.certRow}>
            <CheckCircle2 size={16} color={COLORS.accent} style={{ marginRight: 8 }} />
            <Text style={styles.certText}>{cert}</Text>
          </View>
        ))}
      </View>

      {/* Clinic Facility Lightbox Showcase */}
      <LightboxGallery />

      {/* Dynamic Working Hours */}
      <WorkingHoursTable />

      {/* Google Play Protect Installation Guide Card */}
      <View style={styles.playProtectCard}>
        <View style={styles.playProtectHeader}>
          <ShieldAlert size={22} color={COLORS.warning} style={{ marginRight: 8 }} />
          <Text style={styles.playProtectTitle}>Google Play Protect Installation Notice</Text>
        </View>
        <Text style={styles.playProtectDesc}>
          If Android shows "Blocked by Play Protect" or "Unrecognized App" when installing this direct APK download, tap <Text style={{ fontWeight: '800', color: COLORS.textPrimary }}>"More details"</Text> and select <Text style={{ fontWeight: '800', color: COLORS.primary }}>"Install anyway"</Text>. This is standard for direct APK installs outside Google Play Store.
        </Text>
      </View>

      {/* Interactive Location & Navigation Map Card */}
      <View style={styles.mapCard}>
        <View style={styles.mapHeader}>
          <MapPin size={20} color={COLORS.primary} style={{ marginRight: 8 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.mapTitle}>Clinic Location & Map</Text>
            <Text style={styles.mapSub}>Near Kranti Chowk, Chhatrapati Sambhajinagar</Text>
          </View>
        </View>

        <Text style={styles.addressText}>{CLINIC_INFO.address}</Text>

        <TouchableOpacity style={styles.directionsBtn} onPress={handleOpenMaps}>
          <Navigation size={16} color="#FFF" style={{ marginRight: 6 }} />
          <Text style={styles.directionsText}>Get Turn-by-Turn Directions</Text>
        </TouchableOpacity>
      </View>

      {/* Contact Quick Details */}
      <View style={styles.contactDetailsCard}>
        <View style={styles.contactItem}>
          <Phone size={16} color={COLORS.primary} style={{ marginRight: 10 }} />
          <Text style={styles.contactText}>{CLINIC_INFO.phone}</Text>
        </View>

        <View style={styles.contactItem}>
          <Mail size={16} color={COLORS.primary} style={{ marginRight: 10 }} />
          <Text style={styles.contactText}>{CLINIC_INFO.email}</Text>
        </View>

        <View style={styles.contactItem}>
          <Globe size={16} color={COLORS.primary} style={{ marginRight: 10 }} />
          <Text style={styles.contactText}>www.advancedentistry.in</Text>
        </View>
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
  bannerCard: {
    backgroundColor: COLORS.surface,
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 14,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  logoBannerImg: {
    width: 90,
    height: 90,
    marginBottom: 10,
  },
  bannerTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  bannerTagline: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  doctorDetailCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  doctorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  docAvatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: COLORS.accentLight,
  },
  docName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  docQual: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: 2,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 4,
  },
  bioHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  bioBody: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 14,
  },
  subHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  certRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  certText: {
    fontSize: 12,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  playProtectCard: {
    backgroundColor: COLORS.warningBg,
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(217, 119, 6, 0.3)',
  },
  playProtectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  playProtectTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.warning,
    flex: 1,
  },
  playProtectDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  mapCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  mapHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  mapTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  mapSub: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  addressText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginVertical: 10,
  },
  directionsBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  directionsText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  contactDetailsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 10,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  }
});

