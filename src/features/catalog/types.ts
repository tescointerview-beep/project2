import type { PaginationParams, SortOption } from '../../types/common';

export type CategoryId =
  | 'fruits-veg'
  | 'dairy-eggs'
  | 'bakery'
  | 'meat-seafood'
  | 'pantry'
  | 'beverages'
  | 'snacks'
  | 'frozen'
  | 'breakfast'
  | 'household';

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  icon: string;
  accentColor: string;
  tintColor: string;
  description: string;
  productCount: number;
}

export interface NutritionInfo {
  servingSize: string;
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  categoryId: CategoryId;
  price: number;
  originalPrice?: number;
  unit: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  isFeatured: boolean;
  isOrganic: boolean;
  emoji: string;
  tintColor: string;
  tags: string[];
  description: string;
  nutrition?: NutritionInfo;
}

export interface ProductQueryParams extends PaginationParams {
  categoryId?: CategoryId | 'all';
  search?: string;
  sortBy?: SortOption;
  featuredOnly?: boolean;
  organicOnly?: boolean;
}
