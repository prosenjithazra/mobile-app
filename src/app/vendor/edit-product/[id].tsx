import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Check,
  Save,
  Trash2,
  Eye,
  Sparkles,
  Tag,
  Package,
  IndianRupee,
  Layers,
  AlertTriangle,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { CATEGORIES } from '@/data/categories';
import { PRODUCTS } from '@/data/products';

export default function EditProductScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { products, updateProduct, deleteProduct, setUserRole } = useApp();

  const product = products.find((p) => p.id === id) || PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [name, setName] = useState(product.name);
  const [bengaliName, setBengaliName] = useState(product.bengaliName);
  const [brand, setBrand] = useState(product.brand);
  const [category, setCategory] = useState(product.categoryId);
  const [weight, setWeight] = useState(product.weight);
  const [price, setPrice] = useState(product.price.toString());
  const [mrp, setMrp] = useState(product.mrp.toString());
  const [stock, setStock] = useState(product.stockCount.toString());
  const [inStock, setInStock] = useState(product.inStock);
  const [isPopular, setIsPopular] = useState(product.isPopular || false);
  const [description, setDescription] = useState(product.description || '');
  const [imageUrl, setImageUrl] = useState(product.imageUrl);

  useEffect(() => {
    if (product) {
      setName(product.name);
      setBengaliName(product.bengaliName);
      setBrand(product.brand);
      setCategory(product.categoryId);
      setWeight(product.weight);
      setPrice(product.price.toString());
      setMrp(product.mrp.toString());
      setStock(product.stockCount.toString());
      setInStock(product.inStock);
      setIsPopular(product.isPopular || false);
      setDescription(product.description || '');
      setImageUrl(product.imageUrl);
    }
  }, [product.id]);

  const sampleImages = [
    { label: 'Rice', url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80' },
    { label: 'Oil', url: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80' },
    { label: 'Dairy', url: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80' },
    { label: 'Eggs', url: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80' },
    { label: 'Veg', url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80' },
    { label: 'Spices', url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80' },
    { label: 'Bakery', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80' },
    { label: 'Sweets', url: 'https://images.unsplash.com/photo-1527153857715-3908f2ae5e81?auto=format&fit=crop&w=600&q=80' },
  ];

  const parsedPrice = parseFloat(price) || 0;
  const parsedMrp = parseFloat(mrp) || parsedPrice;
  const discountPercent = parsedMrp > parsedPrice
    ? Math.round(((parsedMrp - parsedPrice) / parsedMrp) * 100)
    : 0;

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Required Field', 'Please enter a product name.');
      return;
    }

    const currentCatObj = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0];
    const finalStock = parseInt(stock, 10) || 0;

    updateProduct(product.id, {
      name: name.trim(),
      bengaliName: bengaliName.trim() || name.trim(),
      brand: brand.trim() || 'Store Choice',
      weight: weight.trim() || '1 pack',
      price: parsedPrice,
      mrp: parsedMrp,
      discountPercent,
      imageUrl,
      categoryId: currentCatObj.id,
      categoryName: currentCatObj.name,
      inStock,
      stockCount: finalStock,
      isPopular,
      description: description.trim() || `Freshly stocked at Maa Durga Stores for New Town residents.`,
    });

    Alert.alert(
      'Changes Saved! ✨',
      `"${name}" details have been updated and synced with your customer catalog.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Product?',
      `Are you sure you want to remove "${product.name}" from your store catalog? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteProduct(product.id);
            router.back();
          },
        },
      ]
    );
  };

  const handlePreviewAsCustomer = () => {
    setUserRole('customer');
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
          <Text style={styles.headerTitle}>Edit Product</Text>
          <Text style={styles.headerSubtitle}>#{product.id.slice(-8)}</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSave}
          style={styles.saveHeaderBtn}>
          <Save size={14} color={Palette.white} />
          <Text style={styles.saveHeaderText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Product Image & Preset Selector */}
        <View style={styles.imageSelectorBox}>
          <Image source={{ uri: imageUrl }} style={styles.previewImage} resizeMode="cover" />
          <View style={styles.imageOverlay}>
            <Text style={styles.imageSelectLabel}>Photo Preset</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.presetsRow}>
              {sampleImages.map((img, i) => (
                <TouchableOpacity
                  key={i}
                  activeOpacity={0.8}
                  onPress={() => setImageUrl(img.url)}
                  style={[
                    styles.presetThumb,
                    imageUrl === img.url && styles.presetThumbActive,
                  ]}>
                  <Text
                    style={[
                      styles.presetText,
                      imageUrl === img.url && styles.presetTextActive,
                    ]}>
                    {img.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* Section 1: Basic Information */}
        <View style={[styles.formCard, Shadows.soft]}>
          <View style={styles.sectionTitleRow}>
            <Tag size={15} color={Palette.terracotta} />
            <Text style={styles.sectionCardTitle}>General Information</Text>
          </View>

          {/* Product Name (English) */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Product Name (English) *</Text>
            <TextInput
              placeholder="e.g. Special Aromatic Gobindobhog Rice"
              placeholderTextColor={Palette.charcoalSubtle}
              value={name}
              onChangeText={setName}
              style={styles.input}
            />
          </View>

          {/* Bengali Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Product Name (বাংলা)</Text>
            <TextInput
              placeholder="e.g. খাস সুগন্ধি গোবিন্দভোগ চাল"
              placeholderTextColor={Palette.charcoalSubtle}
              value={bengaliName}
              onChangeText={setBengaliName}
              style={styles.input}
            />
          </View>

          {/* Category Picker */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Category</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catChipsRow}>
              {CATEGORIES.map((c) => (
                <TouchableOpacity
                  key={c.id}
                  activeOpacity={0.8}
                  onPress={() => setCategory(c.id)}
                  style={[
                    styles.catChip,
                    category === c.id && styles.catChipActive,
                  ]}>
                  <Text
                    style={[
                      styles.catChipText,
                      category === c.id && styles.catChipTextActive,
                    ]}>
                    {c.name.split(' ')[0]}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Brand & Weight */}
          <View style={styles.twoColRow}>
            <View style={styles.colField}>
              <Text style={styles.fieldLabel}>Brand Name</Text>
              <TextInput
                placeholder="e.g. Fortune"
                placeholderTextColor={Palette.charcoalSubtle}
                value={brand}
                onChangeText={setBrand}
                style={styles.input}
              />
            </View>

            <View style={styles.colField}>
              <Text style={styles.fieldLabel}>Weight / Pack</Text>
              <TextInput
                placeholder="e.g. 1 kg / 500 ml"
                placeholderTextColor={Palette.charcoalSubtle}
                value={weight}
                onChangeText={setWeight}
                style={styles.input}
              />
            </View>
          </View>
        </View>

        {/* Section 2: Pricing & Discount */}
        <View style={[styles.formCard, Shadows.soft]}>
          <View style={styles.sectionTitleRow}>
            <IndianRupee size={15} color={Palette.terracotta} />
            <Text style={styles.sectionCardTitle}>Pricing & Margin</Text>
            {discountPercent > 0 && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountBadgeText}>{discountPercent}% OFF</Text>
              </View>
            )}
          </View>

          <View style={styles.twoColRow}>
            <View style={styles.colField}>
              <Text style={styles.fieldLabel}>Selling Price (₹) *</Text>
              <TextInput
                placeholder="135"
                placeholderTextColor={Palette.charcoalSubtle}
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                style={styles.input}
              />
            </View>

            <View style={styles.colField}>
              <Text style={styles.fieldLabel}>MRP (₹)</Text>
              <TextInput
                placeholder="160"
                placeholderTextColor={Palette.charcoalSubtle}
                value={mrp}
                onChangeText={setMrp}
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
          </View>
        </View>

        {/* Section 3: Stock & Visibility */}
        <View style={[styles.formCard, Shadows.soft]}>
          <View style={styles.sectionTitleRow}>
            <Package size={15} color={Palette.terracotta} />
            <Text style={styles.sectionCardTitle}>Inventory & Visibility</Text>
          </View>

          <View style={styles.twoColRow}>
            <View style={styles.colField}>
              <Text style={styles.fieldLabel}>Current Stock Qty</Text>
              <TextInput
                placeholder="45"
                placeholderTextColor={Palette.charcoalSubtle}
                value={stock}
                onChangeText={setStock}
                keyboardType="numeric"
                style={styles.input}
              />
            </View>

            <View style={styles.switchColField}>
              <Text style={styles.fieldLabel}>In Stock</Text>
              <Switch
                value={inStock}
                onValueChange={setInStock}
                trackColor={{ false: '#E5E7EB', true: '#DCFCE7' }}
                thumbColor={inStock ? Palette.sage : '#9CA3AF'}
              />
            </View>
          </View>

          {/* Popular Highlight Toggle */}
          <View style={styles.toggleRowBox}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleRowTitle}>Feature in "Popular Items"</Text>
              <Text style={styles.toggleRowSub}>
                Show this item in the top carousel on customer homepage
              </Text>
            </View>
            <Switch
              value={isPopular}
              onValueChange={setIsPopular}
              trackColor={{ false: '#E5E7EB', true: Palette.terracottaLight }}
              thumbColor={isPopular ? Palette.terracotta : '#9CA3AF'}
            />
          </View>
        </View>

        {/* Section 4: Product Story / Description */}
        <View style={[styles.formCard, Shadows.soft]}>
          <View style={styles.sectionTitleRow}>
            <Layers size={15} color={Palette.terracotta} />
            <Text style={styles.sectionCardTitle}>Description & Customer Note</Text>
          </View>

          <TextInput
            placeholder="Describe authenticity, source, or recipe suggestions for customers..."
            placeholderTextColor={Palette.charcoalSubtle}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
            style={[styles.input, styles.textArea]}
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.bottomActionsCol}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleSave}
            style={[styles.primarySaveBtn, Shadows.soft]}>
            <Save size={16} color={Palette.white} />
            <Text style={styles.primarySaveBtnText}>Save & Update Live Item</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handlePreviewAsCustomer}
            style={styles.previewBtn}>
            <Eye size={15} color={Palette.charcoal} />
            <Text style={styles.previewBtnText}>Preview in Customer App</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleDelete}
            style={styles.deleteBtn}>
            <Trash2 size={15} color={Palette.danger} />
            <Text style={styles.deleteBtnText}>Remove from Catalog</Text>
          </TouchableOpacity>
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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
    backgroundColor: Palette.white,
    ...Shadows.soft,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleCol: {
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  headerSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
    fontWeight: '600',
  },
  saveHeaderBtn: {
    backgroundColor: Palette.terracotta,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.button,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  saveHeaderText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 12.5,
    fontWeight: '800',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 48,
  },
  imageSelectorBox: {
    height: 180,
    borderRadius: Radius.card,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: Palette.sandBg,
    marginBottom: 14,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(26, 25, 24, 0.8)',
    padding: 10,
  },
  imageSelectLabel: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 6,
    paddingHorizontal: 4,
  },
  presetsRow: {
    gap: 8,
    paddingHorizontal: 4,
  },
  presetThumb: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  presetThumbActive: {
    backgroundColor: Palette.terracotta,
  },
  presetText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 11,
    fontWeight: '800',
  },
  presetTextActive: {
    color: Palette.white,
  },
  formCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 12,
    marginBottom: 14,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderColor: Palette.sandBg,
  },
  sectionCardTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '800',
    color: Palette.charcoal,
    flex: 1,
  },
  discountBadge: {
    backgroundColor: Palette.terracottaLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  discountBadgeText: {
    fontFamily: Typography.fontFamily,
    color: Palette.terracottaDark,
    fontSize: 10.5,
    fontWeight: '800',
  },
  fieldGroup: {
    gap: 4,
  },
  fieldLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  input: {
    backgroundColor: Palette.sandBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: Typography.fontFamily,
    fontSize: 13.5,
    color: Palette.charcoal,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  textArea: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  catChipsRow: {
    gap: 8,
    paddingVertical: 4,
  },
  catChip: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  catChipActive: {
    backgroundColor: Palette.terracotta,
    borderColor: Palette.terracotta,
  },
  catChipText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  catChipTextActive: {
    color: Palette.white,
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 12,
  },
  colField: {
    flex: 1,
    gap: 4,
  },
  switchColField: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  toggleRowBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Palette.sandBg,
    padding: 12,
    borderRadius: 12,
    marginTop: 4,
  },
  toggleRowTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  toggleRowSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  bottomActionsCol: {
    gap: 10,
    marginTop: 4,
  },
  primarySaveBtn: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radius.button,
    gap: 8,
  },
  primarySaveBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 14.5,
    fontWeight: '800',
  },
  previewBtn: {
    backgroundColor: Palette.sandBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: Radius.button,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 6,
  },
  previewBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.charcoal,
    fontSize: 13,
    fontWeight: '700',
  },
  deleteBtn: {
    backgroundColor: Palette.dangerLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: Radius.button,
    gap: 6,
  },
  deleteBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.danger,
    fontSize: 13,
    fontWeight: '700',
  },
});
