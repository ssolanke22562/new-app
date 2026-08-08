import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Linking, ActivityIndicator } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { CLINIC_INFO, FAQS } from '../data/mockData';
import { ApiService } from '../services/api';
import { useApp } from '../context/AppContext';
import { Phone, MessageCircle, Mail, MapPin, ShieldAlert, Send, ChevronDown, ChevronUp, Instagram, Facebook, Youtube } from 'lucide-react-native';

export const ContactScreen = () => {
  const { showToast } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim() || !message.trim()) {
      showToast('Please enter your Name, Phone number, and Message.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await ApiService.submitContact({ name, phone, email, message });
      if (res.success) {
        showToast(res.message, 'success');
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      }
    } catch (err) {
      showToast(err.message || 'Failed to submit inquiry.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCallEmergency = () => {
    Linking.openURL(`tel:${CLINIC_INFO.emergencyPhone.replace(/\s+/g, '')}`);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Dr. Ganesh Janjal, I would like to inquire about dental treatment at Dr. Patil's Centre of Advance Dentistry.");
    Linking.openURL(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Emergency Dental Care Callout Card */}
      <View style={styles.emergencyCard}>
        <View style={styles.emergencyHeader}>
          <ShieldAlert size={24} color={COLORS.emergency} style={{ marginRight: 8 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.emergencyTitle}>Dental Emergency Care</Text>
            <Text style={styles.emergencySub}>Severe pain, tooth fracture, or trauma? We prioritize emergency walk-ins 24/7.</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.emergencyBtn} onPress={handleCallEmergency}>
          <Phone size={16} color="#FFF" style={{ marginRight: 6 }} />
          <Text style={styles.emergencyBtnText}>Call Emergency Hotline: {CLINIC_INFO.emergencyPhone}</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Action Contact Grid */}
      <View style={styles.quickGrid}>
        <TouchableOpacity style={styles.quickCard} onPress={() => Linking.openURL(`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`)}>
          <Phone size={22} color={COLORS.primary} />
          <Text style={styles.quickLabel}>Call Clinic</Text>
          <Text style={styles.quickValue}>{CLINIC_INFO.phone}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickCard} onPress={handleWhatsApp}>
          <MessageCircle size={22} color="#25D366" />
          <Text style={styles.quickLabel}>WhatsApp Chat</Text>
          <Text style={styles.quickValue}>Instant Response</Text>
        </TouchableOpacity>
      </View>

      {/* Contact Form */}
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Send Us a Message</Text>
        <Text style={styles.formSub}>Inquire about treatments, EMI options, or second opinions:</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Your Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Anjali Gupta"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. +91 98765 43210"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. anjali@example.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Your Inquiry / Question *</Text>
          <TextInput
            style={[styles.input, { height: 90, textAlignVertical: 'top', paddingTop: 10 }]}
            placeholder="Type your message here..."
            multiline
            value={message}
            onChangeText={setMessage}
          />
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={submitting}>
          {submitting ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <>
              <Send size={16} color="#FFF" style={{ marginRight: 6 }} />
              <Text style={styles.submitBtnText}>Send Message</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* FAQs Section */}
      <View style={styles.faqSection}>
        <Text style={styles.faqSectionTitle}>Frequently Asked Questions</Text>

        {FAQS.map((faq, index) => {
          const isExpanded = expandedFaq === index;
          return (
            <TouchableOpacity
              key={index}
              style={styles.faqItem}
              onPress={() => setExpandedFaq(isExpanded ? null : index)}
            >
              <View style={styles.faqQuestionRow}>
                <Text style={styles.faqQText}>{faq.q}</Text>
                {isExpanded ? <ChevronUp size={18} color={COLORS.primary} /> : <ChevronDown size={18} color={COLORS.textMuted} />}
              </View>
              {isExpanded && <Text style={styles.faqAText}>{faq.a}</Text>}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Social Links Bar */}
      <View style={styles.socialRow}>
        <TouchableOpacity style={styles.socialIcon} onPress={() => Linking.openURL('https://instagram.com')}>
          <Instagram size={20} color="#E4405F" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon} onPress={() => Linking.openURL('https://facebook.com')}>
          <Facebook size={20} color="#1877F2" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon} onPress={() => Linking.openURL('https://youtube.com')}>
          <Youtube size={20} color="#FF0000" />
        </TouchableOpacity>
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
  emergencyCard: {
    backgroundColor: COLORS.emergencyBg,
    borderRadius: 20,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 14,
    borderWidth: 1,
    borderColor: 'rgba(220, 38, 38, 0.25)',
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.emergency,
  },
  emergencySub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 17,
  },
  emergencyBtn: {
    backgroundColor: COLORS.emergency,
    paddingVertical: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyBtnText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginVertical: 14,
  },
  quickCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.small,
  },
  quickLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 6,
  },
  quickValue: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.medium,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  formSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 14,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  input: {
    backgroundColor: COLORS.surfaceSecondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    ...SHADOWS.medium,
  },
  submitBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  faqSection: {
    paddingHorizontal: 16,
    marginVertical: 10,
  },
  faqSectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  faqItem: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  faqQuestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqQText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  faqAText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 8,
    lineHeight: 18,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginVertical: 14,
  },
  socialIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  }
});
