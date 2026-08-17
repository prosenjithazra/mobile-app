import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, ShoppingBag, ArrowRight, Store as StoreIcon, Sparkles } from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function SplashScreen() {
  const router = useRouter();
  const { setUserRole } = useApp();

  const handleStartCustomer = () => {
    setUserRole('customer');
    router.replace('/(tabs)');
  };

  const handleStartVendor = () => {
    setUserRole('vendor');
    router.replace('/vendor/dashboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Decorative Brand Top Accents */}
      <View style={styles.decorBubble1} />
      <View style={styles.decorBubble2} />

      <View style={styles.content}>
        {/* Brand Logo & Icon Mark */}
        <View style={[styles.logoContainer, Shadows.card]}>
          <View style={styles.logoBadge}>
            <ShoppingBag size={38} color={Palette.white} strokeWidth={2.2} />
          </View>
        </View>

        {/* Brand Name & Bengali Typography */}
        <Text style={styles.appName}>Paara</Text>
        <Text style={styles.appBengali}>পাড়া</Text>
        <Text style={styles.tagline}>
          “Your local shops, now in your pocket.”
        </Text>
        <Text style={styles.subTagline}>
          Local shops. Local people. Local delivery across Kolkata.
        </Text>

        {/* Feature Pill Tags */}
        <View style={styles.featuresRow}>
          <View style={styles.featurePill}>
            <MapPin size={12} color={Palette.terracotta} />
            <Text style={styles.featureText}>Zero Dark Stores</Text>
          </View>
          <View style={styles.featurePill}>
            <Sparkles size={12} color={Palette.mustardDark} />
            <Text style={styles.featureText}>25 Min Fresh Delivery</Text>
          </View>
        </View>

        {/* Primary Action Button */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleStartCustomer}
          style={[styles.primaryButton, Shadows.floating]}>
          <Text style={styles.primaryButtonText}>Explore Local Market</Text>
          <View style={styles.arrowCircle}>
            <ArrowRight size={16} color={Palette.terracotta} strokeWidth={2.5} />
          </View>
        </TouchableOpacity>

        {/* Secondary Shopkeeper Access */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleStartVendor}
          style={styles.vendorButton}>
          <StoreIcon size={16} color={Palette.charcoalMuted} />
          <Text style={styles.vendorButtonText}>
            Shopkeeper Partner Login (Vendor App)
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer Kolkata Badge */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Kolkata's Own Hyperlocal Commerce Ecosystem
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
  },
  decorBubble1: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#F3E7D3',
    top: -80,
    right: -80,
    opacity: 0.6,
  },
  decorBubble2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: Palette.mustardLight,
    bottom: 60,
    left: -60,
    opacity: 0.5,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    zIndex: 2,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logoBadge: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Palette.white,
  },
  appName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 42,
    fontWeight: '900',
    color: Palette.charcoal,
    letterSpacing: -0.5,
  },
  appBengali: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 26,
    fontWeight: '700',
    color: Palette.terracotta,
    marginTop: -4,
    marginBottom: 12,
  },
  tagline: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '700',
    color: Palette.charcoal,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 23,
    marginBottom: 8,
  },
  subTagline: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: Palette.charcoalMuted,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 290,
    marginBottom: 20,
  },
  featuresRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 32,
  },
  featurePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.cardBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
    gap: 5,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  featureText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  primaryButton: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingLeft: 22,
    paddingRight: 10,
    borderRadius: Radius.full,
    width: '100%',
    maxWidth: 320,
    marginBottom: 14,
  },
  primaryButtonText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 15,
    fontWeight: '800',
  },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vendorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    gap: 6,
  },
  vendorButtonText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  footer: {
    paddingBottom: 24,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
    fontWeight: '600',
  },
});
