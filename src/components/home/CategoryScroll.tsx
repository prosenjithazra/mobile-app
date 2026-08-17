import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { CATEGORIES } from '@/data/categories';
import { Palette, Typography, Shadows, Radius } from '@/constants/theme';
import { Category } from '@/types';

interface CategoryScrollProps {
  onSelectCategory: (category: Category) => void;
  selectedCategoryId?: string;
}

export const CategoryScroll: React.FC<CategoryScrollProps> = ({
  onSelectCategory,
  selectedCategoryId,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionSubtitle}>সবজি, চাল, দুধ ও দৈনন্দিন সামগ্রী</Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{CATEGORIES.length} Categories</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {CATEGORIES.map((category) => {
          const isSelected = category.id === selectedCategoryId;
          return (
            <TouchableOpacity
              key={category.id}
              activeOpacity={0.8}
              onPress={() => onSelectCategory(category)}
              style={[
                styles.categoryCard,
                isSelected && styles.categoryCardSelected,
                Shadows.soft,
              ]}>
              <View style={[styles.imageWrapper, { borderColor: category.accentColor }]}>
                <Image
                  source={{ uri: category.imageUrl }}
                  style={styles.categoryImage}
                  resizeMode="cover"
                />
                {category.badge && (
                  <View style={[styles.badgeTag, { backgroundColor: category.accentColor }]}>
                    <Text style={styles.badgeTagText}>{category.badge}</Text>
                  </View>
                )}
              </View>

              <Text style={styles.categoryName} numberOfLines={2}>
                {category.name}
              </Text>
              <Text style={styles.bengaliName} numberOfLines={1}>
                {category.bengaliName}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 18,
    fontWeight: '800',
    color: Palette.charcoal,
    letterSpacing: -0.2,
  },
  sectionSubtitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  countBadge: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.xs,
  },
  countText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  scrollContent: {
    paddingHorizontal: 12,
    gap: 10,
    paddingBottom: 6,
  },
  categoryCard: {
    width: 96,
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  categoryCardSelected: {
    borderColor: Palette.terracotta,
    backgroundColor: Palette.terracottaLight,
  },
  imageWrapper: {
    width: 64,
    height: 64,
    borderRadius: Radius.sm,
    overflow: 'hidden',
    borderWidth: 1.5,
    marginBottom: 6,
    position: 'relative',
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  badgeTag: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 1,
    alignItems: 'center',
  },
  badgeTagText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 7.5,
    fontWeight: '800',
  },
  categoryName: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '700',
    color: Palette.charcoal,
    textAlign: 'center',
    lineHeight: 14,
    minHeight: 28,
  },
  bengaliName: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 10,
    color: Palette.charcoalSubtle,
    textAlign: 'center',
    marginTop: 2,
  },
});
