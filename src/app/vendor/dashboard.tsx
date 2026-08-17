import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Store,
  Package,
  TrendingUp,
  PlusCircle,
  Clock,
  ArrowRight,
  ShoppingBag,
  User,
  CheckCircle,
  AlertCircle,
  Sparkles,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { MetricCard } from '@/components/vendor/MetricCard';
import { VendorOrderCard } from '@/components/vendor/VendorOrderCard';

export default function VendorDashboard() {
  const router = useRouter();
  const { stores, toggleStoreStatus, orders, setUserRole } = useApp();

  const currentStore = stores[0]; // Maa Durga Stores

  const pendingOrders = orders.filter(
    (o) => o.status !== 'delivered' && o.status !== 'cancelled'
  );

  const completedOrders = orders.filter((o) => o.status === 'delivered');

  const handleSwitchToCustomer = () => {
    setUserRole('customer');
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.greetingText}>Good Morning 👋</Text>
          <Text style={styles.storeNameTitle}>{currentStore.name}</Text>
          <Text style={styles.storeLocationText}>📍 Action Area 1, New Town • {currentStore.bengaliName}</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleSwitchToCustomer}
          style={styles.switchModeBtn}>
          <ShoppingBag size={13} color={Palette.white} />
          <Text style={styles.switchModeText}>Customer Mode</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Store Live Status Switch Card */}
        <View style={[styles.storeStatusCard, Shadows.soft]}>
          <View style={styles.statusLeft}>
            <View
              style={[
                styles.statusDotLarge,
                { backgroundColor: currentStore.isOpen ? Palette.success : Palette.danger },
              ]}
            />
            <View style={styles.statusTextCol}>
              <Text style={styles.statusHeading} numberOfLines={1}>
                Store is {currentStore.isOpen ? 'OPEN & Taking Orders' : 'CLOSED'}
              </Text>
              <Text style={styles.statusSub} numberOfLines={1}>
                {currentStore.isOpen
                  ? 'Neighbourhood customers can order directly'
                  : 'Orders paused. Toggle to start accepting'}
              </Text>
            </View>
          </View>

          <Switch
            value={currentStore.isOpen}
            onValueChange={() => toggleStoreStatus(currentStore.id)}
            trackColor={{ false: '#E5E7EB', true: '#DCFCE7' }}
            thumbColor={currentStore.isOpen ? Palette.success : '#9CA3AF'}
          />
        </View>

        {/* Analytics 4-Grid Metrics */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricsRow}>
            <MetricCard
              title="Today's Sales"
              value="₹18,450"
              subtitle="+14% vs yesterday"
              trend="↑ 14%"
              variant="terracotta"
              icon={<TrendingUp size={18} color={Palette.terracotta} />}
            />
            <MetricCard
              title="Total Orders"
              value={42 + orders.length - 5}
              subtitle="Target: 50 orders"
              variant="neutral"
              icon={<Package size={18} color={Palette.charcoal} />}
            />
          </View>

          <View style={styles.metricsRow}>
            <MetricCard
              title="Pending Action"
              value={pendingOrders.length}
              subtitle="Action required"
              variant="mustard"
              icon={<AlertCircle size={18} color={Palette.mustardDark} />}
            />
            <MetricCard
              title="Completed"
              value={34 + completedOrders.length - 3}
              subtitle="100% on time"
              variant="sage"
              icon={<CheckCircle size={18} color={Palette.sage} />}
            />
          </View>
        </View>

        {/* Quick Action Navigation Grid */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Shopkeeper Quick Hub</Text>
          <View style={styles.actionTilesRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.push('/vendor/orders')}
              style={[styles.actionTile, Shadows.soft]}>
              <View style={[styles.tileIconBox, { backgroundColor: Palette.terracottaLight }]}>
                <Package size={20} color={Palette.terracotta} />
              </View>
              <Text style={styles.tileTitle}>Live Orders</Text>
              <Text style={styles.tileBadge}>{pendingOrders.length} Active</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.push('/vendor/products')}
              style={[styles.actionTile, Shadows.soft]}>
              <View style={[styles.tileIconBox, { backgroundColor: Palette.mustardLight }]}>
                <Store size={20} color={Palette.mustardDark} />
              </View>
              <Text style={styles.tileTitle}>My Products</Text>
              <Text style={styles.tileBadge}>Inventory</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.push('/vendor/add-product')}
              style={[styles.actionTile, Shadows.soft]}>
              <View style={[styles.tileIconBox, { backgroundColor: Palette.sageLight }]}>
                <PlusCircle size={20} color={Palette.sage} />
              </View>
              <Text style={styles.tileTitle}>Add Product</Text>
              <Text style={styles.tileBadge}>New Item</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.push('/vendor/analytics')}
              style={[styles.actionTile, Shadows.soft]}>
              <View style={[styles.tileIconBox, { backgroundColor: '#EDE9FE' }]}>
                <TrendingUp size={20} color="#7C3AED" />
              </View>
              <Text style={styles.tileTitle}>Analytics</Text>
              <Text style={styles.tileBadge}>Revenue</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Pending Orders Live Queue */}
        <View style={styles.ordersSection}>
          <View style={styles.ordersSectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Incoming Order Queue</Text>
              <Text style={styles.sectionSub}>Manage packing & rider handovers</Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push('/vendor/orders')}
              style={styles.viewAllOrdersBtn}>
              <Text style={styles.viewAllOrdersText}>All Orders</Text>
              <ArrowRight size={13} color={Palette.terracotta} />
            </TouchableOpacity>
          </View>

          {pendingOrders.slice(0, 2).map((order) => (
            <VendorOrderCard key={order.id} order={order} />
          ))}
        </View>

        {/* Store Profile Quick Link */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push('/vendor/profile')}
          style={[styles.storeProfileTile, Shadows.soft]}>
          <Image source={{ uri: currentStore.avatarUrl }} style={styles.storeProfileImg} />
          <View style={styles.storeProfileTextCol}>
            <Text style={styles.storeProfileTitle}>Store Operating Profile</Text>
            <Text style={styles.storeProfileSub}>
              Hours: 7:00 AM – 10:30 PM • 3.5 km radius
            </Text>
          </View>
          <ArrowRight size={16} color={Palette.charcoalMuted} />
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
  headerLeft: {
    flex: 1,
  },
  greetingText: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
    fontWeight: '700',
  },
  storeNameTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  storeLocationText: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  switchModeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.charcoal,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 5,
  },
  switchModeText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 11.5,
    fontWeight: '700',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  storeStatusCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 14,
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    paddingRight: 10,
  },
  statusTextCol: {
    flex: 1,
  },
  statusDotLarge: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  statusHeading: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  statusSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  metricsGrid: {
    gap: 10,
    marginBottom: 16,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickActionsSection: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 10,
  },
  sectionSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  actionTilesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionTile: {
    flex: 1,
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  tileIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  tileTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '700',
    color: Palette.charcoal,
    textAlign: 'center',
  },
  tileBadge: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: Palette.charcoalMuted,
    marginTop: 2,
  },
  ordersSection: {
    marginBottom: 16,
  },
  ordersSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  viewAllOrdersBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  viewAllOrdersText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '700',
    color: Palette.terracotta,
  },
  storeProfileTile: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 12,
  },
  storeProfileImg: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  storeProfileTextCol: {
    flex: 1,
  },
  storeProfileTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 14.5,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  storeProfileSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 2,
  },
});
