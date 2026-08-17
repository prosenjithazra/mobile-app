import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Heart, ShoppingBag, ArrowRight } from 'lucide-react-native';
import { Palette, Typography } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { PopularProductCard } from '@/components/home/PopularProductCard';
import { FloatingCartBar } from '@/components/cart/FloatingCartBar';
import { CustomerBottomBar } from '@/components/navigation/CustomerBottomBar';
import { Product } from '@/types';

export default function WishlistScreen() {
  const router = useRouter();
  const { wishlist, products, cartItemCount } = useApp();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleSelectProduct = (product: Product) => {
    router.push(`/products/${product.id}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.back()}
          style={styles.backBtn}>
          <ArrowLeft size={20} color={Palette.charcoal} />
        </TouchableOpacity>

        <View style={styles.headerTitleCol}>
          <Text style={styles.headerTitle}>Saved For Later</Text>
          <Text style={styles.headerSubtitle}>
            {savedProducts.length} {savedProducts.length === 1 ? 'item' : 'items'} saved
          </Text>
        </View>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 68 : 16 },
        ]}>
        {savedProducts.length > 0 ? (
          <View style={styles.gridContainer}>
            {savedProducts.map((product) => (
              <View key={product.id} style={styles.gridItemWrapper}>
                <PopularProductCard
                  product={product}
                  onPress={() => handleSelectProduct(product)}
                  width="100%"
                />
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconBox}>
              <Heart size={48} color={Palette.terracotta} strokeWidth={1.5} />
            </View>
            <Text style={styles.emptyTitle}>Your Wishlist is Empty</Text>
            <Text style={styles.emptySub}>
              Tap the heart icon on any grocery item to save it for quick reordering later.
            </Text>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.push('/(tabs)')}
              style={styles.exploreBtn}>
              <Text style={styles.exploreBtnText}>Discover Items</Text>
              <ArrowRight size={15} color={Palette.white} />
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Floating Cart Bar */}
      <FloatingCartBar
        onPress={() => router.push('/cart')}
        bottom={Platform.select({ ios: 90, default: 72 })}
      />

      {/* Persistent Customer Bottom Bar */}
      <CustomerBottomBar />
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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleCol: {
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  headerSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  scrollContent: {
    padding: 14,
    paddingBottom: 16,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItemWrapper: {
    width: '48.5%',
    marginBottom: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 12,
    paddingHorizontal: 20,
  },
  emptyIconBox: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Palette.terracottaLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  emptyTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  emptySub: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: Palette.charcoalMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
  exploreBtn: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 6,
    marginTop: 10,
  },
  exploreBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 14,
    fontWeight: '800',
  },
});
