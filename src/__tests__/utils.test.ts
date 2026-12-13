import {
  calculateDiscountPercent,
  formatPrice,
  roundCurrency,
} from '../utils/currency';
import { formatOrderDate, formatRating, truncateText } from '../utils/formatting';
import { paginateItems } from '../utils/pagination';
import { validateEmail, validatePhone, validateProfileForm } from '../utils/validation';

describe('QuickMart Utilities', () => {
  test('formats prices, rounds currency, and computes discounts', () => {
    expect(formatPrice(4.9)).toBe('$4.90');
    expect(formatPrice(-5)).toBe('$0.00');
    expect(roundCurrency(1.005)).toBe(1.01);
    expect(calculateDiscountPercent(8, 10)).toBe(20);
    expect(calculateDiscountPercent(10, 8)).toBeNull();
    expect(calculateDiscountPercent(10)).toBeNull();
  });

  test('paginates arrays safely within bounds', () => {
    const items = Array.from({ length: 45 }, (_, i) => i + 1);
    const p1 = paginateItems(items, 1, 20);
    expect(p1.items).toHaveLength(20);
    expect(p1.totalPages).toBe(3);
    expect(p1.hasMore).toBe(true);

    const p3 = paginateItems(items, 3, 20);
    expect(p3.items).toEqual([41, 42, 43, 44, 45]);
    expect(p3.hasMore).toBe(false);

    const clamped = paginateItems(items, 99, 20);
    expect(clamped.page).toBe(3);
  });

  test('validates profile fields and formats strings', () => {
    expect(validateEmail('user@quickmart.app')).toBe(true);
    expect(validateEmail('invalid-email')).toBe(false);
    expect(validatePhone('+1 (415) 555-0184')).toBe(true);
    expect(validatePhone('123')).toBe(false);

    const errors = validateProfileForm({
      name: 'A',
      email: 'bad',
      phone: '12',
    });
    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.phone).toBeTruthy();

    expect(formatRating(4.86, 120)).toBe('4.9 (120)');
    expect(truncateText('QuickMart Fresh Groceries', 12)).toBe('QuickMart F…');
    expect(formatOrderDate('2026-12-08T14:20:00Z')).toContain('2026');
  });
});
