import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Category } from '../types';
import { COLORS, RADII, SHADOWS, SPACING } from '../../../utils/theme';

interface CategoryCardProps {
  category: Category;
  onPress: (category: Category) => void;
  compact?: boolean;
}

export function CategoryCard({
  category,
  onPress,
  compact = false,
}: CategoryCardProps) {
  return (
    <Pressable
      testID={`category-card-${category.id}`}
      onPress={() => onPress(category)}
      style={({ pressed }) => [
        styles.card,
        compact && styles.compactCard,
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: category.tintColor },
          compact && styles.compactIconCircle,
        ]}
      >
        <Text style={compact ? styles.compactIcon : styles.icon}>
          {category.icon}
        </Text>
      </View>
      <Text numberOfLines={2} style={styles.title}>
        {category.shortName}
      </Text>
      {!compact && (
        <Text style={styles.count}>{category.productCount} items</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 98,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  compactCard: {
    width: 84,
    padding: SPACING.sm,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: RADII.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  compactIconCircle: {
    width: 44,
    height: 44,
  },
  icon: {
    fontSize: 26,
  },
  compactIcon: {
    fontSize: 22,
  },
  title: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  count: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.textMuted,
  },
  pressed: {
    opacity: 0.85,
  },
});
