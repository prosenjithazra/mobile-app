import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { ArrowRight, Sparkles } from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';

interface HeroCardProps {
  onExplore: () => void;
  activeStoresCount?: number;
}

export const HeroCard: React.FC<HeroCardProps> = ({ onExplore, activeStoresCount = 14 }) => {
  return (
    <View style={[styles.container, Shadows.card]}>
      {/* Background Graphic Accents */}
      <View style={styles.decorCircle1} />
      <View style={styles.decorCircle2} />

      <View style={styles.contentRow}>
        <View style={styles.textColumn}>
          <View style={styles.badgeRow}>
            <View style={styles.badgePill}>
              <Sparkles size={12} color={Palette.mustardDark} />
              <Text style={styles.badgeText}>{activeStoresCount} Local Shops Nearby</Text>
            </View>
          </View>

          <Text style={styles.headline}>
            Shop your{'\n'}
            <Text style={styles.headlineHighlight}>neighbourhood.</Text>
          </Text>

          <Text style={styles.subtext}>
            Discover trusted Kolkata grocery stores & fresh daily markets right around you.
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onExplore}
            style={[styles.ctaButton, Shadows.soft]}>
            <Text style={styles.ctaText}>Explore Stores</Text>
            <View style={styles.arrowCircle}>
              <ArrowRight size={14} color={Palette.white} strokeWidth={2.5} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.imageColumn}>
          <View style={styles.imageWrapper}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
              }}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <View style={styles.imageOverlayBadge}>
              <Text style={styles.overlayBadgeTop}>⚡ 25 Min</Text>
              <Text style={styles.overlayBadgeSub}>Direct from Paara</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FAF5EC',
    borderRadius: Radius.card,
    padding: 18,
    marginHorizontal: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#E8DFC8',
    overflow: 'hidden',
    position: 'relative',
  },
  decorCircle1: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#F3E5CB',
    top: -60,
    right: -40,
    opacity: 0.5,
  },
  decorCircle2: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Palette.mustardLight,
    bottom: -30,
    left: -20,
    opacity: 0.4,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 2,
  },
  textColumn: {
    flex: 1,
    paddingRight: 12,
  },
  badgeRow: {
    marginBottom: 8,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDECC8',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    alignSelf: 'flex-start',
    gap: 4,
  },
  badgeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.mustardDark,
  },
  headline: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: '900',
    color: Palette.charcoal,
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  headlineHighlight: {
    color: Palette.terracotta,
  },
  subtext: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    lineHeight: 17,
    color: Palette.charcoalMuted,
    marginBottom: 14,
  },
  ctaButton: {
    backgroundColor: Palette.charcoal,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingLeft: 14,
    paddingRight: 6,
    borderRadius: Radius.button,
    alignSelf: 'flex-start',
    gap: 8,
  },
  ctaText: {
    fontFamily: Typography.fontFamily,
    color: Palette.sandLight,
    fontSize: 13,
    fontWeight: '800',
  },
  arrowCircle: {
    width: 22,
    height: 22,
    borderRadius: Radius.xs,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageColumn: {
    width: 105,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageWrapper: {
    width: 105,
    height: 125,
    borderRadius: Radius.card,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 2,
    borderColor: Palette.white,
    ...Shadows.soft,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlayBadge: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(26, 25, 24, 0.88)',
    paddingVertical: 4,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  overlayBadgeTop: {
    fontFamily: Typography.fontFamily,
    color: '#FBBF24',
    fontSize: 9.5,
    fontWeight: '800',
  },
  overlayBadgeSub: {
    fontFamily: Typography.fontFamily,
    color: '#E5E7EB',
    fontSize: 8,
    fontWeight: '600',
  },
});
