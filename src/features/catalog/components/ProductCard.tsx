import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  PriceTag,
  ProductVisual,
  QuantityStepper,
} from '../../../components';
import { COLORS, RADII, SHADOWS, SPACING } from '../../../utils/theme';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  cartQuantity: number;
  onPress: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  width?: number;
}

export function ProductCard({
  product,
  cartQuantity,
  onPress,
  onAddToCart,
  onIncrement,
  onDecrement,
  width,
}: ProductCardProps) {
  return (
    <Pressable
      testID={`product-card-${product.id}`}
      onPress={() => onPress(product)}
      style={({ pressed }) => [
        styles.card,
        width !== undefined ? { width } : styles.flexCard,
        pressed && styles.pressed,
      ]}
    >
      <ProductVisual
        emoji={product.emoji}
        tintColor={product.tintColor}
        price={product.price}
        originalPrice={product.originalPrice}
        isOrganic={product.isOrganic}
        inStock={product.inStock}
        height={104}
        emojiSize={44}
      />

      <View style={styles.body}>
        <Text numberOfLines={1} style={styles.brand}>
          {product.brand}
        </Text>
        <Text numberOfLines={2} style={styles.name}>
          {product.name}
        </Text>
        <Text style={styles.unit}>
          {product.unit} · ★ {product.rating.toFixed(1)}
        </Text>
      </View>

      <View style={styles.footer}>
        <PriceTag price={product.price} originalPrice={product.originalPrice} />

        {cartQuantity > 0 ? (
          <QuantityStepper
            compact
            quantity={cartQuantity}
            max={product.stockCount}
            onIncrement={() => onIncrement(product.id)}
            onDecrement={() => onDecrement(product.id)}
            testIDPrefix={`card-${product.id}`}
          />
        ) : (
          <Pressable
            testID={`add-btn-${product.id}`}
            disabled={!product.inStock}
            onPress={() => onAddToCart(product)}
            style={[styles.addBtn, !product.inStock && styles.addBtnDisabled]}
          >
            <Text style={styles.addBtnText}>
              {product.inStock ? '+ Add' : 'Sold Out'}
            </Text>
          </Pressable>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'space-between',
    ...SHADOWS.card,
  },
  flexCard: {
    flex: 1,
  },
  body: {
    marginTop: SPACING.sm,
    flex: 1,
  },
  brand: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  name: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 18,
  },
  unit: {
    marginTop: 3,
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  footer: {
    marginTop: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
  },
  addBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADII.md,
  },
  addBtnDisabled: {
    backgroundColor: COLORS.surfaceAlt,
  },
  addBtnText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.92,
  },
});
