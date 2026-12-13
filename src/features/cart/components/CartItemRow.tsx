import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { QuantityStepper } from '../../../components';
import { formatPrice } from '../../../utils/currency';
import { COLORS, RADII, SHADOWS, SPACING } from '../../../utils/theme';
import type { CartItem } from '../types';

interface CartItemRowProps {
  item: CartItem;
  onPressProduct: (productId: string) => void;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
}

export function CartItemRow({
  item,
  onPressProduct,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemRowProps) {
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  return (
    <View testID={`cart-item-${product.id}`} style={styles.card}>
      <Pressable
        onPress={() => onPressProduct(product.id)}
        style={[styles.thumb, { backgroundColor: product.tintColor }]}
      >
        <Text style={styles.emoji}>{product.emoji}</Text>
      </Pressable>

      <View style={styles.details}>
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => onPressProduct(product.id)}
            style={styles.titleWrap}
          >
            <Text numberOfLines={1} style={styles.name}>
              {product.name}
            </Text>
            <Text style={styles.meta}>
              {product.unit} · {formatPrice(product.price)} each
            </Text>
          </Pressable>

          <Pressable
            testID={`remove-cart-${product.id}`}
            accessibilityLabel={`Remove ${product.name}`}
            onPress={() => onRemove(product.id)}
            style={styles.removeBtn}
          >
            <Text style={styles.removeText}>✕</Text>
          </Pressable>
        </View>

        <View style={styles.bottomRow}>
          <QuantityStepper
            compact
            quantity={quantity}
            max={product.stockCount}
            onIncrement={() => onIncrement(product.id)}
            onDecrement={() => onDecrement(product.id)}
            testIDPrefix={`cart-${product.id}`}
          />
          <Text style={styles.lineTotal}>{formatPrice(lineTotal)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
    ...SHADOWS.card,
  },
  thumb: {
    width: 68,
    height: 68,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 32,
  },
  details: {
    flex: 1,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  titleWrap: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  meta: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  removeBtn: {
    padding: 4,
  },
  removeText: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: '700',
  },
  bottomRow: {
    marginTop: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lineTotal: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
});
