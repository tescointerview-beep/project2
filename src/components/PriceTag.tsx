import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { calculateDiscountPercent, formatPrice } from '../utils/currency';
import { COLORS, SPACING } from '../utils/theme';

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'lg';
}

export function PriceTag({
  price,
  originalPrice,
  size = 'sm',
}: PriceTagProps) {
  const discount = calculateDiscountPercent(price, originalPrice);

  return (
    <View style={styles.row}>
      <Text style={size === 'lg' ? styles.priceLg : styles.priceSm}>
        {formatPrice(price)}
      </Text>
      {originalPrice !== undefined && discount !== null && (
        <Text style={size === 'lg' ? styles.originalLg : styles.originalSm}>
          {formatPrice(originalPrice)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: SPACING.xs,
  },
  priceSm: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  priceLg: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  originalSm: {
    fontSize: 12,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
  },
  originalLg: {
    fontSize: 15,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
  },
});
