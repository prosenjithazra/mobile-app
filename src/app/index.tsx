import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ShoppingBag,
  Store as StoreIcon,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Lock,
  TrendingUp,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function WelcomeSingleScreen() {
  const router = useRouter();
  const { setUserRole } = useApp();

  const [activeTab, setActiveTab] = useState<'customer' | 'seller'>('customer');
  const [customerPhone, setCustomerPhone] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [sellerPin, setSellerPin] = useState('');

  const handleCustomerLogin = () => {
    setUserRole('customer');
    router.replace('/(tabs)');
  };

  const handleSellerLogin = () => {
    setUserRole('vendor');
    router.replace('/vendor/dashboard');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Soft Ambient Background Elements */}
      <View style={styles.ambientTopGlow} />
      <View style={styles.ambientBottomGlow} />

      <View style={styles.mainWrapper}>
        {/* Top Brand Header */}
        <View style={styles.brandHeader}>
          <View style={[styles.brandLogoBox, Shadows.card]}>
            <ShoppingBag size={28} color={Palette.white} strokeWidth={2.4} />
          </View>
          <Text style={styles.brandTitle}>Paara</Text>
          <Text style={styles.brandBengali}>পাড়া</Text>
          <Text style={styles.brandTagline}>
            Kolkata’s Hyperlocal Fresh Market
          </Text>
        </View>

        {/* Segmented Persona Switcher */}
        <View style={styles.segmentContainer}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('customer')}
            style={[
              styles.segmentBtn,
              activeTab === 'customer' && styles.segmentBtnCustomerActive,
            ]}>
            <ShoppingBag
              size={15}
              color={activeTab === 'customer' ? Palette.white : Palette.charcoalMuted}
            />
            <Text
              style={[
                styles.segmentText,
                activeTab === 'customer' && styles.segmentTextActive,
              ]}>
              Customer
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('seller')}
            style={[
              styles.segmentBtn,
              activeTab === 'seller' && styles.segmentBtnSellerActive,
            ]}>
            <StoreIcon
              size={15}
              color={activeTab === 'seller' ? Palette.charcoal : Palette.charcoalMuted}
            />
            <Text
              style={[
                styles.segmentText,
                activeTab === 'seller' && styles.segmentTextSellerActive,
              ]}>
              Seller / Dokan
            </Text>
          </TouchableOpacity>
        </View>

        {/* Dynamic Single-Screen Login Card */}
        {activeTab === 'customer' ? (
          /* 🛍️ Customer Login Card */
          <View style={[styles.card, styles.customerCard, Shadows.card]}>
            <View style={styles.cardHeader}>
              <View style={styles.iconPillCustomer}>
                <Sparkles size={13} color={Palette.terracotta} />
                <Text style={styles.iconPillTextCustomer}>Customer Sign In</Text>
              </View>
              <Text style={styles.cardBengaliTitle}>পাড়ার বাজার করুন</Text>
            </View>

            <Text style={styles.cardHeadline}>Fresh groceries delivered in 25 mins</Text>

            {/* Mobile Number Input */}
            <View style={styles.inputRow}>
              <View style={styles.countryCodeBadge}>
                <Text style={styles.flagEmoji}>🇮🇳</Text>
                <Text style={styles.countryCodeText}>+91</Text>
              </View>
              <TextInput
                placeholder="Enter 10-digit mobile number"
                placeholderTextColor={Palette.charcoalSubtle}
                value={customerPhone}
                onChangeText={setCustomerPhone}
                keyboardType="phone-pad"
                maxLength={10}
                style={styles.textInput}
              />
            </View>

            {/* Primary Action Button */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleCustomerLogin}
              style={[styles.primaryCustomerBtn, Shadows.soft]}>
              <Text style={styles.primaryBtnText}>Continue as Customer</Text>
              <ArrowRight size={16} color={Palette.white} strokeWidth={2.5} />
            </TouchableOpacity>

            {/* Quick Guest Exploration Link */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleCustomerLogin}
              style={styles.guestLink}>
              <Zap size={13} color={Palette.terracotta} />
              <Text style={styles.guestLinkText}>1-Tap Demo / Explore as Guest →</Text>
            </TouchableOpacity>

            {/* Trust Highlights */}
            <View style={styles.highlightsRow}>
              <View style={styles.highlightPill}>
                <CheckCircle2 size={11} color={Palette.sage} />
                <Text style={styles.highlightText}>Zero Dark Stores</Text>
              </View>
              <View style={styles.highlightPill}>
                <CheckCircle2 size={11} color={Palette.sage} />
                <Text style={styles.highlightText}>25 Min Paara Speed</Text>
              </View>
            </View>
          </View>
        ) : (
          /* 🏪 Seller / Merchant Login Card */
          <View style={[styles.card, styles.sellerCard, Shadows.card]}>
            <View style={styles.cardHeader}>
              <View style={styles.iconPillSeller}>
                <StoreIcon size={13} color="#D4AF37" />
                <Text style={styles.iconPillTextSeller}>Merchant Portal</Text>
              </View>
              <Text style={styles.sellerBengaliTitle}>দোকানদার লগইন</Text>
            </View>

            <Text style={styles.sellerHeadline}>Manage orders & live catalog</Text>

            {/* Merchant ID & PIN */}
            <View style={styles.inputRow}>
              <TextInput
                placeholder="Merchant Mobile / Store ID"
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={sellerPhone}
                onChangeText={setSellerPhone}
                style={styles.sellerTextInput}
              />
            </View>

            <View style={styles.inputRow}>
              <TextInput
                placeholder="Store PIN (e.g. 5678)"
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={sellerPin}
                onChangeText={setSellerPin}
                secureTextEntry
                style={styles.sellerTextInput}
              />
            </View>

            {/* Primary Action Button */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleSellerLogin}
              style={[styles.primarySellerBtn, Shadows.soft]}>
              <Text style={styles.primarySellerBtnText}>Enter Vendor Dashboard</Text>
              <ArrowRight size={16} color={Palette.charcoal} strokeWidth={2.5} />
            </TouchableOpacity>

            {/* Highlights */}
            <View style={styles.highlightsRow}>
              <View style={styles.sellerHighlightPill}>
                <TrendingUp size={11} color="#D4AF37" />
                <Text style={styles.sellerHighlightText}>0% Commission</Text>
              </View>
              <View style={styles.sellerHighlightPill}>
                <CheckCircle2 size={11} color="#D4AF37" />
                <Text style={styles.sellerHighlightText}>Instant Order Sync</Text>
              </View>
            </View>
          </View>
        )}

        {/* Footer Info */}
        <View style={styles.footer}>
          <ShieldCheck size={13} color={Palette.sage} />
          <Text style={styles.footerText}>
            Serving New Town • Salt Lake • Gariahat • Ballygunge
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  ambientTopGlow: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#F5E8D3',
    top: -70,
    right: -70,
    opacity: 0.8,
  },
  ambientBottomGlow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#EBE0CE',
    bottom: -60,
    left: -60,
    opacity: 0.7,
  },
  mainWrapper: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    zIndex: 2,
    maxWidth: 420,
    alignSelf: 'center',
    width: '100%',
  },
  brandHeader: {
    alignItems: 'center',
  },
  brandLogoBox: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    borderWidth: 2.5,
    borderColor: Palette.white,
  },
  brandTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 32,
    fontWeight: '900',
    color: Palette.charcoal,
    letterSpacing: -0.5,
  },
  brandBengali: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 18,
    fontWeight: '700',
    color: Palette.terracotta,
    marginTop: -4,
  },
  brandTagline: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '600',
    color: Palette.charcoalMuted,
    marginTop: 2,
  },
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: Palette.sandBg,
    padding: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    width: '100%',
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },
  segmentBtnCustomerActive: {
    backgroundColor: Palette.terracotta,
    ...Shadows.soft,
  },
  segmentBtnSellerActive: {
    backgroundColor: '#D4AF37', // Gold for Merchant
    ...Shadows.soft,
  },
  segmentText: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  segmentTextActive: {
    color: Palette.white,
  },
  segmentTextSellerActive: {
    color: Palette.charcoal,
    fontWeight: '800',
  },
  card: {
    width: '100%',
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    gap: 10,
  },
  customerCard: {
    backgroundColor: Palette.cardBg,
    borderColor: 'rgba(200, 75, 49, 0.25)',
  },
  sellerCard: {
    backgroundColor: '#1E1D1B',
    borderColor: '#3E3B36',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconPillCustomer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.terracottaLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 4,
  },
  iconPillTextCustomer: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.terracottaDark,
  },
  cardBengaliTitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 13,
    color: Palette.terracotta,
    fontWeight: '700',
  },
  iconPillSeller: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 4,
  },
  iconPillTextSeller: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: '#D4AF37',
  },
  sellerBengaliTitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 13,
    color: '#D4AF37',
    fontWeight: '700',
  },
  cardHeadline: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  sellerHeadline: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.white,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  countryCodeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 4,
  },
  flagEmoji: {
    fontSize: 14,
  },
  countryCodeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  textInput: {
    flex: 1,
    backgroundColor: Palette.sandBg,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontFamily: Typography.fontFamily,
    fontSize: 13.5,
    color: Palette.charcoal,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  sellerTextInput: {
    flex: 1,
    backgroundColor: '#2A2825',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontFamily: Typography.fontFamily,
    fontSize: 13.5,
    color: Palette.white,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  primaryCustomerBtn: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: Radius.button,
    gap: 8,
  },
  primaryBtnText: {
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    fontWeight: '800',
    color: Palette.white,
  },
  primarySellerBtn: {
    backgroundColor: '#D4AF37',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: Radius.button,
    gap: 8,
  },
  primarySellerBtnText: {
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  guestLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingTop: 2,
  },
  guestLinkText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.terracotta,
  },
  highlightsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 2,
  },
  highlightPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 4,
  },
  highlightText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '600',
    color: Palette.charcoalMuted,
  },
  sellerHighlightPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 4,
  },
  sellerHighlightText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.75)',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  footerText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    fontWeight: '600',
  },
});
