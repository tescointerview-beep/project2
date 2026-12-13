import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProductDetailsScreen } from '../screens';
import { COLORS } from '../utils/theme';
import { TabNavigator } from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: COLORS.primaryDark,
        headerTitleStyle: { fontWeight: '700', color: COLORS.textPrimary },
        headerStyle: { backgroundColor: COLORS.surface },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{
          title: 'Product Details',
          headerBackTitle: 'Back',
        }}
      />
    </Stack.Navigator>
  );
}
