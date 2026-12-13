import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AsyncStatus } from '../../../types/common';
import { placeOrder } from '../../cart/store/cartSlice';
import { INITIAL_USER_PROFILE } from '../data/mockUser';
import { fetchUserProfile, updateUserProfile } from '../services/profileApi';
import type {
  Address,
  UpdateProfilePayload,
  UserPreferences,
  UserProfile,
} from '../types';

export interface ProfileState {
  profile: UserProfile;
  status: AsyncStatus;
  savingStatus: AsyncStatus;
  error: string | null;
}

const initialState: ProfileState = {
  profile: INITIAL_USER_PROFILE,
  status: 'idle',
  savingStatus: 'idle',
  error: null,
};

export const loadProfile = createAsyncThunk('profile/load', async () => {
  return fetchUserProfile();
});

export const saveProfile = createAsyncThunk(
  'profile/save',
  async (payload: UpdateProfilePayload) => {
    return updateUserProfile(payload);
  },
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setDefaultAddress(state, action: PayloadAction<string>) {
      state.profile.addresses = state.profile.addresses.map(address => ({
        ...address,
        isDefault: address.id === action.payload,
      }));
    },
    addAddress(state, action: PayloadAction<Omit<Address, 'id'>>) {
      const id = `addr-${Date.now()}`;
      if (action.payload.isDefault) {
        state.profile.addresses = state.profile.addresses.map(addr => ({
          ...addr,
          isDefault: false,
        }));
      }
      state.profile.addresses.push({ ...action.payload, id });
    },
    togglePreference(state, action: PayloadAction<keyof UserPreferences>) {
      const key = action.payload;
      state.profile.preferences[key] = !state.profile.preferences[key];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadProfile.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profile = action.payload;
      })
      .addCase(loadProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load profile';
      })
      .addCase(saveProfile.pending, state => {
        state.savingStatus = 'loading';
        state.error = null;
      })
      .addCase(saveProfile.fulfilled, (state, action) => {
        state.savingStatus = 'succeeded';
        state.profile = {
          ...state.profile,
          name: action.payload.name,
          email: action.payload.email,
          phone: action.payload.phone,
        };
      })
      .addCase(saveProfile.rejected, (state, action) => {
        state.savingStatus = 'failed';
        state.error = action.error.message ?? 'Failed to save profile';
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        const { checkout, items } = action.payload;
        const itemCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
        state.profile.orders.unshift({
          id: checkout.orderId,
          date: checkout.createdAt,
          status: 'Processing',
          itemCount,
          total: checkout.totalCharged,
          items: items.map(entry => ({
            productId: entry.product.id,
            name: entry.product.name,
            quantity: entry.quantity,
            unitPrice: entry.product.price,
          })),
        });
        state.profile.loyaltyPoints += Math.round(checkout.totalCharged * 5);
      });
  },
});

export const { setDefaultAddress, addAddress, togglePreference } =
  profileSlice.actions;

export const profileReducer = profileSlice.reducer;
