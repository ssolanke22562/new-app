import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { BLOG_POSTS } from '../data/mockData';
import { BookOpen, Clock, ChevronRight } from 'lucide-react-native';

export const DentalTipsScreen = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <BookOpen size={22} color={COLORS.primary} style={{ marginRight: 8 }} />
        <View>
          <Text style={styles.title}>Dental Health & Hygiene Tips</Text>
          <Text style={styles.sub}>Expert oral care advice from Dr. Ganesh Janjal</Text>
        </View>
      </View>

      <View style={styles.list}>
        {BLOG_POSTS.map(post => (
          <TouchableOpacity key={post.id} style={styles.blogCard} activeOpacity={0.85}>
            <View style={styles.badgeRow}>
              <Text style={styles.categoryBadge}>{post.category}</Text>
              <View style={styles.timeRow}>
                <Clock size={12} color={COLORS.textMuted} style={{ marginRight: 4 }} />
                <Text style={styles.timeText}>{post.readTime}</Text>
              </View>
            </View>

            <Text style={styles.postTitle}>{post.title}</Text>
            <Text style={styles.postSummary}>{post.summary}</Text>

            <View style={styles.cardFooter}>
              <Text style={styles.readMoreText}>Read Article</Text>
              <ChevronRight size={14} color={COLORS.primary} />
            </View>
          </TouchableOpacity>
        ))}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  sub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  list: {
    padding: 16,
    gap: 14,
  },
  blogCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  postSummary: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  readMoreText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  }
});
