import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { CLINIC_INFO } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Clock, Bell } from 'lucide-react-native';

export const WorkingHoursTable = () => {
  const { config } = useApp();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Clock size={18} color={COLORS.primary} style={{ marginRight: 6 }} />
        <Text style={styles.title}>Clinic Working Hours</Text>
      </View>

      {/* Dynamic Announcement / Holiday Notice Banner */}
      {config.holiday_banner ? (
        <View style={styles.bannerContainer}>
          <Bell size={16} color={COLORS.warning} style={{ marginTop: 2, marginRight: 8 }} />
          <Text style={styles.bannerText}>{config.holiday_banner}</Text>
        </View>
      ) : null}

      <View style={styles.table}>
        {CLINIC_INFO.workingHours.map((item, idx) => (
          <View key={idx} style={[styles.row, idx !== CLINIC_INFO.workingHours.length - 1 && styles.rowBorder]}>
            <View style={styles.dayCol}>
              <Text style={styles.dayText}>{item.day}</Text>
              {item.isToday && <View style={styles.todayPill}><Text style={styles.todayText}>Today</Text></View>}
            </View>
            <Text style={styles.timeText}>{item.time}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.warningBg,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(217, 119, 6, 0.25)',
    marginBottom: 12,
  },
  bannerText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.warning,
    lineHeight: 17,
  },
  table: {
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  dayCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dayText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  todayPill: {
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  todayText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  }
});
