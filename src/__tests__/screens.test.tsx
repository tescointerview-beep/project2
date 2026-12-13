import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import App from '../../App';

describe('QuickMart App End-to-End Navigation & Screens', () => {
  test('navigates across Home, Shop, Product Details, Cart, and Profile', async () => {
    await render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Shop by Category')).toBeTruthy();
    });

    expect(screen.getByTestId('category-card-fruits-veg')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('category-card-fruits-veg'));

    await waitFor(() => {
      expect(screen.getByText('Grocery Catalog')).toBeTruthy();
      expect(screen.getByText('Showing 20 of 20 products')).toBeTruthy();
    });

    await fireEvent.press(screen.getByTestId('product-card-prod-001'));

    await waitFor(() => {
      expect(screen.getByTestId('detail-product-name')).toBeTruthy();
      expect(screen.getByText('Honeycrisp Apples')).toBeTruthy();
    });

    await fireEvent.press(screen.getByTestId('detail-add-to-cart'));

    await waitFor(() => {
      expect(screen.getByTestId('detail-go-to-cart')).toBeTruthy();
    });

    await fireEvent.press(screen.getByTestId('detail-go-to-cart'));

    await waitFor(() => {
      expect(screen.getByTestId('cart-item-prod-001')).toBeTruthy();
      expect(screen.getByTestId('checkout-btn')).toBeTruthy();
    });

    await fireEvent.changeText(screen.getByTestId('promo-input'), 'FRESH10');
    await fireEvent.press(screen.getByTestId('apply-promo-btn'));

    await waitFor(() => {
      expect(screen.getByText(/Code FRESH10 applied/)).toBeTruthy();
    });

    await fireEvent.press(screen.getByTestId('checkout-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('order-confirmed-title')).toBeTruthy();
    });

    await fireEvent.press(screen.getByText('View Order in Profile'));

    await waitFor(() => {
      expect(screen.getByText('My Profile')).toBeTruthy();
      expect(screen.getByTestId('profile-name')).toBeTruthy();
    });
  });
});
