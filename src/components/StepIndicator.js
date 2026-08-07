import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { Check } from 'lucide-react-native';

export const StepIndicator = ({ currentStep }) => {
  const steps = [
    { number: 1, label: 'Service' },
    { number: 2, label: 'Slot' },
    { number: 3, label: 'Details' },
    { number: 4, label: 'Confirm' }
  ];

  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.number;
        const isActive = currentStep === step.number;

        return (
          <React.Fragment key={step.number}>
            <View style={styles.stepItem}>
              <View style={[
                styles.circle,
                isCompleted && styles.completedCircle,
                isActive && styles.activeCircle
              ]}>
                {isCompleted ? (
                  <Check size={14} color="#FFF" />
                ) : (
                  <Text style={[styles.circleText, (isActive || isCompleted) && styles.activeCircleText]}>
                    {step.number}
                  </Text>
                )}
              </View>
              <Text style={[styles.label, (isActive || isCompleted) && styles.activeLabel]}>
                {step.label}
              </Text>
            </View>

            {index < steps.length - 1 && (
              <View style={[styles.line, currentStep > step.number && styles.completedLine]} />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  stepItem: {
    alignItems: 'center',
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceSecondary,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  activeCircle: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  completedCircle: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  circleText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  activeCircleText: {
    color: '#FFF',
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  activeLabel: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: COLORS.border,
    marginHorizontal: 8,
    marginBottom: 14,
  },
  completedLine: {
    backgroundColor: COLORS.accent,
  }
});
