import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Switch,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Search,
  Plus,
  Edit2,
  Package,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function VendorProductsScreen() {
  const router = useRouter();
  const { products, updateProductStock } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.bengaliName.includes(searchQuery) ||
      p.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <Text style={styles.headerTitle}>My Store Catalog</Text>
          <Text style={styles.headerSubtitle}>
            {products.length} products listed
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push('/vendor/add-product')}
          style={styles.addTopBtn}>
          <Plus size={14} color={Palette.white} strokeWidth={2.5} />
          <Text style={styles.addTopBtnText}>Add Product</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Search size={18} color={Palette.charcoalSubtle} />
        <TextInput
          placeholder="Search products in catalog..."
          placeholderTextColor={Palette.charcoalSubtle}
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
      </View>

      {/* Product Catalog List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.productsList}>
          {filteredProducts.map((product) => (
            <TouchableOpacity
              key={product.id}
              activeOpacity={0.88}
              onPress={() => router.push(`/vendor/edit-product/${product.id}` as any)}
              style={[styles.productCard, Shadows.soft]}>
              <Image source={{ uri: product.imageUrl }} style={styles.productImg} />

              <View style={styles.productInfo}>
                <View style={styles.cardHeaderRow}>
                  <View style={styles.categoryPill}>
                    <Text style={styles.categoryText}>{product.categoryName}</Text>
                  </View>
                  <View style={styles.editPill}>
                    <Edit2 size={10} color={Palette.terracotta} />
                    <Text style={styles.editText}>Edit</Text>
                  </View>
                </View>

                <Text style={styles.productName} numberOfLines={1}>
                  {product.name}
                </Text>
                <Text style={styles.productBengali}>{product.bengaliName}</Text>

                <View style={styles.priceWeightRow}>
                  <Text style={styles.productPrice}>₹{product.price}</Text>
                  <Text style={styles.productMrp}>MRP ₹{product.mrp}</Text>
                  <Text style={styles.productWeight}>• {product.weight}</Text>
                </View>

                {/* Stock Controls */}
                <View style={styles.stockControlRow}>
                  <View style={styles.stockStatusBox}>
                    {product.inStock ? (
                      <CheckCircle size={12} color={Palette.sage} />
                    ) : (
                      <AlertTriangle size={12} color={Palette.danger} />
                    )}
                    <Text
                      style={[
                        styles.stockStatusText,
                        { color: product.inStock ? Palette.sage : Palette.danger },
                      ]}>
                      {product.inStock ? `In Stock (${product.stockCount})` : 'Out of Stock'}
                    </Text>
                  </View>

                  <Switch
                    value={product.inStock}
                    onValueChange={(val) => updateProductStock(product.id, val)}
                    trackColor={{ false: '#E5E7EB', true: '#DCFCE7' }}
                    thumbColor={product.inStock ? Palette.sage : '#9CA3AF'}
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
    position: 'relative',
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
  addTopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.terracotta,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radius.button,
    gap: 5,
  },
  addTopBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 12.5,
    fontWeight: '800',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.cardBg,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    color: Palette.charcoal,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 48,
  },
  productsList: {
    gap: 12,
  },
  productCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 12,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 12,
  },
  productImg: {
    width: 76,
    height: 76,
    borderRadius: 12,
    backgroundColor: Palette.sandBg,
  },
  productInfo: {
    flex: 1,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  categoryPill: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  editPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.terracottaLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 3,
  },
  editText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    fontWeight: '800',
    color: Palette.terracottaDark,
  },
  productName: {
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  productBengali: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalSubtle,
    marginTop: 1,
  },
  priceWeightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  productPrice: {
    fontFamily: Typography.fontFamily,
    fontSize: 14.5,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  productMrp: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
    textDecorationLine: 'line-through',
  },
  productWeight: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  stockControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  stockStatusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  stockStatusText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '700',
  },
});
