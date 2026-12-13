import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, EmptyState } from '../../../components';
import type { MainTabScreenProps } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { formatPrice } from '../../../utils/currency';
import { COLORS, RADII, SPACING } from '../../../utils/theme';
import { CartItemRow } from '../components/CartItemRow';
import { CartSummaryCard } from '../components/CartSummaryCard';
import {
  applyPromoCode,
  clearCart,
  clearPromo,
  decrementQuantity,
  dismissLastOrder,
  FREE_DELIVERY_THRESHOLD,
  incrementQuantity,
  placeOrder,
  removeFromCart,
  selectCartItems,
  selectCartTotals,
} from '../store/cartSlice';

export function CartScreen({ navigation }: MainTabScreenProps<'Cart'>) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const totals = useAppSelector(selectCartTotals);
  const {
    promoCode,
    discountPercent,
    promoStatus,
    promoError,
    checkoutStatus,
    checkoutError,
    lastOrder,
  } = useAppSelector(state => state.cart);
  const addresses = useAppSelector(state => state.profile.profile.addresses);
  const [promoInput, setPromoInput] = useState('');

  const defaultAddress =
    addresses.find(addr => addr.isDefault) ?? addresses[0];

  const handleApplyPromo = () => {
    if (!promoInput.trim()) {
      return;
    }
    dispatch(applyPromoCode(promoInput.trim()));
  };

  const handleCheckout = () => {
    dispatch(placeOrder(defaultAddress?.id ?? 'addr-1'));
  };

  if (lastOrder) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.confirmationWrap}>
          <Text style={styles.confirmEmoji}>🎉</Text>
          <Text testID="order-confirmed-title" style={styles.confirmTitle}>
            Order Confirmed!
          </Text>
          <Text style={styles.confirmSubtitle}>
            Order #{lastOrder.orderId} · {lastOrder.estimatedDelivery}
          </Text>
          <Text style={styles.confirmAmount}>
            Total charged: {formatPrice(lastOrder.totalCharged)}
          </Text>

          <View style={styles.confirmActions}>
            <Button
              title="View Order in Profile"
              onPress={() => {
                dispatch(dismissLastOrder());
                navigation.navigate('Profile');
              }}
            />
            <Button
              title="Keep Shopping"
              variant="secondary"
              onPress={() => {
                dispatch(dismissLastOrder());
                navigation.navigate('ProductListing');
              }}
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Your Cart</Text>
        </View>
        <View style={styles.emptyCenter}>
          <EmptyState
            icon="🛒"
            title="Your QuickMart cart is empty"
            subtitle="Add fresh produce, pantry staples, or daily essentials to get started."
            actionLabel="Browse Groceries"
            onAction={() => navigation.navigate('ProductListing')}
          />
        </View>
      </SafeAreaView>
    );
  }

  const progressRatio = Math.min(
    1,
    (FREE_DELIVERY_THRESHOLD - totals.freeDeliveryRemaining) /
      FREE_DELIVERY_THRESHOLD,
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Your Cart ({totals.itemCount})</Text>
        <Pressable onPress={() => dispatch(clearCart())}>
          <Text style={styles.clearLink}>Clear all</Text>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.deliveryBanner}>
          <Text style={styles.deliveryBannerText}>
            {totals.freeDeliveryRemaining === 0
              ? '🚚 You unlocked FREE delivery on this order!'
              : `🚚 Add ${formatPrice(totals.freeDeliveryRemaining)} more for FREE delivery`}
          </Text>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.round(progressRatio * 100)}%` },
              ]}
            />
          </View>
        </View>

        <View style={styles.itemsList}>
          {items.map(entry => (
            <CartItemRow
              key={entry.product.id}
              item={entry}
              onPressProduct={productId =>
                navigation.navigate('ProductDetails', { productId })
              }
              onIncrement={id => dispatch(incrementQuantity(id))}
              onDecrement={id => dispatch(decrementQuantity(id))}
              onRemove={id => dispatch(removeFromCart(id))}
            />
          ))}
        </View>

        <View style={styles.promoBox}>
          <Text style={styles.promoLabel}>Promo Code (try FRESH10 or SAVE15)</Text>
          <View style={styles.promoRow}>
            <TextInput
              testID="promo-input"
              value={promoInput}
              onChangeText={setPromoInput}
              placeholder="Enter promo code"
              placeholderTextColor={COLORS.textMuted}
              autoCapitalize="characters"
              style={styles.promoInput}
            />
            {promoCode ? (
              <Button
                title="Remove"
                variant="outline"
                onPress={() => {
                  dispatch(clearPromo());
                  setPromoInput('');
                }}
              />
            ) : (
              <Button
                testID="apply-promo-btn"
                title="Apply"
                variant="secondary"
                loading={promoStatus === 'loading'}
                onPress={handleApplyPromo}
              />
            )}
          </View>
          {promoError && <Text style={styles.errorText}>{promoError}</Text>}
          {promoCode && (
            <Text style={styles.successText}>
              Code {promoCode} applied ({discountPercent}% off)
            </Text>
          )}
        </View>

        {defaultAddress && (
          <View style={styles.addressCard}>
            <Text style={styles.addressHeading}>Delivering to</Text>
            <Text style={styles.addressBody}>
              {defaultAddress.label} · {defaultAddress.street},{' '}
              {defaultAddress.city}
            </Text>
          </View>
        )}

        <CartSummaryCard
          totals={totals}
          promoCode={promoCode}
          discountPercent={discountPercent}
        />

        {checkoutError && <Text style={styles.errorText}>{checkoutError}</Text>}
      </ScrollView>

      <View style={styles.footerBar}>
        <Button
          testID="checkout-btn"
          title={`Place Order · ${formatPrice(totals.total)}`}
          loading={checkoutStatus === 'loading'}
          onPress={handleCheckout}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  clearLink: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.danger,
  },
  emptyCenter: {
    flex: 1,
    justifyContent: 'center',
  },
  scrollContent: {
    padding: SPACING.lg,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  deliveryBanner: {
    backgroundColor: COLORS.primaryLight,
    padding: SPACING.md,
    borderRadius: RADII.md,
    gap: SPACING.sm,
  },
  deliveryBannerText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  progressTrack: {
    height: 6,
    borderRadius: RADII.full,
    backgroundColor: '#A7F3D0',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  itemsList: {
    gap: SPACING.md,
  },
  promoBox: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  promoLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  promoRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
  },
  promoInput: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    fontSize: 14,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.background,
  },
  addressCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  addressHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
  },
  addressBody: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.danger,
    fontWeight: '600',
  },
  successText: {
    fontSize: 12,
    color: COLORS.primaryDark,
    fontWeight: '700',
  },
  footerBar: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  confirmationWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xxl,
    gap: SPACING.sm,
  },
  confirmEmoji: {
    fontSize: 56,
    marginBottom: SPACING.sm,
  },
  confirmTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  confirmSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  confirmAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primaryDark,
    marginBottom: SPACING.lg,
  },
  confirmActions: {
    width: '100%',
    gap: SPACING.md,
  },
});
