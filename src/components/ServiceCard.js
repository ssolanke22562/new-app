import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import * as Icons from 'lucide-react-native';
import { ArrowRight } from 'lucide-react-native';

export const ServiceCard = ({ service, onSelect, onBookDirect }) => {
  // Dynamically resolve icon
  const IconComponent = Icons[service.iconName] || Icons.Stethoscope;

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onSelect(service)}
      activeOpacity={0.8}
    >
      <View style={styles.headerRow}>
        <View style={styles.iconContainer}>
          <IconComponent size={22} color={COLORS.primary} />
        </View>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{service.category}</Text>
        </View>
      </View>

      <Text style={styles.title}>{service.title}</Text>
      <Text style={styles.shortDesc} numberOfLines={2}>{service.shortDesc}</Text>

      <View style={styles.footerRow}>
        <View>
          <Text style={styles.priceLabel}>Estimated Fee</Text>
          <Text style={styles.priceValue}>{service.priceRange}</Text>
        </View>

        <TouchableOpacity 
          style={styles.bookActionBtn}
          onPress={() => onBookDirect(service)}
        >
          <Text style={styles.bookActionText}>Book</Text>
          <ArrowRight size={14} color="#FFF" style={{ marginLeft: 4 }} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: COLORS.surfaceSecondary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  shortDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 14,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  priceLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  priceValue: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  bookActionBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookActionText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  }
});
