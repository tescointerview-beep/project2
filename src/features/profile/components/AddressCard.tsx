import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Badge } from '../../../components';
import { COLORS, RADII, SPACING } from '../../../utils/theme';
import type { Address } from '../types';

interface AddressCardProps {
  address: Address;
  onSelectDefault: (id: string) => void;
}

export function AddressCard({ address, onSelectDefault }: AddressCardProps) {
  return (
    <Pressable
      onPress={() => onSelectDefault(address.id)}
      style={[styles.card, address.isDefault && styles.activeCard]}
    >
      <View style={styles.header}>
        <Text style={styles.label}>📍 {address.label}</Text>
        {address.isDefault ? (
          <Badge label="Default" tone="success" />
        ) : (
          <Text style={styles.setDefault}>Set default</Text>
        )}
      </View>
      <Text style={styles.line}>{address.street}</Text>
      <Text style={styles.line}>
        {address.city}, {address.state} {address.postalCode}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeCard: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  setDefault: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  line: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
});
