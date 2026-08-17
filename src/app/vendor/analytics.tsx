import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  TrendingUp,
  Package,
  Users,
  CreditCard,
  ShoppingBag,
  Sparkles,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { MetricCard } from '@/components/vendor/MetricCard';

export default function VendorAnalyticsScreen() {
  const router = useRouter();

  const weeklySales = [
    { day: 'Mon', amount: 14200, height: '60%' },
    { day: 'Tue', amount: 16100, height: '70%' },
    { day: 'Wed', amount: 15400, height: '65%' },
    { day: 'Thu', amount: 17800, height: '78%' },
    { day: 'Fri', amount: 19500, height: '88%' },
    { day: 'Sat', amount: 24200, height: '100%' },
    { day: 'Sun (Today)', amount: 18450, height: '82%' },
  ];

  const topProducts = [
    { name: 'Gobindobhog Rice 1kg', sold: '64 packs', revenue: '₹8,640', percent: '88%' },
    { name: 'Fortune Mustard Oil 1L', sold: '52 bottles', revenue: '₹7,696', percent: '75%' },
    { name: 'Mother Dairy Milk 500ml', sold: '140 pouches', revenue: '₹3,780', percent: '62%' },
    { name: 'Farm Brown Eggs (Tray of 6)', sold: '48 trays', revenue: '₹2,304', percent: '45%' },
    { name: 'Jharna Ghee 500g', sold: '18 jars', revenue: '₹7,110', percent: '40%' },
  ];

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
          <Text style={styles.headerTitle}>Store Analytics</Text>
          <Text style={styles.headerSubtitle}>Maa Durga Stores • New Town</Text>
        </View>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Core Metrics Grid */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricsRow}>
            <MetricCard
              title="Today's Revenue"
              value="₹18,450"
              subtitle="+14% vs last Sunday"
              trend="↑ 14%"
              variant="terracotta"
              icon={<TrendingUp size={18} color={Palette.terracotta} />}
            />
            <MetricCard
              title="Total Orders"
              value="42"
              subtitle="Avg 5.2 items/order"
              variant="neutral"
              icon={<Package size={18} color={Palette.charcoal} />}
            />
          </View>

          <View style={styles.metricsRow}>
            <MetricCard
              title="Avg Order Value (AOV)"
              value="₹438"
              subtitle="Healthy basket size"
              variant="mustard"
              icon={<CreditCard size={18} color={Palette.mustardDark} />}
            />
            <MetricCard
              title="Repeat Customers"
              value="78%"
              subtitle="New Town Paara residents"
              variant="sage"
              icon={<Users size={18} color={Palette.sage} />}
            />
          </View>
        </View>

        {/* Weekly Revenue Bar Chart */}
        <View style={[styles.chartCard, Shadows.soft]}>
          <View style={styles.chartHeader}>
            <View>
              <Text style={styles.chartTitle}>Weekly Revenue (Last 7 Days)</Text>
              <Text style={styles.chartSubtitle}>Total: ₹1,25,650 • Peak on Saturday</Text>
            </View>
            <View style={styles.chartBadge}>
              <Sparkles size={11} color={Palette.sageDark} />
              <Text style={styles.chartBadgeText}>+18% MoM</Text>
            </View>
          </View>

          {/* Bar Visualization */}
          <View style={styles.barsContainer}>
            {weeklySales.map((item, index) => {
              const isToday = index === weeklySales.length - 1;

              return (
                <View key={item.day} style={styles.barColumn}>
                  <Text style={styles.barAmountText}>₹{(item.amount / 1000).toFixed(1)}k</Text>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        { height: item.height as any },
                        isToday ? styles.barFillToday : styles.barFillRegular,
                      ]}
                    />
                  </View>
                  <Text style={[styles.dayLabel, isToday && styles.dayLabelToday]}>
                    {item.day.split(' ')[0]}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Top Selling Products */}
        <View style={[styles.topProductsCard, Shadows.soft]}>
          <Text style={styles.chartTitle}>Top Selling Items</Text>
          <Text style={styles.chartSubtitle}>Based on order volume this week</Text>

          <View style={styles.topProductsList}>
            {topProducts.map((p, idx) => (
              <View key={idx} style={styles.productPerfRow}>
                <View style={styles.perfRankBox}>
                  <Text style={styles.perfRankText}>#{idx + 1}</Text>
                </View>
                <View style={styles.perfInfoCol}>
                  <View style={styles.perfNameRow}>
                    <Text style={styles.perfNameText}>{p.name}</Text>
                    <Text style={styles.perfRevenueText}>{p.revenue}</Text>
                  </View>
                  <View style={styles.perfProgressTrack}>
                    <View
                      style={[
                        styles.perfProgressFill,
                        { width: p.percent as any },
                        idx === 0 && { backgroundColor: Palette.terracotta },
                      ]}
                    />
                  </View>
                  <Text style={styles.perfSoldText}>{p.sold} ordered</Text>
                </View>
              </View>
            ))}
          </View>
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
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  metricsGrid: {
    gap: 10,
    marginBottom: 16,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  chartCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  chartTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  chartSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 2,
  },
  chartBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 4,
  },
  chartBadgeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.sageDark,
  },
  barsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
    paddingTop: 10,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barAmountText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: Palette.charcoalMuted,
    marginBottom: 4,
  },
  barTrack: {
    width: 22,
    height: 90,
    backgroundColor: Palette.sandBg,
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 6,
  },
  barFillRegular: {
    backgroundColor: '#E5A88B',
  },
  barFillToday: {
    backgroundColor: Palette.terracotta,
  },
  dayLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
    marginTop: 6,
    fontWeight: '600',
  },
  dayLabelToday: {
    color: Palette.terracotta,
    fontWeight: '800',
  },
  topProductsCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  topProductsList: {
    marginTop: 14,
    gap: 12,
  },
  productPerfRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  perfRankBox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  perfRankText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.charcoalMuted,
  },
  perfInfoCol: {
    flex: 1,
  },
  perfNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  perfNameText: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  perfRevenueText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  perfProgressTrack: {
    height: 5,
    backgroundColor: Palette.sandBg,
    borderRadius: 3,
    marginVertical: 4,
    overflow: 'hidden',
  },
  perfProgressFill: {
    height: '100%',
    backgroundColor: Palette.mustard,
    borderRadius: 3,
  },
  perfSoldText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalSubtle,
  },
});
