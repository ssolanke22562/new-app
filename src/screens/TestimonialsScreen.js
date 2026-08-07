import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { TESTIMONIALS, BEFORE_AFTER_CASES, CLINIC_INFO } from '../data/mockData';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Star, ShieldCheck, Sparkles, ThumbsUp } from 'lucide-react-native';

const FILTERS = ['All', 'Invisalign Clear Aligners', 'Full Mouth Dental Implants', 'Laser Teeth Whitening & Root Canal'];

export const TestimonialsScreen = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredTestimonials = TESTIMONIALS.filter(t => 
    activeFilter === 'All' || t.treatment === activeFilter
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Google Aggregate Rating Header Badge */}
      <View style={styles.googleRatingCard}>
        <View style={styles.googleRow}>
          <Text style={styles.googleBrand}>Google Reviews</Text>
          <View style={styles.verifiedBadge}>
            <ShieldCheck size={12} color={COLORS.primary} style={{ marginRight: 2 }} />
            <Text style={styles.verifiedText}>100% Verified</Text>
          </View>
        </View>

        <View style={styles.scoreRow}>
          <Text style={styles.bigScore}>{CLINIC_INFO.googleRating}</Text>
          <View style={{ marginLeft: 12 }}>
            <View style={styles.starsRow}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} color="#F59E0B" fill="#F59E0B" />
              ))}
            </View>
            <Text style={styles.reviewsCount}>Based on {CLINIC_INFO.totalReviews}+ Patient Reviews</Text>
          </View>
        </View>
      </View>

      {/* Before & After Smile Transformations */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Sparkles size={18} color={COLORS.primary} style={{ marginRight: 6 }} />
          <Text style={styles.sectionTitle}>Smile Transformation Gallery</Text>
        </View>
        <Text style={styles.sectionSub}>Interactive before & after cosmetic & orthodontic case studies:</Text>

        {BEFORE_AFTER_CASES.map(item => (
          <BeforeAfterSlider key={item.id} item={item} />
        ))}
      </View>

      {/* Patient Reviews Section */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <ThumbsUp size={18} color={COLORS.primary} style={{ marginRight: 6 }} />
          <Text style={styles.sectionTitle}>Patient Stories & Reviews</Text>
        </View>

        {/* Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {FILTERS.map(filter => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterChip, activeFilter === filter && styles.activeFilterChip]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[styles.filterChipText, activeFilter === filter && styles.activeFilterChipText]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Reviews List */}
        <View style={styles.reviewsList}>
          {filteredTestimonials.map((item) => (
            <View key={item.id} style={styles.reviewCard}>
              <View style={styles.reviewTop}>
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.patientName}>{item.name}, {item.age} yrs</Text>
                  <Text style={styles.treatmentTag}>{item.treatment}</Text>
                </View>
                <Text style={styles.reviewDate}>{item.date}</Text>
              </View>

              <View style={styles.starRow}>
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={14} color="#F59E0B" fill="#F59E0B" />
                ))}
              </View>

              <Text style={styles.commentBody}>{item.comment}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  googleRatingCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 16,
    marginTop: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  googleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  googleBrand: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bigScore: {
    fontSize: 36,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewsCount: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: 2,
  },
  sectionContainer: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  sectionSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 12,
  },
  filterScroll: {
    gap: 8,
    marginVertical: 10,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeFilterChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  activeFilterChipText: {
    color: '#FFF',
    fontWeight: '700',
  },
  reviewsList: {
    gap: 12,
    marginTop: 6,
  },
  reviewCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  reviewTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  patientName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  treatmentTag: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
  },
  reviewDate: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  starRow: {
    flexDirection: 'row',
    gap: 2,
    marginBottom: 8,
  },
  commentBody: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  }
});
