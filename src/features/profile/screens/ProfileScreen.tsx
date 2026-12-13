import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge, Button } from '../../../components';
import type { MainTabScreenProps } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { formatOrderDate } from '../../../utils/formatting';
import { COLORS, RADII, SPACING } from '../../../utils/theme';
import {
  type ProfileValidationErrors,
  validateProfileForm,
} from '../../../utils/validation';
import { AddressCard } from '../components/AddressCard';
import { OrderHistoryCard } from '../components/OrderHistoryCard';
import {
  loadProfile,
  saveProfile,
  setDefaultAddress,
  togglePreference,
} from '../store/profileSlice';
import type { UserPreferences } from '../types';

export function ProfileScreen(_props: MainTabScreenProps<'Profile'>) {
  const dispatch = useAppDispatch();
  const { profile, status, savingStatus } = useAppSelector(
    state => state.profile,
  );

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [errors, setErrors] = useState<ProfileValidationErrors>({});

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadProfile());
    }
  }, [dispatch, status]);

  useEffect(() => {
    setName(profile.name);
    setEmail(profile.email);
    setPhone(profile.phone);
  }, [profile.name, profile.email, profile.phone]);

  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('');

  const handleSave = async () => {
    const validationErrors = validateProfileForm({ name, email, phone });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    await dispatch(saveProfile({ name, email, phone })).unwrap();
    setIsEditing(false);
  };

  const preferenceItems: {
    key: keyof UserPreferences;
    label: string;
    subtitle: string;
  }[] = [
    {
      key: 'organicFirst',
      label: 'Prioritize Organic Substitutions',
      subtitle: 'Prefer certified organic items when swapping out-of-stock picks',
    },
    {
      key: 'pushNotifications',
      label: 'Delivery & Deal Alerts',
      subtitle: 'Receive live courier updates and weekly fresh drops',
    },
    {
      key: 'ecoPackaging',
      label: 'Plastic-Free Eco Bags',
      subtitle: 'Use recyclable paper bags at checkout',
    },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.screenTitle}>My Profile</Text>

        <View style={styles.profileCard}>
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials || 'QM'}</Text>
            </View>
            <View style={styles.identityCol}>
              <View style={styles.nameRow}>
                <Text testID="profile-name" style={styles.name}>
                  {profile.name}
                </Text>
                <Badge label={profile.memberTier} tone="success" />
              </View>
              <Text style={styles.contact}>{profile.email}</Text>
              <Text style={styles.contact}>{profile.phone}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <StatTile label="Loyalty Points" value={String(profile.loyaltyPoints)} />
            <StatTile label="Orders" value={String(profile.orders.length)} />
            <StatTile
              label="Member Since"
              value={formatOrderDate(profile.memberSince)}
            />
          </View>

          {!isEditing ? (
            <Button
              testID="edit-profile-btn"
              title="Edit Profile Details"
              variant="secondary"
              onPress={() => {
                setErrors({});
                setIsEditing(true);
              }}
            />
          ) : (
            <View style={styles.form}>
              <FormField
                label="Full Name"
                value={name}
                onChangeText={setName}
                error={errors.name}
                testID="profile-input-name"
              />
              <FormField
                label="Email Address"
                value={email}
                onChangeText={setEmail}
                error={errors.email}
                testID="profile-input-email"
              />
              <FormField
                label="Phone Number"
                value={phone}
                onChangeText={setPhone}
                error={errors.phone}
                testID="profile-input-phone"
              />

              <View style={styles.formActions}>
                <Button
                  title="Cancel"
                  variant="outline"
                  onPress={() => {
                    setName(profile.name);
                    setEmail(profile.email);
                    setPhone(profile.phone);
                    setIsEditing(false);
                  }}
                  style={styles.flexBtn}
                />
                <Button
                  testID="save-profile-btn"
                  title="Save"
                  loading={savingStatus === 'loading'}
                  onPress={handleSave}
                  style={styles.flexBtn}
                />
              </View>
            </View>
          )}
        </View>

        <Text style={styles.sectionTitle}>Delivery Addresses</Text>
        <View style={styles.sectionStack}>
          {profile.addresses.map(address => (
            <AddressCard
              key={address.id}
              address={address}
              onSelectDefault={id => dispatch(setDefaultAddress(id))}
            />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.preferencesCard}>
          {preferenceItems.map(pref => (
            <View key={pref.key} style={styles.prefRow}>
              <View style={styles.prefTextCol}>
                <Text style={styles.prefLabel}>{pref.label}</Text>
                <Text style={styles.prefSubtitle}>{pref.subtitle}</Text>
              </View>
              <Switch
                value={profile.preferences[pref.key]}
                onValueChange={() => {
                  dispatch(togglePreference(pref.key));
                }}
                trackColor={{ false: COLORS.border, true: COLORS.primary }}
              />
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recent Orders</Text>
        <View style={styles.sectionStack}>
          {profile.orders.map(order => (
            <OrderHistoryCard key={order.id} order={order} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statTile}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function FormField({
  label,
  value,
  onChangeText,
  error,
  testID,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  testID?: string;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        testID={testID}
        value={value}
        onChangeText={onChangeText}
        style={[styles.input, error && styles.inputError]}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  profileCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.lg,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: RADII.full,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
  },
  identityCol: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  contact: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: RADII.md,
    padding: SPACING.md,
  },
  statTile: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  statLabel: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.textMuted,
  },
  form: {
    gap: SPACING.md,
  },
  field: {
    gap: 4,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  input: {
    height: 42,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    fontSize: 14,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.background,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  errorText: {
    fontSize: 11,
    color: COLORS.danger,
    fontWeight: '600',
  },
  formActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  flexBtn: {
    flex: 1,
  },
  sectionTitle: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  sectionStack: {
    gap: SPACING.sm,
  },
  preferencesCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  prefTextCol: {
    flex: 1,
  },
  prefLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  prefSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});
