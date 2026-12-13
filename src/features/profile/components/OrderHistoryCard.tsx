import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Badge } from '../../../components';
import { formatPrice } from '../../../utils/currency';
import { formatOrderDate } from '../../../utils/formatting';
import { COLORS, RADII, SPACING } from '../../../utils/theme';
import type { OrderRecord } from '../types';

interface OrderHistoryCardProps {
  order: OrderRecord;
}

export function OrderHistoryCard({ order }: OrderHistoryCardProps) {
  const tone =
    order.status === 'Delivered'
      ? 'success'
      : order.status === 'In Transit'
      ? 'warning'
      : 'neutral';

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.orderId}>Order #{order.id}</Text>
          <Text style={styles.date}>{formatOrderDate(order.date)}</Text>
        </View>
        <Badge label={order.status} tone={tone} />
      </View>

      <Text numberOfLines={2} style={styles.itemsText}>
        {order.items
          .map(item => `${item.quantity}x ${item.name}`)
          .join(', ')}
      </Text>

      <View style={styles.bottomRow}>
        <Text style={styles.count}>{order.itemCount} items</Text>
        <Text style={styles.total}>{formatPrice(order.total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderId: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  date: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  itemsText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  count: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  total: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
});
