import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Store,
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  TrendingUp,
  Package,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function SellerLoginScreen() {
  const router = useRouter();
  const { setUserRole } = useApp();

  const [phone, setPhone] = useState('98308 11223');
  const [pin, setPin] = useState('5678');
  const [selectedStore, setSelectedStore] = useState('maa-durga');

  const demoStores = [
    {
      id: 'maa-durga',
      name: 'Maa Durga Stores',
      bengali: 'মা দুর্গা স্টোরস',
      area: 'New Town Action Area 1',
      owner: 'Bhabesh Mondal',
      rating: '4.8 ★',
    },
    {
      id: 'kalighat-bazar',
      name: 'Kalighat Fresh Bazar',
      bengali: 'কালীঘাট ফ্রেশ বাজার',
      area: 'Kalighat Mandir Road',
      owner: 'Debabrata Ghosh',
      rating: '4.9 ★',
    },
    {
      id: 'ballygunge-organics',
      name: 'Ballygunge Organics',
      bengali: 'বালিগঞ্জ অর্গানিক্স',
      area: 'Ballygunge Circular Road',
      owner: 'Swarnali Das',
      rating: '4.7 ★',
    },
  ];

  const handleLogin = () => {
    setUserRole('vendor');
    router.replace('/vendor/dashboard');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.back()}
            style={styles.backBtn}>
            <ArrowLeft size={20} color={Palette.white} />
          </TouchableOpacity>

          <View style={styles.headerTitleCol}>
            <Text style={styles.headerTitle}>Merchant Portal</Text>
            <Text style={styles.headerSubtitle}>দোকানদার লগইন</Text>
          </View>

          <View style={{ width: 38 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Merchant Hero */}
          <View style={styles.heroSection}>
            <View style={[styles.brandIconBox, Shadows.card]}>
              <Store size={36} color={Palette.white} strokeWidth={2.2} />
            </View>
            <Text style={styles.brandTitle}>Paara Merchant Hub</Text>
            <Text style={styles.brandBengali}>পাড়া পার্টনার পোর্টাল</Text>
            <Text style={styles.brandSub}>
              Accept live neighbourhood orders, manage your daily stock, and receive automated zero-delay payouts.
            </Text>
          </View>

          {/* Login Card */}
          <View style={[styles.loginCard, Shadows.card]}>
            <Text style={styles.cardHeading}>Sign In to Your Dokan</Text>
            <Text style={styles.cardSubheading}>
              Select your registered shop or enter merchant credentials
            </Text>

            {/* Quick Demo Store Picker */}
            <Text style={styles.fieldLabel}>Select Store Profile</Text>
            <View style={styles.storesList}>
              {demoStores.map((store) => {
                const isSelected = selectedStore === store.id;
                return (
                  <TouchableOpacity
                    key={store.id}
                    activeOpacity={0.85}
                    onPress={() => setSelectedStore(store.id)}
                    style={[
                      styles.storeOptionCard,
                      isSelected && styles.storeOptionCardActive,
                    ]}>
                    <View style={[styles.storeIconPill, isSelected && styles.storeIconPillActive]}>
                      <Store size={15} color={isSelected ? Palette.white : Palette.charcoal} />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={[styles.storeNameText, isSelected && styles.storeNameTextActive]}>
                        {store.name}
                      </Text>
                      <Text style={styles.storeAreaText}>
                        {store.area} • {store.owner}
                      </Text>
                    </View>

                    {isSelected && (
                      <CheckCircle2 size={16} color={Palette.mustardDark} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Merchant Mobile */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Registered Mobile Number</Text>
              <TextInput
                placeholder="98308 11223"
                placeholderTextColor={Palette.charcoalSubtle}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                style={styles.input}
              />
            </View>

            {/* Merchant PIN */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Dokan Secret PIN / Passcode</Text>
              <TextInput
                placeholder="••••"
                placeholderTextColor={Palette.charcoalSubtle}
                value={pin}
                onChangeText={setPin}
                secureTextEntry
                keyboardType="numeric"
                maxLength={6}
                style={styles.input}
              />
            </View>

            {/* Demo Helper */}
            <View style={styles.demoHelperPill}>
              <Sparkles size={12} color={Palette.mustardDark} />
              <Text style={styles.demoHelperText}>
                Demo Account: Pre-filled & Ready to Launch
              </Text>
            </View>

            {/* Action CTA */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleLogin}
              style={[styles.primaryBtn, Shadows.soft]}>
              <Text style={styles.primaryBtnText}>Enter Vendor Dashboard</Text>
              <ArrowRight size={16} color={Palette.charcoal} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          {/* Value Props Grid */}
          <View style={styles.propsGrid}>
            <View style={styles.propItem}>
              <TrendingUp size={16} color={Palette.mustardDark} />
              <Text style={styles.propTitle}>0% Commission</Text>
              <Text style={styles.propSub}>Keep 100% of your earnings</Text>
            </View>

            <View style={styles.propItem}>
              <Package size={16} color={Palette.mustardDark} />
              <Text style={styles.propTitle}>Paara Riders</Text>
              <Text style={styles.propSub}>We handle local delivery</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1D1B', // Deep sleek merchant charcoal
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: '#1E1D1B',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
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
    color: Palette.white,
  },
  headerSubtitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11,
    color: '#D4AF37', // Warm Gold
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  heroSection: {
    alignItems: 'center',
    marginVertical: 14,
  },
  brandIconBox: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 3,
    borderColor: '#D4AF37',
  },
  brandTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 27,
    fontWeight: '900',
    color: Palette.white,
  },
  brandBengali: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 17,
    color: '#D4AF37',
    fontWeight: '700',
    marginTop: -2,
    marginBottom: 6,
  },
  brandSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: 'rgba(255, 255, 255, 0.65)',
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: 18,
  },
  loginCard: {
    backgroundColor: '#2A2825',
    borderRadius: Radius.card,
    padding: 20,
    width: '100%',
    maxWidth: 380,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    marginVertical: 12,
  },
  cardHeading: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 18,
    fontWeight: '800',
    color: Palette.white,
  },
  cardSubheading: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 2,
    marginBottom: 14,
  },
  fieldLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 6,
  },
  storesList: {
    gap: 8,
    marginBottom: 14,
  },
  storeOptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1D1B',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 10,
  },
  storeOptionCardActive: {
    borderColor: '#D4AF37',
    backgroundColor: '#35312B',
  },
  storeIconPill: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  storeIconPillActive: {
    backgroundColor: Palette.terracotta,
  },
  storeNameText: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '800',
    color: Palette.white,
  },
  storeNameTextActive: {
    color: '#D4AF37',
  },
  storeAreaText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: 'rgba(255, 255, 255, 0.55)',
    marginTop: 1,
  },
  fieldGroup: {
    gap: 4,
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#1E1D1B',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    color: Palette.white,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  demoHelperPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 6,
    marginVertical: 10,
  },
  demoHelperText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '700',
    color: '#D4AF37',
  },
  primaryBtn: {
    backgroundColor: '#D4AF37', // Gold merchant button
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: Radius.button,
    gap: 8,
    width: '100%',
    marginTop: 4,
  },
  primaryBtnText: {
    fontFamily: Typography.fontFamily,
    fontSize: 14.5,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  propsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    maxWidth: 380,
    width: '100%',
  },
  propItem: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    textAlign: 'center',
    gap: 3,
  },
  propTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.white,
  },
  propSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: 'rgba(255, 255, 255, 0.55)',
    textAlign: 'center',
  },
});
