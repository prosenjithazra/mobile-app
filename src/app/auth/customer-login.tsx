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
  ShoppingBag,
  Phone,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Lock,
  User,
  Zap,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function CustomerLoginScreen() {
  const router = useRouter();
  const { setUserRole } = useApp();

  const [phone, setPhone] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleSendOtp = () => {
    if (phone.length < 10) {
      Alert.alert('Phone Number Required', 'Please enter a valid 10-digit mobile number.');
      return;
    }
    setOtpStep(true);
    setOtp(['1', '2', '3', '4']); // Demo auto-fill
  };

  const handleVerifyAndLogin = () => {
    setUserRole('customer');
    router.replace('/(tabs)');
  };

  const handleQuickDemoLogin = () => {
    setUserRole('customer');
    router.replace('/(tabs)');
  };

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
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
            <ArrowLeft size={20} color={Palette.charcoal} />
          </TouchableOpacity>

          <View style={styles.headerTitleCol}>
            <Text style={styles.headerTitle}>Customer Sign In</Text>
            <Text style={styles.headerSubtitle}>ক্রেতা লগইন</Text>
          </View>

          <View style={{ width: 38 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Brand Visual Header */}
          <View style={styles.heroSection}>
            <View style={[styles.brandIconBox, Shadows.card]}>
              <ShoppingBag size={34} color={Palette.white} strokeWidth={2.2} />
            </View>
            <Text style={styles.brandTitle}>Welcome to Paara</Text>
            <Text style={styles.brandBengali}>পাড়ায় স্বাগতম</Text>
            <Text style={styles.brandSub}>
              Order fresh veggies, fish, Gobindobhog rice & daily staples from your local Kolkata dokan.
            </Text>
          </View>

          {/* Login Card */}
          <View style={[styles.loginCard, Shadows.card]}>
            {!otpStep ? (
              <>
                <Text style={styles.cardHeading}>Enter Your Mobile Number</Text>
                <Text style={styles.cardSubheading}>
                  We will send a 4-digit verification code to sign in
                </Text>

                {/* Phone Input */}
                <View style={styles.phoneInputRow}>
                  <View style={styles.countryCodeBox}>
                    <Text style={styles.flagText}>🇮🇳</Text>
                    <Text style={styles.codeText}>+91</Text>
                  </View>

                  <TextInput
                    placeholder="98301 23456"
                    placeholderTextColor={Palette.charcoalSubtle}
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    maxLength={10}
                    style={styles.phoneInput}
                  />
                </View>

                {/* Continue CTA */}
                <TouchableOpacity
                  activeOpacity={0.88}
                  onPress={handleSendOtp}
                  style={[styles.primaryBtn, Shadows.soft]}>
                  <Text style={styles.primaryBtnText}>Get OTP Code</Text>
                  <ArrowRight size={16} color={Palette.white} strokeWidth={2.5} />
                </TouchableOpacity>
              </>
            ) : (
              <>
                <View style={styles.otpHeaderRow}>
                  <View>
                    <Text style={styles.cardHeading}>Enter 4-Digit OTP</Text>
                    <Text style={styles.cardSubheading}>
                      Sent to +91 {phone || '98301 23456'}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => setOtpStep(false)}>
                    <Text style={styles.editPhoneText}>Change</Text>
                  </TouchableOpacity>
                </View>

                {/* OTP Input Boxes */}
                <View style={styles.otpBoxesRow}>
                  {otp.map((digit, idx) => (
                    <TextInput
                      key={idx}
                      value={digit}
                      onChangeText={(t) => handleOtpChange(t, idx)}
                      keyboardType="numeric"
                      maxLength={1}
                      style={[styles.otpBox, digit ? styles.otpBoxFilled : null]}
                    />
                  ))}
                </View>

                <View style={styles.demoHelperPill}>
                  <Sparkles size={12} color={Palette.mustardDark} />
                  <Text style={styles.demoHelperText}>Demo Auto-Fill: OTP is 1234</Text>
                </View>

                {/* Verify CTA */}
                <TouchableOpacity
                  activeOpacity={0.88}
                  onPress={handleVerifyAndLogin}
                  style={[styles.primaryBtn, Shadows.soft]}>
                  <CheckCircle2 size={18} color={Palette.white} />
                  <Text style={styles.primaryBtnText}>Verify & Start Shopping</Text>
                </TouchableOpacity>
              </>
            )}

            {/* Quick Demo 1-Tap Login */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR QUICK TEST</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleQuickDemoLogin}
              style={styles.quickDemoBtn}>
              <Zap size={16} color={Palette.terracotta} />
              <Text style={styles.quickDemoBtnText}>1-Tap Demo Customer Access</Text>
            </TouchableOpacity>
          </View>

          {/* Trust Guarantees */}
          <View style={styles.trustRow}>
            <View style={styles.trustItem}>
              <ShieldCheck size={14} color={Palette.sage} />
              <Text style={styles.trustText}>Zero Dark Stores</Text>
            </View>
            <View style={styles.trustDot} />
            <View style={styles.trustItem}>
              <Lock size={13} color={Palette.sage} />
              <Text style={styles.trustText}>100% Safe Checkout</Text>
            </View>
            <View style={styles.trustDot} />
            <View style={styles.trustItem}>
              <Sparkles size={13} color={Palette.mustardDark} />
              <Text style={styles.trustText}>25 Min Paara Speed</Text>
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
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  heroSection: {
    alignItems: 'center',
    marginVertical: 16,
  },
  brandIconBox: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 3,
    borderColor: Palette.white,
  },
  brandTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 28,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  brandBengali: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 18,
    color: Palette.terracotta,
    fontWeight: '700',
    marginTop: -2,
    marginBottom: 6,
  },
  brandSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: Palette.charcoalMuted,
    textAlign: 'center',
    maxWidth: 290,
    lineHeight: 18,
  },
  loginCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 20,
    width: '100%',
    maxWidth: 380,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginVertical: 12,
  },
  cardHeading: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  cardSubheading: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: Palette.charcoalMuted,
    marginTop: 2,
    marginBottom: 16,
  },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  countryCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 6,
  },
  flagText: {
    fontSize: 16,
  },
  codeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: Palette.sandBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: Typography.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: Palette.charcoal,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    letterSpacing: 1,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  primaryBtn: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: Radius.button,
    gap: 8,
    width: '100%',
  },
  primaryBtnText: {
    fontFamily: Typography.fontFamily,
    fontSize: 14.5,
    fontWeight: '800',
    color: Palette.white,
  },
  otpHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  editPhoneText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.terracotta,
  },
  otpBoxesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
    gap: 8,
  },
  otpBox: {
    flex: 1,
    height: 52,
    backgroundColor: Palette.sandBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    textAlign: 'center',
    fontFamily: Typography.serifFontFamily,
    fontSize: 22,
    fontWeight: '900',
    color: Palette.charcoal,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  otpBoxFilled: {
    borderColor: Palette.terracotta,
    backgroundColor: Palette.white,
  },
  demoHelperPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.mustardLight,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 6,
    marginBottom: 16,
  },
  demoHelperText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '700',
    color: Palette.mustardDark,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Palette.surfaceBorder,
  },
  dividerText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '800',
    color: Palette.charcoalSubtle,
    letterSpacing: 0.5,
  },
  quickDemoBtn: {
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
  quickDemoBtnText: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  trustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trustText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  trustDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Palette.charcoalSubtle,
  },
});
