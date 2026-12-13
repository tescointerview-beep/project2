import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AsyncStatus, SortOption } from '../../../types/common';
import { DEFAULT_PAGE_SIZE } from '../../../utils/pagination';
import {
  fetchCategories,
  fetchFeaturedProducts,
  fetchProductById,
  fetchProducts,
} from '../services/catalogApi';
import type { Category, CategoryId, Product } from '../types';

export interface CatalogState {
  categories: Category[];
  featuredProducts: Product[];
  products: Product[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
  selectedCategoryId: CategoryId | 'all';
  searchQuery: string;
  sortBy: SortOption;
  organicOnly: boolean;
  homeStatus: AsyncStatus;
  listStatus: AsyncStatus;
  loadingMore: boolean;
  detailStatus: AsyncStatus;
  selectedProduct: Product | null;
  relatedProducts: Product[];
  error: string | null;
}

const initialState: CatalogState = {
  categories: [],
  featuredProducts: [],
  products: [],
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
  total: 0,
  totalPages: 1,
  hasMore: false,
  selectedCategoryId: 'all',
  searchQuery: '',
  sortBy: 'featured',
  organicOnly: false,
  homeStatus: 'idle',
  listStatus: 'idle',
  loadingMore: false,
  detailStatus: 'idle',
  selectedProduct: null,
  relatedProducts: [],
  error: null,
};

export const loadHomeCatalog = createAsyncThunk(
  'catalog/loadHome',
  async () => {
    const [categories, featuredProducts] = await Promise.all([
      fetchCategories(),
      fetchFeaturedProducts(),
    ]);
    return { categories, featuredProducts };
  },
);

export const loadProducts = createAsyncThunk(
  'catalog/loadProducts',
  async (_, { getState }) => {
    const state = (getState() as { catalog: CatalogState }).catalog;
    return fetchProducts({
      page: 1,
      pageSize: state.pageSize,
      categoryId: state.selectedCategoryId,
      search: state.searchQuery,
      sortBy: state.sortBy,
      organicOnly: state.organicOnly || undefined,
    });
  },
);

export const loadMoreProducts = createAsyncThunk(
  'catalog/loadMoreProducts',
  async (_, { getState }) => {
    const state = (getState() as { catalog: CatalogState }).catalog;
    const nextPage = state.page + 1;
    return fetchProducts({
      page: nextPage,
      pageSize: state.pageSize,
      categoryId: state.selectedCategoryId,
      search: state.searchQuery,
      sortBy: state.sortBy,
      organicOnly: state.organicOnly || undefined,
    });
  },
  {
    condition: (_, { getState }) => {
      const state = (getState() as { catalog: CatalogState }).catalog;
      return (
        state.hasMore &&
        !state.loadingMore &&
        state.listStatus !== 'loading'
      );
    },
  },
);

export const loadProductDetails = createAsyncThunk(
  'catalog/loadProductDetails',
  async (productId: string) => {
    return fetchProductById(productId);
  },
);

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    setSelectedCategory(state, action: PayloadAction<CategoryId | 'all'>) {
      state.selectedCategoryId = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setSortBy(state, action: PayloadAction<SortOption>) {
      state.sortBy = action.payload;
    },
    setOrganicOnly(state, action: PayloadAction<boolean>) {
      state.organicOnly = action.payload;
    },
    resetFilters(state) {
      state.selectedCategoryId = 'all';
      state.searchQuery = '';
      state.sortBy = 'featured';
      state.organicOnly = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadHomeCatalog.pending, state => {
        state.homeStatus = 'loading';
        state.error = null;
      })
      .addCase(loadHomeCatalog.fulfilled, (state, action) => {
        state.homeStatus = 'succeeded';
        state.categories = action.payload.categories;
        state.featuredProducts = action.payload.featuredProducts;
      })
      .addCase(loadHomeCatalog.rejected, (state, action) => {
        state.homeStatus = 'failed';
        state.error = action.error.message ?? 'Failed to load catalog';
      })
      .addCase(loadProducts.pending, state => {
        state.listStatus = 'loading';
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.products = action.payload.items;
        state.page = action.payload.page;
        state.total = action.payload.total;
        state.totalPages = action.payload.totalPages;
        state.hasMore = action.payload.hasMore;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.error = action.error.message ?? 'Failed to load products';
      })
      .addCase(loadMoreProducts.pending, state => {
        state.loadingMore = true;
      })
      .addCase(loadMoreProducts.fulfilled, (state, action) => {
        state.loadingMore = false;
        const existingIds = new Set(state.products.map(item => item.id));
        const uniqueNext = action.payload.items.filter(
          item => !existingIds.has(item.id),
        );
        state.products.push(...uniqueNext);
        state.page = action.payload.page;
        state.total = action.payload.total;
        state.totalPages = action.payload.totalPages;
        state.hasMore = action.payload.hasMore;
      })
      .addCase(loadMoreProducts.rejected, (state, action) => {
        state.loadingMore = false;
        state.error = action.error.message ?? 'Failed to load more products';
      })
      .addCase(loadProductDetails.pending, state => {
        state.detailStatus = 'loading';
        state.error = null;
      })
      .addCase(loadProductDetails.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedProduct = action.payload.product;
        state.relatedProducts = action.payload.related;
      })
      .addCase(loadProductDetails.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.error = action.error.message ?? 'Failed to load product details';
      });
  },
});

export const {
  setSelectedCategory,
  setSearchQuery,
  setSortBy,
  setOrganicOnly,
  resetFilters,
} = catalogSlice.actions;

export const catalogReducer = catalogSlice.reducer;
