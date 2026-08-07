import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { CLINIC_INFO } from '../data/mockData';
import { Award, CheckCircle2, ChevronRight } from 'lucide-react-native';

export const DoctorCard = ({ onFullProfilePress }) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400' }}
          style={styles.doctorImg}
        />
        <View style={styles.infoContainer}>
          <View style={styles.badgeRow}>
            <Award size={14} color={COLORS.primary} />
            <Text style={styles.badgeText}>Lead Dental Surgeon</Text>
          </View>
          <Text style={styles.docName}>{CLINIC_INFO.doctorName}</Text>
          <Text style={styles.qualifications}>{CLINIC_INFO.qualifications}</Text>
          <Text style={styles.expText}>12+ Years Clinical Excellence</Text>
        </View>
      </View>

      <Text style={styles.bioText} numberOfLines={3}>
        {CLINIC_INFO.bio}
      </Text>

      <View style={styles.certList}>
        {CLINIC_INFO.certifications.slice(0, 2).map((cert, index) => (
          <View key={index} style={styles.certItem}>
            <CheckCircle2 size={14} color={COLORS.accent} style={{ marginRight: 6 }} />
            <Text style={styles.certText}>{cert}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.linkBtn} onPress={onFullProfilePress}>
        <Text style={styles.linkText}>View Complete Qualifications & Awards</Text>
        <ChevronRight size={16} color={COLORS.primary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  doctorImg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: COLORS.accentLight,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 14,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 4,
  },
  docName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  qualifications: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: 1,
  },
  expText: {
    fontSize: 11,
    color: COLORS.accent,
    fontWeight: '700',
    marginTop: 2,
  },
  bioText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
    marginBottom: 12,
  },
  certList: {
    marginBottom: 12,
    gap: 6,
  },
  certItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  certText: {
    fontSize: 12,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  linkText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  }
});
