import { CATEGORIES } from '../features/catalog/data/categories';
import { PRODUCTS } from '../features/catalog/data/products';
import {
  fetchCategories,
  fetchProductById,
  fetchProducts,
} from '../features/catalog/services/catalogApi';
import { submitCheckout, validatePromoCode } from '../features/cart/services/cartApi';
import { fetchUserProfile, updateUserProfile } from '../features/profile/services/profileApi';

describe('QuickMart Mock Data & Axios API Layer', () => {
  test('contains exactly 10 categories and 200 unique products', () => {
    expect(CATEGORIES).toHaveLength(10);
    expect(PRODUCTS).toHaveLength(200);

    const uniqueIds = new Set(PRODUCTS.map(item => item.id));
    expect(uniqueIds.size).toBe(200);

    for (const category of CATEGORIES) {
      const count = PRODUCTS.filter(p => p.categoryId === category.id).length;
      expect(count).toBe(20);
    }
  });

  test('paginates products across pages via Axios mock adapter', async () => {
    const page1 = await fetchProducts({ page: 1, pageSize: 20 });
    const page2 = await fetchProducts({ page: 2, pageSize: 20 });
    const page10 = await fetchProducts({ page: 10, pageSize: 20 });

    expect(page1.items).toHaveLength(20);
    expect(page1.total).toBe(200);
    expect(page1.totalPages).toBe(10);
    expect(page1.hasMore).toBe(true);

    expect(page2.items).toHaveLength(20);
    expect(page2.page).toBe(2);
    expect(page2.items[0].id).not.toBe(page1.items[0].id);

    expect(page10.items).toHaveLength(20);
    expect(page10.hasMore).toBe(false);
  });

  test('filters by category, search query, and sorts by price', async () => {
    const categories = await fetchCategories();
    expect(categories).toHaveLength(10);

    const dairy = await fetchProducts({
      categoryId: 'dairy-eggs',
      sortBy: 'price-asc',
      pageSize: 50,
    });
    expect(dairy.total).toBe(20);
    expect(dairy.items.every(p => p.categoryId === 'dairy-eggs')).toBe(true);
    expect(dairy.items[0].price).toBeLessThanOrEqual(dairy.items[19].price);

    const avocadoSearch = await fetchProducts({ search: 'avocado' });
    expect(avocadoSearch.total).toBeGreaterThanOrEqual(1);
    expect(
      avocadoSearch.items.some(p => p.name.toLowerCase().includes('avocado')),
    ).toBe(true);
  });

  test('fetches product detail and rejects unknown product id', async () => {
    const detail = await fetchProductById('prod-001');
    expect(detail.product.id).toBe('prod-001');
    expect(detail.related.length).toBeGreaterThan(0);

    await expect(fetchProductById('prod-999')).rejects.toThrow(/not found/i);
  });

  test('validates promo codes, checkout, and profile updates', async () => {
    const promo = await validatePromoCode('fresh10');
    expect(promo).toEqual({ code: 'FRESH10', discountPercent: 10 });

    await expect(validatePromoCode('INVALID')).rejects.toThrow(/Invalid promo/i);

    const order = await submitCheckout({
      addressId: 'addr-1',
      promoCode: 'FRESH10',
      items: [{ productId: 'prod-001', quantity: 2 }],
    });
    expect(order.orderId).toMatch(/^QM-\d{5}$/);
    expect(order.totalCharged).toBeGreaterThan(0);

    const updated = await updateUserProfile({
      name: 'Maya Chen',
      email: 'maya.chen@quickmart.app',
      phone: '+1 415 555 0199',
    });
    expect(updated.name).toBe('Maya Chen');

    const fetched = await fetchUserProfile();
    expect(fetched.email).toBe('maya.chen@quickmart.app');
  });
});
