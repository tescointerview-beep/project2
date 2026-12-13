import type { UserProfile } from '../types';

export const INITIAL_USER_PROFILE: UserProfile = {
  id: 'usr-1001',
  name: 'Maya Lin',
  email: 'maya.lin@quickmart.app',
  phone: '+1 (415) 555-0184',
  memberTier: 'QuickMart+',
  memberSince: '2024-03-15',
  loyaltyPoints: 1420,
  addresses: [
    {
      id: 'addr-1',
      label: 'Home',
      street: '742 Evergreen Terrace, Apt 4B',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94107',
      isDefault: true,
    },
    {
      id: 'addr-2',
      label: 'Office',
      street: '500 Howard Street, Suite 900',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      isDefault: false,
    },
  ],
  preferences: {
    organicFirst: true,
    pushNotifications: true,
    ecoPackaging: true,
  },
  orders: [
    {
      id: 'QM-84920',
      date: '2026-12-08T14:20:00Z',
      status: 'Delivered',
      itemCount: 4,
      total: 24.76,
      items: [
        { productId: 'prod-001', name: 'Honeycrisp Apples', quantity: 1, unitPrice: 4.99 },
        { productId: 'prod-021', name: 'Pasture-Raised Large Eggs', quantity: 2, unitPrice: 5.99 },
        { productId: 'prod-041', name: 'Country Sourdough Boule', quantity: 1, unitPrice: 5.49 },
      ],
    },
    {
      id: 'QM-84611',
      date: '2026-11-29T10:15:00Z',
      status: 'Delivered',
      itemCount: 3,
      total: 30.47,
      items: [
        { productId: 'prod-061', name: 'Wild Alaskan Salmon Fillet', quantity: 1, unitPrice: 12.99 },
        { productId: 'prod-081', name: 'Cold-Pressed Extra Virgin Olive Oil', quantity: 1, unitPrice: 11.99 },
        { productId: 'prod-101', name: 'Cold-Pressed Valencia Orange Juice', quantity: 1, unitPrice: 5.49 },
      ],
    },
  ],
};
