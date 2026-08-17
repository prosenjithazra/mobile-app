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
  MapPin,
  Heart,
  Tag,
  Store,
  ChevronRight,
  ShieldCheck,
  Headphones,
  FileText,
  LogOut,
  Sparkles,
  ArrowRight,
  User,
  ShoppingBag,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { currentLocation, wishlist, orders, setUserRole, cartItemCount } = useApp();

  const handleSwitchToVendor = () => {
    setUserRole('vendor');
    router.push('/vendor/dashboard');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Account</Text>
        <Text style={styles.headerSubtitle}>আপনার প্রোফাইল ও সেটিংস</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 80 : 16 },
        ]}>
        {/* User Card */}
        <View style={[styles.userCard, Shadows.soft]}>
          <View style={styles.avatarBox}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
              }}
              style={styles.avatarImg}
            />
            <View style={styles.verifiedBadge}>
              <ShieldCheck size={11} color={Palette.white} />
            </View>
          </View>

          <View style={styles.userInfo}>
            <Text style={styles.userName}>Ananya Sengupta</Text>
            <Text style={styles.userPhone}>+91 98301 23456</Text>
            <View style={styles.locationChip}>
              <MapPin size={11} color={Palette.terracotta} />
              <Text style={styles.locationChipText} numberOfLines={1}>
                {currentLocation.name.split(',')[0]}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Stats Grid */}
        <View style={styles.statsGrid}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/orders')}
            style={[styles.statCard, Shadows.soft]}>
            <ShoppingBag size={18} color={Palette.terracotta} />
            <Text style={styles.statNumber}>{orders.length}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/wishlist')}
            style={[styles.statCard, Shadows.soft]}>
            <Heart size={18} color={Palette.terracotta} />
            <Text style={styles.statNumber}>{wishlist.length}</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/offers')}
            style={[styles.statCard, Shadows.soft]}>
            <Tag size={18} color={Palette.mustardDark} />
            <Text style={styles.statNumber}>10</Text>
            <Text style={styles.statLabel}>Coupons</Text>
          </TouchableOpacity>
        </View>

        {/* Switch to Shopkeeper Mode Banner */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleSwitchToVendor}
          style={[styles.vendorBanner, Shadows.card]}>
          <View style={styles.vendorBannerContent}>
            <View style={styles.vendorIconBox}>
              <Store size={22} color={Palette.white} />
            </View>
            <View style={styles.vendorTextCol}>
              <View style={styles.partnerPill}>
                <Sparkles size={10} color={Palette.mustardDark} />
                <Text style={styles.partnerText}>Shopkeeper Partner Mode</Text>
              </View>
              <Text style={styles.vendorTitle}>Switch to Vendor App 🏪</Text>
              <Text style={styles.vendorSubtitle}>
                Manage Maa Durga Stores inventory, live orders & daily sales.
              </Text>
            </View>
          </View>
          <View style={styles.vendorActionRow}>
            <Text style={styles.vendorActionText}>Open Vendor Dashboard</Text>
            <ArrowRight size={14} color={Palette.terracotta} strokeWidth={2.5} />
          </View>
        </TouchableOpacity>

        {/* Menu Items List */}
        <View style={[styles.menuCard, Shadows.soft]}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push('/location')}
            style={styles.menuItem}>
            <View style={styles.menuIconBox}>
              <MapPin size={16} color={Palette.charcoal} />
            </View>
            <View style={styles.menuItemTextCol}>
              <Text style={styles.menuItemTitle}>Saved Addresses</Text>
              <Text style={styles.menuItemSub}>Home, Office, Kolkata delivery spots</Text>
            </View>
            <ChevronRight size={16} color={Palette.charcoalSubtle} />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push('/wishlist')}
            style={styles.menuItem}>
            <View style={styles.menuIconBox}>
              <Heart size={16} color={Palette.charcoal} />
            </View>
            <View style={styles.menuItemTextCol}>
              <Text style={styles.menuItemTitle}>My Wishlist</Text>
              <Text style={styles.menuItemSub}>{wishlist.length} saved local staples</Text>
            </View>
            <ChevronRight size={16} color={Palette.charcoalSubtle} />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push('/offers')}
            style={styles.menuItem}>
            <View style={styles.menuIconBox}>
              <Tag size={16} color={Palette.charcoal} />
            </View>
            <View style={styles.menuItemTextCol}>
              <Text style={styles.menuItemTitle}>Offers & Discounts</Text>
              <Text style={styles.menuItemSub}>Paara cashback and weekly promo codes</Text>
            </View>
            <ChevronRight size={16} color={Palette.charcoalSubtle} />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              Alert.alert(
                'Paara Support',
                'Connecting to 24/7 Kolkata Paara Support team at support@paara.in...'
              )
            }
            style={styles.menuItem}>
            <View style={styles.menuIconBox}>
              <Headphones size={16} color={Palette.charcoal} />
            </View>
            <View style={styles.menuItemTextCol}>
              <Text style={styles.menuItemTitle}>Customer Support</Text>
              <Text style={styles.menuItemSub}>Help with orders & delivery questions</Text>
            </View>
            <ChevronRight size={16} color={Palette.charcoalSubtle} />
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.versionText}>Paara Kolkata v1.0.0 (Demo Prototype)</Text>
          <Text style={styles.craftedText}>Made with ❤️ for the neighbourhoods of Kolkata</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  headerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  headerSubtitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  userCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 14,
  },
  avatarBox: {
    position: 'relative',
  },
  avatarImg: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Palette.sage,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Palette.white,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  userPhone: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  locationChipText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 4,
  },
  statNumber: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 18,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  statLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    fontWeight: '600',
  },
  vendorBanner: {
    backgroundColor: '#1E1B18',
    borderRadius: Radius.card,
    padding: 16,
    marginBottom: 16,
  },
  vendorBannerContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  vendorIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vendorTextCol: {
    flex: 1,
  },
  partnerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(217, 119, 6, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    gap: 4,
    marginBottom: 4,
  },
  partnerText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    fontWeight: '800',
    color: '#FBBF24',
  },
  vendorTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '900',
    color: Palette.white,
  },
  vendorSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: '#C7C2BA',
    marginTop: 2,
    lineHeight: 16,
  },
  vendorActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Palette.white,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginTop: 14,
  },
  vendorActionText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '800',
    color: Palette.terracotta,
  },
  menuCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  menuIconBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemTextCol: {
    flex: 1,
  },
  menuItemTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 13.5,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  menuItemSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  menuDivider: {
    height: 1,
    backgroundColor: Palette.surfaceBorder,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
    gap: 4,
  },
  versionText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '700',
    color: Palette.charcoalSubtle,
  },
  craftedText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
  },
});
