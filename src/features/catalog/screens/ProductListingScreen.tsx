import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState, LoadingState, SearchBar } from '../../../components';
import type { MainTabScreenProps } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { COLORS, SPACING } from '../../../utils/theme';
import {
  addToCart,
  decrementQuantity,
  incrementQuantity,
} from '../../cart/store/cartSlice';
import { FilterBar } from '../components/FilterBar';
import { ProductCard } from '../components/ProductCard';
import {
  loadHomeCatalog,
  loadMoreProducts,
  loadProducts,
  resetFilters,
  setOrganicOnly,
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
} from '../store/catalogSlice';
import type { Product } from '../types';

export function ProductListingScreen({
  navigation,
  route,
}: MainTabScreenProps<'ProductListing'>) {
  const dispatch = useAppDispatch();
  const {
    categories,
    products,
    total,
    page,
    totalPages,
    hasMore,
    selectedCategoryId,
    searchQuery,
    sortBy,
    organicOnly,
    listStatus,
    loadingMore,
  } = useAppSelector(state => state.catalog);
  const cartItemsById = useAppSelector(state => state.cart.itemsById);

  const isFirstMount = useRef(true);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(loadHomeCatalog());
    }
  }, [categories.length, dispatch]);

  useEffect(() => {
    if (route.params?.categoryId) {
      dispatch(setSelectedCategory(route.params.categoryId));
    }
    if (route.params?.initialSearch !== undefined) {
      dispatch(setSearchQuery(route.params.initialSearch));
    }
  }, [dispatch, route.params?.categoryId, route.params?.initialSearch]);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      dispatch(loadProducts());
      return;
    }

    const timer = setTimeout(() => {
      dispatch(loadProducts());
    }, 180);

    return () => clearTimeout(timer);
  }, [dispatch, selectedCategoryId, searchQuery, sortBy, organicOnly]);

  const handleOpenProduct = (product: Product) => {
    navigation.navigate('ProductDetails', { productId: product.id });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topSection}>
        <Text style={styles.screenTitle}>Grocery Catalog</Text>
        <SearchBar
          value={searchQuery}
          onChangeText={text => dispatch(setSearchQuery(text))}
          placeholder="Search products, brands, or tags..."
          testID="catalog-search-input"
        />
      </View>

      <View style={styles.filterSection}>
        <FilterBar
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          sortBy={sortBy}
          organicOnly={organicOnly}
          onSelectCategory={id => dispatch(setSelectedCategory(id))}
          onSelectSort={sort => dispatch(setSortBy(sort))}
          onToggleOrganic={() => dispatch(setOrganicOnly(!organicOnly))}
        />
      </View>

      <View style={styles.metaBar}>
        <Text testID="catalog-count-label" style={styles.metaText}>
          Showing {products.length} of {total} products
        </Text>
        <Text style={styles.metaText}>
          Page {page}/{totalPages}
        </Text>
      </View>

      {listStatus === 'loading' && products.length === 0 ? (
        <LoadingState message="Fetching catalog..." />
      ) : (
        <FlatList
          testID="product-flatlist"
          data={products}
          numColumns={2}
          keyExtractor={item => item.id}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          onEndReached={() => {
            if (hasMore && !loadingMore) {
              dispatch(loadMoreProducts());
            }
          }}
          onEndReachedThreshold={0.4}
          refreshControl={
            <RefreshControl
              refreshing={listStatus === 'loading' && products.length > 0}
              onRefresh={() => {
                dispatch(loadProducts());
              }}
              tintColor={COLORS.primary}
            />
          }
          renderItem={({ item }) => (
            <View style={styles.itemCell}>
              <ProductCard
                product={item}
                cartQuantity={cartItemsById[item.id]?.quantity ?? 0}
                onPress={handleOpenProduct}
                onAddToCart={product => dispatch(addToCart({ product }))}
                onIncrement={id => dispatch(incrementQuantity(id))}
                onDecrement={id => dispatch(decrementQuantity(id))}
              />
            </View>
          )}
          ListEmptyComponent={
            <EmptyState
              icon="🧺"
              title="No matching groceries"
              subtitle="Try adjusting your search query, category, or organic filter."
              actionLabel="Reset Filters"
              onAction={() => dispatch(resetFilters())}
            />
          }
          ListFooterComponent={
            loadingMore ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator color={COLORS.primary} />
                <Text style={styles.footerText}>Loading more items...</Text>
              </View>
            ) : !hasMore && products.length > 0 ? (
              <Text style={styles.endText}>
                You have viewed all {total} matching items
              </Text>
            ) : undefined
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topSection: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    gap: SPACING.sm,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  filterSection: {
    marginTop: SPACING.md,
  },
  metaBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  columnWrapper: {
    gap: SPACING.md,
  },
  itemCell: {
    flex: 1,
    maxWidth: '48.5%',
  },
  footerLoader: {
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  endText: {
    textAlign: 'center',
    paddingVertical: SPACING.lg,
    fontSize: 12,
    color: COLORS.textMuted,
  },
});
