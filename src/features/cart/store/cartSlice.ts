import {
  createAsyncThunk,
  createSelector,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import type { AsyncStatus } from '../../../types/common';
import { roundCurrency } from '../../../utils/currency';
import type { Product } from '../../catalog/types';
import { submitCheckout, validatePromoCode } from '../services/cartApi';
import type { CartItem, CartTotals, CheckoutResponse } from '../types';

export const FREE_DELIVERY_THRESHOLD = 35;
export const STANDARD_DELIVERY_FEE = 4.99;
export const TAX_RATE = 0.08;

export interface CartState {
  itemsById: Record<string, CartItem>;
  promoCode: string | null;
  discountPercent: number;
  promoStatus: AsyncStatus;
  promoError: string | null;
  checkoutStatus: AsyncStatus;
  checkoutError: string | null;
  lastOrder: CheckoutResponse | null;
}

const initialState: CartState = {
  itemsById: {},
  promoCode: null,
  discountPercent: 0,
  promoStatus: 'idle',
  promoError: null,
  checkoutStatus: 'idle',
  checkoutError: null,
  lastOrder: null,
};

export const applyPromoCode = createAsyncThunk(
  'cart/applyPromoCode',
  async (code: string) => {
    return validatePromoCode(code);
  },
);

export const placeOrder = createAsyncThunk(
  'cart/placeOrder',
  async (addressId: string, { getState }) => {
    const state = (getState() as { cart: CartState }).cart;
    const cartItems = Object.values(state.itemsById);
    const checkout = await submitCheckout({
      addressId,
      promoCode: state.promoCode ?? undefined,
      items: cartItems.map(entry => ({
        productId: entry.product.id,
        quantity: entry.quantity,
      })),
    });
    return { checkout, items: cartItems };
  },
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{ product: Product; quantity?: number }>,
    ) {
      const { product, quantity = 1 } = action.payload;
      if (!product.inStock || quantity <= 0) {
        return;
      }
      const existing = state.itemsById[product.id];
      const nextQty = Math.min(
        product.stockCount,
        (existing?.quantity ?? 0) + quantity,
      );
      state.itemsById[product.id] = {
        product,
        quantity: nextQty,
      };
      state.checkoutStatus = 'idle';
    },
    incrementQuantity(state, action: PayloadAction<string>) {
      const existing = state.itemsById[action.payload];
      if (!existing) {
        return;
      }
      if (existing.quantity < existing.product.stockCount) {
        existing.quantity += 1;
      }
    },
    decrementQuantity(state, action: PayloadAction<string>) {
      const existing = state.itemsById[action.payload];
      if (!existing) {
        return;
      }
      if (existing.quantity <= 1) {
        delete state.itemsById[action.payload];
      } else {
        existing.quantity -= 1;
      }
    },
    setItemQuantity(
      state,
      action: PayloadAction<{ productId: string; quantity: number }>,
    ) {
      const { productId, quantity } = action.payload;
      const existing = state.itemsById[productId];
      if (!existing) {
        return;
      }
      if (quantity <= 0) {
        delete state.itemsById[productId];
      } else {
        existing.quantity = Math.min(existing.product.stockCount, quantity);
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      delete state.itemsById[action.payload];
    },
    clearCart(state) {
      state.itemsById = {};
      state.promoCode = null;
      state.discountPercent = 0;
      state.promoError = null;
    },
    clearPromo(state) {
      state.promoCode = null;
      state.discountPercent = 0;
      state.promoStatus = 'idle';
      state.promoError = null;
    },
    dismissLastOrder(state) {
      state.lastOrder = null;
      state.checkoutStatus = 'idle';
    },
  },
  extraReducers: builder => {
    builder
      .addCase(applyPromoCode.pending, state => {
        state.promoStatus = 'loading';
        state.promoError = null;
      })
      .addCase(applyPromoCode.fulfilled, (state, action) => {
        state.promoStatus = 'succeeded';
        state.promoCode = action.payload.code;
        state.discountPercent = action.payload.discountPercent;
        state.promoError = null;
      })
      .addCase(applyPromoCode.rejected, (state, action) => {
        state.promoStatus = 'failed';
        state.promoCode = null;
        state.discountPercent = 0;
        state.promoError = action.error.message ?? 'Invalid promo code';
      })
      .addCase(placeOrder.pending, state => {
        state.checkoutStatus = 'loading';
        state.checkoutError = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.checkoutStatus = 'succeeded';
        state.lastOrder = action.payload.checkout;
        state.itemsById = {};
        state.promoCode = null;
        state.discountPercent = 0;
        state.promoError = null;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.checkoutStatus = 'failed';
        state.checkoutError = action.error.message ?? 'Checkout failed';
      });
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  setItemQuantity,
  removeFromCart,
  clearCart,
  clearPromo,
  dismissLastOrder,
} = cartSlice.actions;

export const cartReducer = cartSlice.reducer;

const selectCartState = (state: { cart: CartState }) => state.cart;

export const selectCartItems = createSelector([selectCartState], cart =>
  Object.values(cart.itemsById),
);

export const selectCartItemCount = createSelector([selectCartItems], items =>
  items.reduce((sum, entry) => sum + entry.quantity, 0),
);

export const selectCartItemQuantity = (
  state: { cart: CartState },
  productId: string,
): number => state.cart.itemsById[productId]?.quantity ?? 0;

export const selectCartTotals = createSelector(
  [selectCartItems, selectCartState],
  (items, cart): CartTotals => {
    const itemCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = roundCurrency(
      items.reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0,
      ),
    );
    const discountAmount = roundCurrency(
      subtotal * (cart.discountPercent / 100),
    );
    const discountedSubtotal = Math.max(0, roundCurrency(subtotal - discountAmount));
    const deliveryFee =
      itemCount === 0 || discountedSubtotal >= FREE_DELIVERY_THRESHOLD
        ? 0
        : STANDARD_DELIVERY_FEE;
    const taxAmount = roundCurrency(discountedSubtotal * TAX_RATE);
    const total = roundCurrency(discountedSubtotal + deliveryFee + taxAmount);
    const freeDeliveryRemaining = Math.max(
      0,
      roundCurrency(FREE_DELIVERY_THRESHOLD - discountedSubtotal),
    );

    return {
      itemCount,
      subtotal,
      discountAmount,
      deliveryFee,
      taxAmount,
      total,
      freeDeliveryRemaining,
    };
  },
);
