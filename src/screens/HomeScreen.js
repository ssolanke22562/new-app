import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { SERVICES, TESTIMONIALS } from '../data/mockData';
import { TrustBar } from '../components/TrustBar';
import { ServiceCard } from '../components/ServiceCard';
import { DoctorCard } from '../components/DoctorCard';
import { WorkingHoursTable } from '../components/WorkingHoursTable';
import { useApp } from '../context/AppContext';
import { Calendar, ShieldCheck, Sparkles, Star, ChevronRight, Bell } from 'lucide-react-native';

export const HomeScreen = ({ navigation }) => {
  const { setSelectedService, notificationsEnabled, setNotificationsEnabled, showToast } = useApp();

  const handleBookDirect = (service) => {
    setSelectedService(service);
    navigation.navigate('Book');
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    navigation.navigate('ServicesTab');
  };

  const handleNotificationOptIn = () => {
    setNotificationsEnabled(true);
    showToast('Push notifications enabled! You will receive appointment reminders.', 'success');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.heroCard}>
        <View style={styles.heroBadge}>
          <Sparkles size={12} color={COLORS.primary} />
          <Text style={styles.heroBadgeText}>Advanced Dental Care Center</Text>
        </View>

        <Text style={styles.heroTitle}>Your Smile, Our Priority</Text>
        <Text style={styles.heroSubtitle}>
          Painless root canals, invisible aligners, dental implants, & laser cosmetic smile transformations by Dr. Ganesh Janjal.
        </Text>

        <TouchableOpacity 
          style={styles.heroCtaBtn}
          onPress={() => navigation.navigate('Book')}
          activeOpacity={0.85}
        >
          <Calendar size={18} color="#FFF" style={{ marginRight: 8 }} />
          <Text style={styles.heroCtaText}>Book an Appointment Now</Text>
        </TouchableOpacity>
      </View>

      {/* Trust Statistics Bar */}
      <TrustBar />

      {/* Quick Services Preview */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Featured Dental Services</Text>
          <Text style={styles.sectionSub}>Comprehensive oral health solutions tailored to you</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('ServicesTab')}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.servicesGrid}>
        {SERVICES.slice(0, 6).map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelect={handleServiceSelect}
            onBookDirect={handleBookDirect}
          />
        ))}
      </View>

      {/* Why Choose Us Section */}
      <View style={styles.whySection}>
        <Text style={styles.whyTitle}>Why Patients Choose Us</Text>
        <Text style={styles.whySub}>Highest clinical safety standards & patient-first care</Text>

        <View style={styles.whyGrid}>
          <View style={styles.whyCard}>
            <View style={styles.whyIconCircle}>
              <ShieldCheck size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.whyCardTitle}>WHO 7-Step Sterilization</Text>
            <Text style={styles.whyCardDesc}>Class-B Autoclave & 100% disposable instruments opened in front of you.</Text>
          </View>

          <View style={styles.whyCard}>
            <View style={styles.whyIconCircle}>
              <Sparkles size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.whyCardTitle}>Painless Rotary Tech</Text>
            <Text style={styles.whyCardDesc}>Computerized endodontic apex locators for zero discomfort treatments.</Text>
          </View>
        </View>
      </View>

      {/* Doctor Teaser Card */}
      <DoctorCard onFullProfilePress={() => navigation.navigate('AboutTab')} />

      {/* Working Hours & Dynamic Notice */}
      <WorkingHoursTable />

      {/* Patient Reviews Preview */}
      <View style={styles.reviewsPreviewSection}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Patient Reviews</Text>
            <Text style={styles.sectionSub}>4.9 ★ Rating across 540+ Google Reviews</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('ReviewsTab')}>
            <Text style={styles.viewAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.reviewsScroll}>
          {TESTIMONIALS.map((item) => (
            <View key={item.id} style={styles.testimonialCard}>
              <View style={styles.testimonialHeader}>
                <Image source={{ uri: item.avatar }} style={styles.userAvatar} />
                <View>
                  <Text style={styles.userName}>{item.name}</Text>
                  <Text style={styles.treatmentName}>{item.treatment}</Text>
                </View>
              </View>
              <View style={styles.ratingRow}>
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={14} color="#F59E0B" fill="#F59E0B" />
                ))}
              </View>
              <Text style={styles.commentText} numberOfLines={3}>{item.comment}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Push Notification Opt-in Prompt */}
      {!notificationsEnabled && (
        <View style={styles.notifCard}>
          <View style={styles.notifLeft}>
            <View style={styles.notifIconCircle}>
              <Bell size={20} color={COLORS.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.notifTitle}>Never Miss a Checkup</Text>
              <Text style={styles.notifDesc}>Enable appointment reminders & clinic news.</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notifOptInBtn} onPress={handleNotificationOptIn}>
            <Text style={styles.notifOptInText}>Enable</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={{ height: 140 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 20,
    marginHorizontal: 16,
    marginTop: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 10,
    gap: 6,
  },
  heroBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
    marginBottom: 16,
  },
  heroCtaBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
  heroCtaText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 18,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  sectionSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  servicesGrid: {
    paddingHorizontal: 16,
  },
  whySection: {
    backgroundColor: COLORS.surface,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.borderLight,
  },
  whyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  whySub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 14,
    marginTop: 2,
  },
  whyGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  whyCard: {
    flex: 1,
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: 16,
    padding: 12,
  },
  whyIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  whyCardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  whyCardDesc: {
    fontSize: 11,
    color: COLORS.textSecondary,
    lineHeight: 15,
  },
  reviewsPreviewSection: {
    marginVertical: 10,
  },
  reviewsScroll: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 12,
  },
  testimonialCard: {
    width: 260,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  testimonialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  userName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  treatmentName: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
  },
  ratingRow: {
    flexDirection: 'row',
    gap: 2,
    marginBottom: 6,
  },
  commentText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  notifCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  notifLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  notifIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  notifTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  notifDesc: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  notifOptInBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  notifOptInText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  }
});
