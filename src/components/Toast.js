import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SHADOWS } from '../theme/colors';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle } from 'lucide-react-native';

export const Toast = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  const isError = toastMessage.type === 'error';

  return (
    <View style={[styles.toast, isError ? styles.toastError : styles.toastSuccess]}>
      {isError ? (
        <AlertCircle size={18} color="#FFF" style={{ marginRight: 8 }} />
      ) : (
        <CheckCircle2 size={18} color="#FFF" style={{ marginRight: 8 }} />
      )}
      <Text style={styles.text}>{toastMessage.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 9999,
    ...SHADOWS.large,
  },
  toastSuccess: {
    backgroundColor: COLORS.primary,
  },
  toastError: {
    backgroundColor: COLORS.emergency,
  },
  text: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  }
});
