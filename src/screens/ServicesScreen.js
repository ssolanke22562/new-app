import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { SERVICES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react-native';
import { Search, ArrowRight, HelpCircle, CheckCircle2 } from 'lucide-react-native';

const CATEGORIES = ['All', 'General', 'Endodontics', 'Orthodontics', 'Surgical', 'Cosmetic', 'Pediatric'];

export const ServicesScreen = ({ navigation }) => {
  const { setSelectedService } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const filteredServices = SERVICES.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesQuery = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleBookService = (service) => {
    setSelectedService(service);
    navigation.navigate('Book');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Search Input Bar */}
      <View style={styles.searchContainer}>
        <Search size={18} color={COLORS.textMuted} style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search treatments (e.g., Root Canal, Braces, Whitening)..."
          placeholderTextColor={COLORS.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Category Chips Scroll */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, activeCategory === cat && styles.activeChip]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.chipText, activeCategory === cat && styles.activeChipText]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Services List */}
      <View style={styles.listContainer}>
        {filteredServices.map(service => {
          const IconComponent = Icons[service.iconName] || Icons.Stethoscope;
          const isExpanded = expandedId === service.id;

          return (
            <View key={service.id} style={styles.serviceCard}>
              <TouchableOpacity 
                style={styles.cardHeader}
                onPress={() => setExpandedId(isExpanded ? null : service.id)}
                activeOpacity={0.8}
              >
                <View style={styles.iconCircle}>
                  <IconComponent size={22} color={COLORS.primary} />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <View style={styles.badgeRow}>
                    <Text style={styles.categoryTag}>{service.category}</Text>
                    <Text style={styles.durationTag}>{service.duration}</Text>
                  </View>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceDesc}>{service.shortDesc}</Text>
                </View>
              </TouchableOpacity>

              {/* Price & Primary CTA */}
              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.feeLabel}>Estimated Fee</Text>
                  <Text style={styles.feeValue}>{service.priceRange}</Text>
                </View>

                <TouchableOpacity 
                  style={styles.bookBtn}
                  onPress={() => handleBookService(service)}
                >
                  <Text style={styles.bookBtnText}>Book Treatment</Text>
                  <ArrowRight size={14} color="#FFF" style={{ marginLeft: 4 }} />
                </TouchableOpacity>
              </View>

              {/* Expanded Details */}
              {isExpanded && (
                <View style={styles.expandedContent}>
                  <Text style={styles.detailsTitle}>Treatment Overview</Text>
                  <Text style={styles.detailsBody}>{service.details}</Text>

                  <Text style={styles.detailsTitle}>Key Benefits</Text>
                  {service.benefits.map((b, idx) => (
                    <View key={idx} style={styles.benefitRow}>
                      <CheckCircle2 size={14} color={COLORS.accent} style={{ marginRight: 6 }} />
                      <Text style={styles.benefitText}>{b}</Text>
                    </View>
                  ))}

                  {service.faqs && service.faqs.length > 0 && (
                    <View style={styles.faqBox}>
                      <View style={styles.faqHeader}>
                        <HelpCircle size={14} color={COLORS.primary} style={{ marginRight: 4 }} />
                        <Text style={styles.faqTitle}>Frequently Asked Question</Text>
                      </View>
                      <Text style={styles.faqQ}>Q: {service.faqs[0].q}</Text>
                      <Text style={styles.faqA}>A: {service.faqs[0].a}</Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          );
        })}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  categoryScroll: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  activeChipText: {
    color: '#FFF',
    fontWeight: '700',
  },
  listContainer: {
    paddingHorizontal: 16,
  },
  serviceCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  categoryTag: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.primary,
    backgroundColor: COLORS.surfaceSecondary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  durationTag: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  serviceDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 17,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  feeLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
  },
  feeValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  bookBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
  expandedContent: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  detailsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 6,
    marginBottom: 4,
  },
  detailsBody: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  benefitText: {
    fontSize: 12,
    color: COLORS.textPrimary,
  },
  faqBox: {
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  faqTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  faqQ: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  faqA: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  }
});
