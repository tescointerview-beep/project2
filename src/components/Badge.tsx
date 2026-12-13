import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADII, SPACING } from '../utils/theme';

type BadgeTone = 'success' | 'warning' | 'danger' | 'neutral';

interface BadgeProps {
  label: string;
  tone?: BadgeTone;
}

const TONE_MAP: Record<BadgeTone, { bg: string; fg: string }> = {
  success: { bg: COLORS.primaryLight, fg: COLORS.primaryDark },
  warning: { bg: COLORS.accentLight, fg: '#92400E' },
  danger: { bg: COLORS.dangerLight, fg: COLORS.danger },
  neutral: { bg: COLORS.surfaceAlt, fg: COLORS.textSecondary },
};

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  const { bg, fg } = TONE_MAP[tone];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADII.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
