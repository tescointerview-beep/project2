import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LoadingState, SearchBar } from '../../../components';
import type { MainTabScreenProps } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { COLORS, RADII, SHADOWS, SPACING } from '../../../utils/theme';
import {
  addToCart,
  decrementQuantity,
  incrementQuantity,
} from '../../cart/store/cartSlice';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import {
  loadHomeCatalog,
  setSearchQuery,
  setSelectedCategory,
} from '../store/catalogSlice';
import type { Category, Product } from '../types';

export function HomeScreen({ navigation }: MainTabScreenProps<'Home'>) {
  const dispatch = useAppDispatch();
  const { categories, featuredProducts, homeStatus } = useAppSelector(
    state => state.catalog,
  );
  const cartItemsById = useAppSelector(state => state.cart.itemsById);
  const profile = useAppSelector(state => state.profile.profile);
  const [quickSearch, setQuickSearch] = useState('');

  useEffect(() => {
    if (homeStatus === 'idle') {
      dispatch(loadHomeCatalog());
    }
  }, [dispatch, homeStatus]);

  const defaultAddress =
    profile.addresses.find(addr => addr.isDefault) ?? profile.addresses[0];

  const handleSearchSubmit = () => {
    const trimmed = quickSearch.trim();
    dispatch(setSelectedCategory('all'));
    dispatch(setSearchQuery(trimmed));
    navigation.navigate('ProductListing', {
      categoryId: 'all',
      initialSearch: trimmed,
    });
  };

  const handleSelectCategory = (category: Category) => {
    dispatch(setSelectedCategory(category.id));
    dispatch(setSearchQuery(''));
    navigation.navigate('ProductListing', { categoryId: category.id });
  };

  const handleOpenProduct = (product: Product) => {
    navigation.navigate('ProductDetails', { productId: product.id });
  };

  if (homeStatus === 'loading' && categories.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <LoadingState message="Loading fresh groceries..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={homeStatus === 'loading'}
            onRefresh={() => {
              dispatch(loadHomeCatalog());
            }}
            tintColor={COLORS.primary}
          />
        }
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.brandTitle}>QuickMart</Text>
            <Text style={styles.addressText}>
              📍 Delivering to {defaultAddress?.label ?? 'Home'} ·{' '}
              {defaultAddress?.street ?? 'San Francisco'}
            </Text>
          </View>
          <View style={styles.pointsBadge}>
            <Text style={styles.pointsText}>★ {profile.loyaltyPoints} pts</Text>
          </View>
        </View>

        <View style={styles.searchWrap}>
          <SearchBar
            value={quickSearch}
            onChangeText={setQuickSearch}
            onSubmit={handleSearchSubmit}
            placeholder="Search 200+ groceries, brands..."
            testID="home-search-input"
          />
        </View>

        <Pressable
          onPress={() => {
            dispatch(setSelectedCategory('all'));
            navigation.navigate('ProductListing', { categoryId: 'all' });
          }}
          style={styles.heroBanner}
        >
          <View style={styles.heroTextCol}>
            <Text style={styles.heroEyebrow}>WEEKLY GROCERY DEALS</Text>
            <Text style={styles.heroTitle}>Freshness delivered in 45 min</Text>
            <Text style={styles.heroSubtitle}>
              Use code FRESH10 for 10% off · Free delivery over $35
            </Text>
            <View style={styles.heroCta}>
              <Text style={styles.heroCtaText}>Browse Catalog →</Text>
            </View>
          </View>
          <Text style={styles.heroEmoji}>🛒</Text>
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Pressable
            onPress={() => {
              dispatch(setSelectedCategory('all'));
              navigation.navigate('ProductListing', { categoryId: 'all' });
            }}
          >
            <Text style={styles.seeAll}>See all 10</Text>
          </Pressable>
        </View>

        <FlatList
          horizontal
          data={categories}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <CategoryCard category={item} onPress={handleSelectCategory} />
          )}
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured & Popular</Text>
          <Pressable
            onPress={() =>
              navigation.navigate('ProductListing', { categoryId: 'all' })
            }
          >
            <Text style={styles.seeAll}>Explore 200 items</Text>
          </Pressable>
        </View>

        <View style={styles.grid}>
          {featuredProducts.map(product => (
            <View key={product.id} style={styles.gridItem}>
              <ProductCard
                product={product}
                cartQuantity={cartItemsById[product.id]?.quantity ?? 0}
                onPress={handleOpenProduct}
                onAddToCart={item => dispatch(addToCart({ product: item }))}
                onIncrement={id => dispatch(incrementQuantity(id))}
                onDecrement={id => dispatch(decrementQuantity(id))}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.primaryDark,
    letterSpacing: -0.4,
  },
  addressText: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  pointsBadge: {
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADII.full,
  },
  pointsText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#92400E',
  },
  searchWrap: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
  },
  heroBanner: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    backgroundColor: COLORS.primaryDark,
    borderRadius: RADII.xl,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...SHADOWS.card,
  },
  heroTextCol: {
    flex: 1,
    paddingRight: SPACING.md,
  },
  heroEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.accentLight,
    letterSpacing: 0.8,
  },
  heroTitle: {
    marginTop: 4,
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 24,
  },
  heroSubtitle: {
    marginTop: 6,
    fontSize: 12,
    color: '#D1FAE5',
    lineHeight: 17,
  },
  heroCta: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.primary,
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADII.md,
  },
  heroCtaText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  heroEmoji: {
    fontSize: 50,
  },
  sectionHeader: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  seeAll: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  categoryList: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  grid: {
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  gridItem: {
    width: '47.5%',
  },
});
