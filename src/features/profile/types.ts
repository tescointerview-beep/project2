export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault: boolean;
}

export interface OrderItemSummary {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: 'Delivered' | 'In Transit' | 'Processing';
  itemCount: number;
  total: number;
  items: OrderItemSummary[];
}

export interface UserPreferences {
  organicFirst: boolean;
  pushNotifications: boolean;
  ecoPackaging: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  memberTier: 'QuickMart+' | 'Standard';
  memberSince: string;
  loyaltyPoints: number;
  addresses: Address[];
  preferences: UserPreferences;
  orders: OrderRecord[];
}

export interface UpdateProfilePayload {
  name: string;
  email: string;
  phone: string;
}
