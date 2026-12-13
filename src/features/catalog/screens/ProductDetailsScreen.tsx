import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Badge,
  Button,
  EmptyState,
  LoadingState,
  PriceTag,
  ProductVisual,
  QuantityStepper,
} from '../../../components';
import type { ProductDetailsScreenProps } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { calculateDiscountPercent, formatPrice } from '../../../utils/currency';
import { formatRating } from '../../../utils/formatting';
import { COLORS, RADII, SPACING } from '../../../utils/theme';
import {
  addToCart,
  decrementQuantity,
  incrementQuantity,
} from '../../cart/store/cartSlice';
import { ProductCard } from '../components/ProductCard';
import { CATEGORY_MAP } from '../data/categories';
import { loadProductDetails } from '../store/catalogSlice';

export function ProductDetailsScreen({
  navigation,
  route,
}: ProductDetailsScreenProps) {
  const { productId } = route.params;
  const dispatch = useAppDispatch();
  const { selectedProduct, relatedProducts, detailStatus, error } =
    useAppSelector(state => state.catalog);
  const cartItemsById = useAppSelector(state => state.cart.itemsById);
  const [pendingQty, setPendingQty] = useState(1);

  useEffect(() => {
    setPendingQty(1);
    dispatch(loadProductDetails(productId));
  }, [dispatch, productId]);

  if (
    detailStatus === 'loading' &&
    selectedProduct?.id !== productId
  ) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom']}>
        <LoadingState message="Loading product details..." />
      </SafeAreaView>
    );
  }

  if (detailStatus === 'failed' || !selectedProduct) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom']}>
        <EmptyState
          icon="⚠️"
          title="Product unavailable"
          subtitle={error ?? 'We could not find that grocery item.'}
          actionLabel="Go Back"
          onAction={() => navigation.goBack()}
        />
      </SafeAreaView>
    );
  }

  const cartQty = cartItemsById[selectedProduct.id]?.quantity ?? 0;
  const category = CATEGORY_MAP[selectedProduct.categoryId];
  const discount = calculateDiscountPercent(
    selectedProduct.price,
    selectedProduct.originalPrice,
  );

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.heroWrap}>
          <ProductVisual
            emoji={selectedProduct.emoji}
            tintColor={selectedProduct.tintColor}
            price={selectedProduct.price}
            originalPrice={selectedProduct.originalPrice}
            isOrganic={selectedProduct.isOrganic}
            inStock={selectedProduct.inStock}
            height={210}
            emojiSize={84}
          />
        </View>

        <View style={styles.content}>
          <View style={styles.badgeRow}>
            {category && <Badge label={`${category.icon} ${category.name}`} />}
            {selectedProduct.isOrganic && (
              <Badge label="Certified Organic" tone="success" />
            )}
            {discount !== null && (
              <Badge label={`Save ${discount}%`} tone="warning" />
            )}
          </View>

          <Text style={styles.brand}>{selectedProduct.brand}</Text>
          <Text testID="detail-product-name" style={styles.name}>
            {selectedProduct.name}
          </Text>

          <View style={styles.metaRow}>
            <Text style={styles.unit}>{selectedProduct.unit}</Text>
            <Text style={styles.dot}>·</Text>
            <Text style={styles.rating}>
              ★ {formatRating(selectedProduct.rating, selectedProduct.reviewCount)}
            </Text>
            <Text style={styles.dot}>·</Text>
            <Text
              style={[
                styles.stock,
                !selectedProduct.inStock && styles.outOfStockText,
              ]}
            >
              {selectedProduct.inStock
                ? `In stock (${selectedProduct.stockCount})`
                : 'Out of stock'}
            </Text>
          </View>

          <View style={styles.priceBlock}>
            <PriceTag
              price={selectedProduct.price}
              originalPrice={selectedProduct.originalPrice}
              size="lg"
            />
            <Text style={styles.sku}>SKU: {selectedProduct.sku}</Text>
          </View>

          <Text style={styles.sectionTitle}>About this item</Text>
          <Text style={styles.description}>{selectedProduct.description}</Text>

          {selectedProduct.nutrition && (
            <View style={styles.nutritionCard}>
              <Text style={styles.nutritionHeading}>
                Nutrition Facts (per {selectedProduct.nutrition.servingSize})
              </Text>
              <View style={styles.nutritionGrid}>
                <NutritionStat
                  label="Calories"
                  value={String(selectedProduct.nutrition.calories)}
                />
                <NutritionStat
                  label="Protein"
                  value={selectedProduct.nutrition.protein}
                />
                <NutritionStat
                  label="Carbs"
                  value={selectedProduct.nutrition.carbs}
                />
                <NutritionStat
                  label="Fat"
                  value={selectedProduct.nutrition.fat}
                />
              </View>
            </View>
          )}

          {relatedProducts.length > 0 && (
            <View style={styles.relatedSection}>
              <Text style={styles.sectionTitle}>More in {category?.shortName}</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.relatedList}
              >
                {relatedProducts.map(item => (
                  <ProductCard
                    key={item.id}
                    product={item}
                    width={168}
                    cartQuantity={cartItemsById[item.id]?.quantity ?? 0}
                    onPress={next =>
                      navigation.push('ProductDetails', { productId: next.id })
                    }
                    onAddToCart={product => dispatch(addToCart({ product }))}
                    onIncrement={id => dispatch(incrementQuantity(id))}
                    onDecrement={id => dispatch(decrementQuantity(id))}
                  />
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        {cartQty > 0 ? (
          <View style={styles.inCartRow}>
            <QuantityStepper
              quantity={cartQty}
              max={selectedProduct.stockCount}
              onIncrement={() => dispatch(incrementQuantity(selectedProduct.id))}
              onDecrement={() => dispatch(decrementQuantity(selectedProduct.id))}
              testIDPrefix="detail-cart"
            />
            <Button
              testID="detail-go-to-cart"
              title={`View Cart (${cartQty})`}
              onPress={() =>
                navigation.navigate('MainTabs', { screen: 'Cart' })
              }
              style={styles.ctaButton}
            />
          </View>
        ) : (
          <View style={styles.inCartRow}>
            <QuantityStepper
              quantity={pendingQty}
              max={Math.max(1, selectedProduct.stockCount)}
              onIncrement={() =>
                setPendingQty(q => Math.min(selectedProduct.stockCount, q + 1))
              }
              onDecrement={() => setPendingQty(q => Math.max(1, q - 1))}
              testIDPrefix="detail-pending"
            />
            <Button
              testID="detail-add-to-cart"
              title={
                selectedProduct.inStock
                  ? `Add to Cart · ${formatPrice(selectedProduct.price * pendingQty)}`
                  : 'Currently Out of Stock'
              }
              disabled={!selectedProduct.inStock}
              onPress={() =>
                dispatch(
                  addToCart({ product: selectedProduct, quantity: pendingQty }),
                )
              }
              style={styles.ctaButton}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

function NutritionStat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.nutritionCell}>
      <Text style={styles.nutritionValue}>{value}</Text>
      <Text style={styles.nutritionLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  heroWrap: {
    padding: SPACING.lg,
  },
  content: {
    paddingHorizontal: SPACING.lg,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  brand: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  name: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  metaRow: {
    marginTop: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  unit: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  dot: {
    color: COLORS.textMuted,
  },
  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  stock: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  outOfStockText: {
    color: COLORS.danger,
  },
  priceBlock: {
    marginTop: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  sku: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  sectionTitle: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
  },
  nutritionCard: {
    marginTop: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  nutritionHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  nutritionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutritionCell: {
    alignItems: 'center',
    flex: 1,
  },
  nutritionValue: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  nutritionLabel: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.textMuted,
  },
  relatedSection: {
    marginTop: SPACING.sm,
  },
  relatedList: {
    gap: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  bottomBar: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  inCartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  ctaButton: {
    flex: 1,
  },
});
