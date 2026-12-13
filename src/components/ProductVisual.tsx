import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { calculateDiscountPercent } from '../utils/currency';
import { COLORS, RADII, SPACING } from '../utils/theme';

interface ProductVisualProps {
  emoji: string;
  tintColor: string;
  price: number;
  originalPrice?: number;
  isOrganic?: boolean;
  inStock?: boolean;
  height?: number;
  emojiSize?: number;
}

export function ProductVisual({
  emoji,
  tintColor,
  price,
  originalPrice,
  isOrganic = false,
  inStock = true,
  height = 112,
  emojiSize = 48,
}: ProductVisualProps) {
  const discount = calculateDiscountPercent(price, originalPrice);

  return (
    <View style={[styles.box, { backgroundColor: tintColor, height }]}>
      <Text style={{ fontSize: emojiSize }}>{emoji}</Text>

      {discount !== null && (
        <View style={[styles.tag, styles.discountTag]}>
          <Text style={styles.discountText}>-{discount}%</Text>
        </View>
      )}

      {isOrganic && (
        <View style={[styles.tag, styles.organicTag]}>
          <Text style={styles.organicText}>Organic</Text>
        </View>
      )}

      {!inStock && (
        <View style={styles.outOfStockOverlay}>
          <Text style={styles.outOfStockText}>Out of Stock</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  tag: {
    position: 'absolute',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADII.full,
  },
  discountTag: {
    top: SPACING.xs,
    left: SPACING.xs,
    backgroundColor: COLORS.danger,
  },
  discountText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },
  organicTag: {
    top: SPACING.xs,
    right: SPACING.xs,
    backgroundColor: COLORS.primaryDark,
  },
  organicText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  outOfStockOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outOfStockText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});
