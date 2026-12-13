import {
  addToCart,
  applyPromoCode,
  decrementQuantity,
  incrementQuantity,
  placeOrder,
  selectCartItemCount,
  selectCartTotals,
} from '../features/cart/store/cartSlice';
import { PRODUCTS } from '../features/catalog/data/products';
import {
  loadHomeCatalog,
  loadMoreProducts,
  loadProductDetails,
  loadProducts,
  setSelectedCategory,
} from '../features/catalog/store/catalogSlice';
import {
  saveProfile,
  setDefaultAddress,
  togglePreference,
} from '../features/profile/store/profileSlice';
import { createAppStore } from '../store';

describe('QuickMart Redux Store', () => {
  test('loads catalog home, paginated products, and product details', async () => {
    const store = createAppStore();

    await store.dispatch(loadHomeCatalog());
    expect(store.getState().catalog.categories).toHaveLength(10);
    expect(store.getState().catalog.featuredProducts.length).toBeGreaterThan(0);

    await store.dispatch(loadProducts());
    expect(store.getState().catalog.products).toHaveLength(20);
    expect(store.getState().catalog.total).toBe(200);
    expect(store.getState().catalog.hasMore).toBe(true);

    await store.dispatch(loadMoreProducts());
    expect(store.getState().catalog.products).toHaveLength(40);
    expect(store.getState().catalog.page).toBe(2);

    store.dispatch(setSelectedCategory('bakery'));
    await store.dispatch(loadProducts());
    expect(store.getState().catalog.total).toBe(20);
    expect(
      store.getState().catalog.products.every(p => p.categoryId === 'bakery'),
    ).toBe(true);

    await store.dispatch(loadProductDetails('prod-002'));
    expect(store.getState().catalog.selectedProduct?.id).toBe('prod-002');
  });

  test('manages cart items, promo discounts, delivery fee, and checkout', async () => {
    const store = createAppStore();
    const salmon = PRODUCTS.find(p => p.id === 'prod-061')!;
    const apples = PRODUCTS.find(p => p.id === 'prod-001')!;

    store.dispatch(addToCart({ product: apples, quantity: 1 }));
    expect(selectCartItemCount(store.getState())).toBe(1);
    expect(selectCartTotals(store.getState()).deliveryFee).toBe(4.99);

    store.dispatch(addToCart({ product: salmon, quantity: 3 }));
    expect(selectCartItemCount(store.getState())).toBe(4);
    expect(selectCartTotals(store.getState()).deliveryFee).toBe(0);

    store.dispatch(incrementQuantity(apples.id));
    expect(selectCartItemCount(store.getState())).toBe(5);

    store.dispatch(decrementQuantity(apples.id));
    expect(selectCartItemCount(store.getState())).toBe(4);

    await store.dispatch(applyPromoCode('FRESH10'));
    const totals = selectCartTotals(store.getState());
    expect(totals.discountAmount).toBeGreaterThan(0);

    const initialOrderCount = store.getState().profile.profile.orders.length;
    await store.dispatch(placeOrder('addr-1'));

    expect(selectCartItemCount(store.getState())).toBe(0);
    expect(store.getState().cart.lastOrder?.orderId).toBeTruthy();
    expect(store.getState().profile.profile.orders.length).toBe(
      initialOrderCount + 1,
    );
  });

  test('updates profile details, default address, and preferences', async () => {
    const store = createAppStore();

    await store.dispatch(
      saveProfile({
        name: 'Alex Rivera',
        email: 'alex@quickmart.app',
        phone: '+1 415 555 0100',
      }),
    );
    expect(store.getState().profile.profile.name).toBe('Alex Rivera');

    store.dispatch(setDefaultAddress('addr-2'));
    const defaultAddr = store
      .getState()
      .profile.profile.addresses.find(a => a.isDefault);
    expect(defaultAddr?.id).toBe('addr-2');

    const prevOrganic = store.getState().profile.profile.preferences.organicFirst;
    store.dispatch(togglePreference('organicFirst'));
    expect(store.getState().profile.profile.preferences.organicFirst).toBe(
      !prevOrganic,
    );
  });
});
