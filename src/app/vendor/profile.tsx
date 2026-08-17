import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Store,
  MapPin,
  Clock,
  Truck,
  ShieldCheck,
  Phone,
  Edit2,
  ExternalLink,
  Tag,
  LogOut,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function VendorProfileScreen() {
  const router = useRouter();
  const { stores, setUserRole } = useApp();

  const currentStore = stores[0]; // Maa Durga Stores

  const handlePreviewOnCustomerApp = () => {
    setUserRole('customer');
    router.push(`/stores/${currentStore.id}`);
  };

  const handleLogout = () => {
    Alert.alert('Exit Merchant Portal', 'Are you sure you want to sign out from the seller portal?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {
          router.replace('/');
        },
      },
    ]);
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
          <Text style={styles.headerTitle}>Store Profile</Text>
          <Text style={styles.headerSubtitle}>দোকানের বিবরণ</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handlePreviewOnCustomerApp}
          style={styles.previewBtn}>
          <ExternalLink size={15} color={Palette.terracotta} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Banner and Avatar */}
        <View style={styles.storeVisualBox}>
          <Image source={{ uri: currentStore.bannerUrl }} style={styles.bannerImg} />
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: currentStore.avatarUrl }} style={styles.avatarImg} />
          </View>
        </View>

        {/* Store Title & Status */}
        <View style={[styles.profileCard, Shadows.soft]}>
          <View style={styles.titleRow}>
            <View>
              <Text style={styles.storeName}>{currentStore.name}</Text>
              <Text style={styles.bengaliName}>{currentStore.bengaliName}</Text>
            </View>

            <View
              style={[
                styles.statusBadge,
                currentStore.isOpen ? styles.statusOpen : styles.statusClosed,
              ]}>
              <Text
                style={[
                  styles.statusText,
                  { color: currentStore.isOpen ? Palette.success : Palette.danger },
                ]}>
                {currentStore.isOpen ? '🟢 Open for Orders' : '🔴 Closed'}
              </Text>
            </View>
          </View>

          <Text style={styles.ownerText}>
            Owned & Operated by <Text style={{ fontWeight: '800' }}>{currentStore.ownerName}</Text> • Est. {currentStore.establishedYear}
          </Text>

          <View style={styles.storyBox}>
            <Text style={styles.storyText}>"{currentStore.ownerStory}"</Text>
          </View>

          {/* Quick Details List */}
          <View style={styles.detailsList}>
            <View style={styles.detailRow}>
              <MapPin size={16} color={Palette.charcoalMuted} />
              <View style={styles.detailTextCol}>
                <Text style={styles.detailLabel}>Store Address</Text>
                <Text style={styles.detailValue}>{currentStore.address}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Clock size={16} color={Palette.charcoalMuted} />
              <View style={styles.detailTextCol}>
                <Text style={styles.detailLabel}>Operating Hours</Text>
                <Text style={styles.detailValue}>7:00 AM – 10:30 PM (Daily)</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Truck size={16} color={Palette.charcoalMuted} />
              <View style={styles.detailTextCol}>
                <Text style={styles.detailLabel}>Delivery Radius & Speed</Text>
                <Text style={styles.detailValue}>3.5 km radius • Average 25 min delivery</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <ShieldCheck size={16} color={Palette.charcoalMuted} />
              <View style={styles.detailTextCol}>
                <Text style={styles.detailLabel}>Minimum Order & Free Delivery</Text>
                <Text style={styles.detailValue}>
                  Min Order ₹{currentStore.minOrder} • Free above ₹{currentStore.freeDeliveryAbove}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Phone size={16} color={Palette.charcoalMuted} />
              <View style={styles.detailTextCol}>
                <Text style={styles.detailLabel}>Customer Contact Phone</Text>
                <Text style={styles.detailValue}>{currentStore.phone}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Categories Managed */}
        <View style={[styles.categoriesCard, Shadows.soft]}>
          <Text style={styles.categoriesTitle}>Categories Stocked</Text>
          <View style={styles.categoryPillsWrap}>
            {currentStore.categoryTags.map((tag, i) => (
              <View key={i} style={styles.catPill}>
                <Tag size={12} color={Palette.terracotta} />
                <Text style={styles.catPillText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handlePreviewOnCustomerApp}
            style={[styles.previewCustomerBtn, Shadows.soft]}>
            <ExternalLink size={16} color={Palette.white} />
            <Text style={styles.previewCustomerText}>Preview Store in Customer App</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleLogout}
            style={styles.logoutBtn}>
            <LogOut size={16} color={Palette.danger} />
            <Text style={styles.logoutText}>Exit Merchant Portal (Sign Out)</Text>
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
    fontSize: 11.5,
    color: Palette.charcoalMuted,
  },
  previewBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Palette.terracottaLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 48,
  },
  storeVisualBox: {
    height: 150,
    borderRadius: Radius.card,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 26,
  },
  bannerImg: {
    width: '100%',
    height: '100%',
  },
  avatarWrapper: {
    position: 'absolute',
    bottom: -18,
    left: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: Palette.white,
    overflow: 'hidden',
    ...Shadows.card,
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  profileCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 14,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  storeName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  bengaliName: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusOpen: {
    backgroundColor: Palette.sageLight,
  },
  statusClosed: {
    backgroundColor: Palette.dangerLight,
  },
  statusText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
  },
  ownerText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: Palette.charcoalMuted,
    marginTop: 4,
  },
  storyBox: {
    backgroundColor: Palette.sandLight,
    padding: 10,
    borderRadius: 10,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#EFE6D8',
  },
  storyText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    fontStyle: 'italic',
    lineHeight: 16,
  },
  detailsList: {
    gap: 12,
    marginTop: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  detailTextCol: {
    flex: 1,
  },
  detailLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
  },
  detailValue: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '600',
    color: Palette.charcoal,
    marginTop: 1,
  },
  categoriesCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 16,
  },
  categoriesTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 10,
  },
  categoryPillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.terracottaLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 5,
  },
  catPillText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.terracottaDark,
  },
  actionsContainer: {
    gap: 10,
  },
  previewCustomerBtn: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radius.button,
    gap: 8,
  },
  previewCustomerText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 14,
    fontWeight: '800',
  },
  logoutBtn: {
    backgroundColor: Palette.dangerLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: Radius.button,
    gap: 8,
  },
  logoutText: {
    fontFamily: Typography.fontFamily,
    color: Palette.danger,
    fontSize: 13.5,
    fontWeight: '800',
  },
});
