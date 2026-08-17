import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, Store, Search, ShoppingBag, User } from 'lucide-react-native';
import { Palette, Typography, Shadows } from '@/constants/theme';
import { FloatingCartBar } from '@/components/cart/FloatingCartBar';
import { useApp } from '@/context/AppContext';

export default function TabLayout() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { orders } = useApp();

  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'delivered' && o.status !== 'cancelled'
  ).length;

  const isIOS = Platform.OS === 'ios';
  const isWeb = Platform.OS === 'web';
  const bottomInset = insets.bottom;

  const bottomPadding = isIOS
    ? (bottomInset > 0 ? bottomInset : 26)
    : isWeb
    ? 20
    : (bottomInset > 0 ? bottomInset + 8 : 18);

  const tabBarHeight = isIOS
    ? (bottomInset > 0 ? 56 + bottomInset : 86)
    : isWeb
    ? 78
    : (bottomInset > 0 ? 58 + bottomInset + 8 : 76);

  return (
    <View style={{ flex: 1, backgroundColor: Palette.ivoryBg }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: Palette.terracotta,
          tabBarInactiveTintColor: Palette.charcoalSubtle,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderColor: '#EFEAE1',
            height: tabBarHeight,
            paddingTop: 8,
            paddingBottom: bottomPadding,
            ...Shadows.soft,
          },
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarIconStyle: styles.tabBarIcon,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, focused }) => (
              <Home size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="stores"
          options={{
            title: 'Stores',
            tabBarIcon: ({ color, focused }) => (
              <Store size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: 'Search',
            tabBarIcon: ({ color, focused }) => (
              <Search size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="orders"
          options={{
            title: 'Orders',
            tabBarBadge: activeOrdersCount > 0 ? activeOrdersCount : undefined,
            tabBarBadgeStyle: styles.badgeStyle,
            tabBarIcon: ({ color, focused }) => (
              <ShoppingBag size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, focused }) => (
              <User size={22} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
      </Tabs>

      {/* Global Floating Cart Bar on tabs */}
      <FloatingCartBar onPress={() => router.push('/cart')} />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBarIcon: {
    marginTop: 2,
  },
  tabBarLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 3,
    marginBottom: 4,
  },
  badgeStyle: {
    backgroundColor: Palette.terracotta,
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '800',
    color: Palette.white,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
  },
});
