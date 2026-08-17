import React, { useState } from 'react';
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
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  X,
  Camera,
  Image as ImageIcon,
  Check,
  Sparkles,
  ArrowRight,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { CATEGORIES } from '@/data/categories';

export default function AddProductScreen() {
  const router = useRouter();
  const { addProduct } = useApp();

  const [name, setName] = useState('');
  const [bengaliName, setBengaliName] = useState('');
  const [brand, setBrand] = useState('Local Farm');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [weight, setWeight] = useState('500 g');
  const [price, setPrice] = useState('85');
  const [mrp, setMrp] = useState('100');
  const [stock, setStock] = useState('30');
  const [inStock, setInStock] = useState(true);
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80'
  );

  const sampleImages = [
    {
      label: 'Veg',
      url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    },
    {
      label: 'Rice',
      url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    },
    {
      label: 'Dairy',
      url: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
    },
    {
      label: 'Eggs',
      url: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80',
    },
    {
      label: 'Oil',
      url: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Required Field', 'Please enter a product name.');
      return;
    }

    const currentCatObj = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0];
    const parsedPrice = parseFloat(price) || 50;
    const parsedMrp = parseFloat(mrp) || parsedPrice + 15;
    const discount = Math.round(((parsedMrp - parsedPrice) / parsedMrp) * 100);

    addProduct({
      storeId: 'maa-durga-stores',
      storeName: 'Maa Durga Stores',
      name: name.trim(),
      bengaliName: bengaliName.trim() || name.trim(),
      brand: brand.trim() || 'Maa Durga Choice',
      weight: weight.trim() || '1 pack',
      price: parsedPrice,
      mrp: parsedMrp,
      discountPercent: Math.max(0, discount),
      imageUrl,
      categoryId: currentCatObj.id,
      categoryName: currentCatObj.name,
      inStock,
      stockCount: parseInt(stock, 10) || 20,
      isPopular: true,
      description: `Freshly stocked at Maa Durga Stores for New Town residents. Verified authentic quality.`,
      unit: weight,
      rating: 4.9,
    });

    Alert.alert(
      'Product Published! 🛍️',
      `"${name}" is now live in your store catalog and visible to customers in New Town.`,
      [
        {
          text: 'Done',
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.back()}
          style={styles.closeBtn}>
          <X size={20} color={Palette.charcoal} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add New Product</Text>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSave}
          style={styles.saveHeaderBtn}>
          <Text style={styles.saveHeaderText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Product Image Selector */}
        <View style={styles.imageSelectorBox}>
          <Image source={{ uri: imageUrl }} style={styles.previewImage} resizeMode="cover" />
          <View style={styles.imageOverlay}>
            <Text style={styles.imageSelectLabel}>Choose Photo Preset</Text>
            <View style={styles.presetsRow}>
              {sampleImages.map((img, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => setImageUrl(img.url)}
                  style={[
                    styles.presetThumb,
                    imageUrl === img.url && styles.presetThumbActive,
                  ]}>
                  <Text style={styles.presetText}>{img.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Form Fields */}
        <View style={[styles.formCard, Shadows.soft]}>
          {/* Product Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Product Name (English) *</Text>
            <TextInput
              placeholder="e.g. Fresh Sundarban Honey"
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
              placeholder="e.g. সুন্দরবনের খাঁটি মধু"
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
                placeholder="e.g. Fortune / Local"
                placeholderTextColor={Palette.charcoalSubtle}
                value={brand}
                onChangeText={setBrand}
                style={styles.input}
              />
            </View>

            <View style={styles.colField}>
              <Text style={styles.fieldLabel}>Weight / Pack</Text>
              <TextInput
                placeholder="e.g. 500 g / 1 L / 6 pcs"
                placeholderTextColor={Palette.charcoalSubtle}
                value={weight}
                onChangeText={setWeight}
                style={styles.input}
              />
            </View>
          </View>

          {/* Pricing Row */}
          <View style={styles.twoColRow}>
            <View style={styles.colField}>
              <Text style={styles.fieldLabel}>Selling Price (₹) *</Text>
              <TextInput
                placeholder="85"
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
                placeholder="100"
                placeholderTextColor={Palette.charcoalSubtle}
                value={mrp}
                onChangeText={setMrp}
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
          </View>

          {/* Stock Count & In Stock Switch */}
          <View style={styles.twoColRow}>
            <View style={styles.colField}>
              <Text style={styles.fieldLabel}>Initial Stock Qty</Text>
              <TextInput
                placeholder="30"
                placeholderTextColor={Palette.charcoalSubtle}
                value={stock}
                onChangeText={setStock}
                keyboardType="numeric"
                style={styles.input}
              />
            </View>

            <View style={styles.switchColField}>
              <Text style={styles.fieldLabel}>Available</Text>
              <Switch
                value={inStock}
                onValueChange={setInStock}
                trackColor={{ false: '#E5E7EB', true: '#DCFCE7' }}
                thumbColor={inStock ? Palette.sage : '#9CA3AF'}
              />
            </View>
          </View>
        </View>

        {/* Action Save Button */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleSave}
          style={[styles.saveBtn, Shadows.soft]}>
          <Sparkles size={16} color={Palette.white} />
          <Text style={styles.saveBtnText}>Publish to Customer App</Text>
        </TouchableOpacity>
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
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  saveHeaderBtn: {
    backgroundColor: Palette.terracotta,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  saveHeaderText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 13,
    fontWeight: '800',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  imageSelectorBox: {
    height: 180,
    borderRadius: Radius.card,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: Palette.sandBg,
    marginBottom: 16,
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
    backgroundColor: 'rgba(26, 25, 24, 0.75)',
    padding: 10,
    alignItems: 'center',
  },
  imageSelectLabel: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 6,
  },
  presetsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  presetThumb: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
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
  formCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 14,
    marginBottom: 16,
  },
  fieldGroup: {
    gap: 5,
  },
  fieldLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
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
    gap: 5,
  },
  switchColField: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  saveBtn: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radius.button,
    gap: 8,
  },
  saveBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
