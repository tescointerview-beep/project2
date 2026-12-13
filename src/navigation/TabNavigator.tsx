import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { selectCartItemCount } from '../features/cart/store/cartSlice';
import {
  CartScreen,
  HomeScreen,
  ProductListingScreen,
  ProfileScreen,
} from '../screens';
import { useAppSelector } from '../store/hooks';
import { COLORS } from '../utils/theme';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return (
    <Text style={[styles.icon, focused && styles.iconFocused]}>{emoji}</Text>
  );
}

const renderTabIcon =
  (emoji: string) =>
  ({ focused }: { focused: boolean }) =>
    <TabIcon emoji={emoji} focused={focused} />;

export function TabNavigator() {
  const cartCount = useAppSelector(selectCartItemCount);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primaryDark,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: renderTabIcon('🏠'),
        }}
      />
      <Tab.Screen
        name="ProductListing"
        component={ProductListingScreen}
        options={{
          title: 'Shop',
          tabBarIcon: renderTabIcon('🥬'),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: 'Cart',
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: styles.badge,
          tabBarIcon: renderTabIcon('🛒'),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: renderTabIcon('👤'),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.surface,
    borderTopColor: COLORS.border,
    height: 62,
    paddingBottom: 6,
    paddingTop: 4,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
  icon: {
    fontSize: 18,
    opacity: 0.7,
  },
  iconFocused: {
    opacity: 1,
  },
  badge: {
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },
});
