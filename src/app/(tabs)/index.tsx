import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  MapPin,
  Bell,
  Search as SearchIcon,
  ChevronDown,
  Sparkles,
  Store as StoreIcon,
  ArrowRight,
  TrendingUp,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { HeroCard } from '@/components/home/HeroCard';
import { CategoryScroll } from '@/components/home/CategoryScroll';
import { LocalMarketRadar } from '@/components/home/LocalMarketRadar';
import { NearbyStoreCard } from '@/components/home/NearbyStoreCard';
import { PopularProductCard } from '@/components/home/PopularProductCard';
import { BuyAgainSection } from '@/components/home/BuyAgainSection';
import { OffersCarousel } from '@/components/home/OffersCarousel';
import { Category, Product, Store } from '@/types';

export default function HomeScreen() {
  const router = useRouter();
  const {
    currentLocation,
    stores,
    products,
    unreadNotificationCount,
    setUserRole,
    cartItemCount,
  } = useApp();

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 600);
  };

  const handleSelectStore = (store: Store) => {
    router.push(`/stores/${store.id}`);
  };

  const handleSelectProduct = (product: Product) => {
    router.push(`/products/${product.id}`);
  };

  const handleSelectCategory = (category: Category) => {
    router.push(`/category/${category.id}`);
  };

  // Popular products slice
  const popularProducts = products.filter((p) => p.isPopular).slice(0, 8);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Sticky App Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.greetingText}>Good Morning 👋</Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push('/location')}
            style={styles.locationSelector}>
            <MapPin size={14} color={Palette.terracotta} strokeWidth={2.5} />
            <Text style={styles.locationText} numberOfLines={1}>
              {currentLocation.name}
            </Text>
            <ChevronDown size={14} color={Palette.charcoalMuted} />
          </TouchableOpacity>
        </View>

        <View style={styles.headerRight}>
          {/* Quick Switch to Vendor Mode Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              setUserRole('vendor');
              router.push('/vendor/dashboard');
            }}
            style={styles.vendorModeBtn}>
            <StoreIcon size={12} color={Palette.mustardDark} />
            <Text style={styles.vendorModeText}>Shop Mode</Text>
          </TouchableOpacity>

          {/* Notification Bell */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/notifications')}
            style={styles.bellButton}>
            <Bell size={20} color={Palette.charcoal} />
            {unreadNotificationCount > 0 && (
              <View style={styles.notificationDot}>
                <Text style={styles.notificationDotText}>{unreadNotificationCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 68 : 14 },
        ]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Palette.terracotta}
            colors={[Palette.terracotta]}
          />
        }>
        {/* Large Search Bar */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.push('/(tabs)/search')}
          style={[styles.searchBar, Shadows.soft]}>
          <SearchIcon size={19} color={Palette.charcoalSubtle} />
          <Text style={styles.searchPlaceholder}>
            Search groceries, stores or products...
          </Text>
          <View style={styles.searchMicTag}>
            <Text style={styles.searchMicText}>Kolkata</Text>
          </View>
        </TouchableOpacity>

        {/* Hero Card */}
        <HeroCard
          onExplore={() => router.push('/(tabs)/stores')}
          activeStoresCount={currentLocation.activeStoresCount}
        />

        {/* Quick Categories */}
        <CategoryScroll onSelectCategory={handleSelectCategory} />

        {/* Signature "Your Local Market" Constellation Discovery */}
        <LocalMarketRadar
          stores={stores}
          currentNeighbourhood={currentLocation.name}
          onSelectStore={handleSelectStore}
          onExploreAll={() => router.push('/(tabs)/stores')}
        />

        {/* Nearby Stores ("Stores Around You") */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Stores Around You</Text>
              <Text style={styles.sectionSubtitle}>আপনার আশেপাশের স্থানীয় দোকান</Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push('/(tabs)/stores')}
              style={styles.seeAllBtn}>
              <Text style={styles.seeAllText}>See All ({stores.length})</Text>
              <ArrowRight size={13} color={Palette.terracotta} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.storesHorizontalScroll}>
            {stores.map((store) => (
              <NearbyStoreCard
                key={store.id}
                store={store}
                onPress={() => handleSelectStore(store)}
                horizontal={true}
              />
            ))}
          </ScrollView>
        </View>

        {/* Offers Carousel */}
        <OffersCarousel onSelectOffer={() => router.push('/offers')} />

        {/* Popular Near You Product Grid */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <View style={styles.titleWithIcon}>
              <TrendingUp size={16} color={Palette.terracotta} />
              <View>
                <Text style={styles.sectionTitle}>Popular Near You</Text>
                <Text style={styles.sectionSubtitle}>পাড়ায় সবচেয়ে বেশি বিক্রীত পণ্য</Text>
              </View>
            </View>
            <View style={styles.localPill}>
              <Sparkles size={11} color={Palette.mustardDark} />
              <Text style={styles.localPillText}>Fresh Daily</Text>
            </View>
          </View>

          <View style={styles.productGrid}>
            {popularProducts.map((product) => (
              <View key={product.id} style={styles.gridCardWrapper}>
                <PopularProductCard
                  product={product}
                  onPress={() => handleSelectProduct(product)}
                  width="100%"
                />
              </View>
            ))}
          </View>
        </View>

        {/* Personalized "Buy Again" */}
        <BuyAgainSection onSelectProduct={handleSelectProduct} />

        {/* Bottom Local Trust Banner */}
        <View style={styles.trustBanner}>
          <Text style={styles.trustTitle}>Pure Local Kolkata Commerce</Text>
          <Text style={styles.trustSub}>
            Zero dark stores. Real shopkeepers. Verified freshness since 1994.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Palette.ivoryBg,
    borderBottomWidth: 1,
    borderColor: 'rgba(239, 236, 230, 0.6)',
  },
  headerLeft: {
    flex: 1,
  },
  greetingText: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  locationSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  locationText: {
    fontFamily: Typography.fontFamily,
    fontSize: 14.5,
    fontWeight: '800',
    color: Palette.charcoal,
    maxWidth: 180,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  vendorModeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.mustardLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(217, 119, 6, 0.25)',
  },
  vendorModeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.mustardDark,
  },
  bellButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: Palette.terracotta,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Palette.ivoryBg,
  },
  notificationDotText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 9,
    fontWeight: '900',
  },
  scrollContent: {
    paddingBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.cardBg,
    marginHorizontal: 14,
    marginTop: 6,
    marginBottom: 2,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 8,
  },
  searchPlaceholder: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: Palette.charcoalSubtle,
    flex: 1,
  },
  searchMicTag: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 5,
  },
  searchMicText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  sectionContainer: {
    marginVertical: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    marginBottom: 6,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  sectionSubtitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '800',
    color: Palette.terracotta,
  },
  localPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.mustardLight,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 9999,
    gap: 3,
  },
  localPillText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '800',
    color: Palette.mustardDark,
  },
  storesHorizontalScroll: {
    paddingHorizontal: 14,
    gap: 10,
    paddingBottom: 2,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  gridCardWrapper: {
    width: '48.5%',
    marginBottom: 8,
  },
  trustBanner: {
    marginHorizontal: 14,
    marginTop: 8,
    padding: 12,
    backgroundColor: '#F3ECE0',
    borderRadius: Radius.card,
    borderWidth: 1,
    borderColor: '#E6DCCB',
    alignItems: 'center',
  },
  trustTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 13.5,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 2,
  },
  trustSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    textAlign: 'center',
    lineHeight: 15,
  },
});
