# QuickMart

A React Native TypeScript grocery shopping application powered by Redux Toolkit, React Navigation, and an Axios mock API layer with paginated catalog support.

## Features

- **Home Screen**: Delivery address header, quick search jump, promotional banner, 10-category browser, and featured grocery items with instant cart actions.
- **Product Listing Screen**: Full 200-product catalog across 10 categories with debounced search, category chips, organic-only filter, sorting (featured, price low/high, top rated), pull-to-refresh, and infinite scroll pagination.
- **Product Details Screen**: Product hero visual, discount and organic badges, stock status, description, nutrition facts, related category products, and quantity selector.
- **Cart Screen**: Quantity steppers, free-delivery progress bar ($35 threshold), promo code validation (`FRESH10`, `SAVE15`, `QUICK20`), itemized cost breakdown, and mock checkout flow.
- **User Profile Screen**: Inline profile editor with validation, saved delivery addresses, shopping preference toggles, loyalty points, and live order history.

## Tech Stack

- **React Native** `0.89.0` & **React** `19.3.0`
- **TypeScript** `^6.0.3`
- **Redux Toolkit** (`@reduxjs/toolkit`, `react-redux`)
- **React Navigation** (`@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`)
- **Axios** (`axios`) with a custom in-memory `AxiosAdapter` (`src/services/mockAdapter.ts`)
- **Jest** & **React Native Testing Library** (`@testing-library/react-native`)

## Project Structure

```text
src/
├── components/              # Shared reusable UI components (Button, Badge, PriceTag, SearchBar, etc.)
├── features/
│   ├── catalog/
│   │   ├── components/      # CategoryCard, ProductCard, FilterBar
│   │   ├── data/            # 10 grocery categories + 200 realistic products
│   │   ├── screens/         # HomeScreen, ProductListingScreen, ProductDetailsScreen
│   │   ├── services/        # catalogApi.ts (Axios endpoints)
│   │   └── store/           # catalogSlice.ts (paginated thunks & filters)
│   ├── cart/
│   │   ├── components/      # CartItemRow, CartSummaryCard
│   │   ├── screens/         # CartScreen
│   │   ├── services/        # cartApi.ts (promo & checkout)
│   │   └── store/           # cartSlice.ts (cart totals & checkout)
│   └── profile/
│       ├── components/      # AddressCard, OrderHistoryCard
│       ├── data/            # mockUser.ts
│       ├── screens/         # ProfileScreen
│       ├── services/        # profileApi.ts
│       └── store/           # profileSlice.ts
├── navigation/              # RootNavigator, TabNavigator, and route types
├── screens/                 # Screen barrel exports
├── services/                # Axios instance (apiClient), endpoints, and mockAdapter
├── store/                   # Redux store configuration & typed hooks
├── types/                   # Shared TypeScript definitions
└── utils/                   # Currency, pagination, formatting, validation, and theme tokens
```

## Setup & Installation

### Prerequisites

- Node.js `>= 22.11.0`
- Xcode & CocoaPods (for iOS)
- Android Studio & Android SDK (for Android)

### 1. Install JavaScript Dependencies

```bash
npm install
```

### 2. Install iOS CocoaPods (macOS only)

```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

### 3. Start Metro & Run the App

Start Metro bundler:

```bash
npm start
```

Run on iOS or Android in a separate terminal:

```bash
npm run ios
# or
npm run android
```

## Verification Commands

```bash
npm run typecheck   # TypeScript check (tsc --noEmit)
npm run lint        # ESLint check
npm test            # Jest unit & screen integration tests
```
