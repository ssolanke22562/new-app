import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { CLINIC_GALLERY } from '../data/mockData';
import { Maximize2, X, ShieldCheck } from 'lucide-react-native';

export const LightboxGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <ShieldCheck size={18} color={COLORS.primary} style={{ marginRight: 6 }} />
        <Text style={styles.sectionTitle}>Facility & Technology Showcase</Text>
      </View>
      <Text style={styles.sectionSub}>Tap any photo to view in high-resolution lightbox</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollList}>
        {CLINIC_GALLERY.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.galleryCard}
            onPress={() => setSelectedPhoto(item)}
            activeOpacity={0.85}
          >
            <Image source={{ uri: item.url }} style={styles.thumbImage} />
            <View style={styles.zoomBadge}>
              <Maximize2 size={12} color="#FFF" />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.photoTitle} numberOfLines={1}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <Modal transparent animationType="fade" visible={!!selectedPhoto} onRequestClose={() => setSelectedPhoto(null)}>
          <View style={styles.modalOverlay}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setSelectedPhoto(null)}>
              <X size={24} color="#FFF" />
            </TouchableOpacity>

            <View style={styles.lightboxCard}>
              <Image source={{ uri: selectedPhoto.url }} style={styles.fullImage} resizeMode="contain" />
              <View style={styles.modalTextContainer}>
                <Text style={styles.modalTitle}>{selectedPhoto.title}</Text>
                <Text style={styles.modalDesc}>{selectedPhoto.desc}</Text>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  sectionSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    paddingHorizontal: 16,
    marginTop: 2,
    marginBottom: 12,
  },
  scrollList: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 12,
  },
  galleryCard: {
    width: 200,
    height: 140,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    position: 'relative',
    ...SHADOWS.small,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  zoomBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(15, 118, 110, 0.75)',
    padding: 6,
    borderRadius: 12,
  },
  cardInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  photoTitle: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  closeBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 10,
    borderRadius: 20,
    zIndex: 10,
  },
  lightboxCard: {
    width: '100%',
    maxHeight: '80%',
    alignItems: 'center',
  },
  fullImage: {
    width: '100%',
    height: 300,
    borderRadius: 16,
  },
  modalTextContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  modalTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
    textAlign: 'center',
  },
  modalDesc: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  }
});
