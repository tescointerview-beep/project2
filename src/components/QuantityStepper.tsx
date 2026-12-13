import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADII, SPACING } from '../utils/theme';

interface QuantityStepperProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  max?: number;
  compact?: boolean;
  testIDPrefix?: string;
}

export function QuantityStepper({
  quantity,
  onIncrement,
  onDecrement,
  max,
  compact = false,
  testIDPrefix = 'stepper',
}: QuantityStepperProps) {
  const atMax = max !== undefined && quantity >= max;

  return (
    <View style={[styles.container, compact && styles.compactContainer]}>
      <Pressable
        testID={`${testIDPrefix}-dec`}
        accessibilityLabel="Decrease quantity"
        onPress={onDecrement}
        style={[styles.button, compact && styles.compactButton]}
      >
        <Text style={styles.buttonText}>−</Text>
      </Pressable>
      <Text
        testID={`${testIDPrefix}-qty`}
        style={[styles.qty, compact && styles.compactQty]}
      >
        {quantity}
      </Text>
      <Pressable
        testID={`${testIDPrefix}-inc`}
        accessibilityLabel="Increase quantity"
        disabled={atMax}
        onPress={onIncrement}
        style={[
          styles.button,
          compact && styles.compactButton,
          atMax && styles.disabled,
        ]}
      >
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingHorizontal: SPACING.xs,
    height: 36,
  },
  compactContainer: {
    height: 30,
  },
  button: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactButton: {
    width: 24,
    height: 24,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primaryDark,
    lineHeight: 20,
  },
  qty: {
    minWidth: 26,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  compactQty: {
    minWidth: 20,
    fontSize: 13,
  },
  disabled: {
    opacity: 0.35,
  },
});
