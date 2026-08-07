import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { Award, Users, ThumbsUp, Star } from 'lucide-react-native';

export const TrustBar = () => {
  const stats = [
    { id: '1', label: 'Years Exp.', value: '12+', icon: Award },
    { id: '2', label: 'Patients', value: '5,000+', icon: Users },
    { id: '3', label: 'Success Rate', value: '99%', icon: ThumbsUp },
    { id: '4', label: 'Google Rating', value: '4.9 ★', icon: Star }
  ];

  return (
    <View style={styles.container}>
      {stats.map((item) => {
        const IconComponent = item.icon;
        return (
          <View key={item.id} style={styles.statItem}>
            <View style={styles.iconCircle}>
              <IconComponent size={18} color={COLORS.primary} />
            </View>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 8,
    marginHorizontal: 16,
    marginVertical: 12,
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: 2,
    textAlign: 'center',
  }
});
