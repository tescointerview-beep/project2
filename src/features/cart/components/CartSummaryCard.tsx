import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { formatPrice } from '../../../utils/currency';
import { COLORS, RADII, SPACING } from '../../../utils/theme';
import type { CartTotals } from '../types';

interface CartSummaryCardProps {
  totals: CartTotals;
  promoCode: string | null;
  discountPercent: number;
}

export function CartSummaryCard({
  totals,
  promoCode,
  discountPercent,
}: CartSummaryCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Order Summary</Text>

      <SummaryRow label={`Subtotal (${totals.itemCount} items)`} value={formatPrice(totals.subtotal)} />

      {totals.discountAmount > 0 && (
        <SummaryRow
          label={`Promo (${promoCode} -${discountPercent}%)`}
          value={`-${formatPrice(totals.discountAmount)}`}
          highlight
        />
      )}

      <SummaryRow
        label="Delivery Fee"
        value={totals.deliveryFee === 0 ? 'FREE' : formatPrice(totals.deliveryFee)}
        highlight={totals.deliveryFee === 0}
      />

      <SummaryRow label="Estimated Tax (8%)" value={formatPrice(totals.taxAmount)} />

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text testID="cart-grand-total" style={styles.totalValue}>
          {formatPrice(totals.total)}
        </Text>
      </View>
    </View>
  );
}

function SummaryRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, highlight && styles.highlightText]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  heading: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  highlightText: {
    color: COLORS.primaryDark,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.xs,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
});
