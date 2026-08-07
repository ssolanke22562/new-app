import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { Sparkles, SlidersHorizontal } from 'lucide-react-native';

export const BeforeAfterSlider = ({ item }) => {
  const [showAfter, setShowAfter] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.category}>{item.category}</Text>
        </View>
        <TouchableOpacity 
          style={styles.toggleBtn}
          onPress={() => setShowAfter(!showAfter)}
        >
          <SlidersHorizontal size={14} color={COLORS.primary} style={{ marginRight: 4 }} />
          <Text style={styles.toggleText}>{showAfter ? "View Before" : "View After"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={{ uri: showAfter ? item.afterImg : item.beforeImg }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={[styles.badge, showAfter ? styles.afterBadge : styles.beforeBadge]}>
          <Sparkles size={12} color="#FFF" style={{ marginRight: 4 }} />
          <Text style={styles.badgeText}>{showAfter ? "AFTER TRANSFORM" : "BEFORE TREATMENT"}</Text>
        </View>
      </View>

      <Text style={styles.description}>{item.description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  category: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 1,
  },
  toggleBtn: {
    backgroundColor: COLORS.accentLight,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  imageContainer: {
    height: 200,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 10,
    backgroundColor: '#E2E8F0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  afterBadge: {
    backgroundColor: COLORS.primary,
  },
  beforeBadge: {
    backgroundColor: '#64748B',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17,
  }
});
