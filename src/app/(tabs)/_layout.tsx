import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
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
  const bottomInset = insets.bottom;

  const bottomPadding = isIOS
    ? (bottomInset > 0 ? bottomInset : 24)
    : (bottomInset > 0 ? bottomInset + 4 : 8);

  const tabBarHeight = isIOS
    ? (bottomInset > 0 ? 56 + bottomInset : 82)
    : (bottomInset > 0 ? 56 + bottomInset + 4 : 66);

  return (
    <View style={{ flex: 1, backgroundColor: Palette.ivoryBg }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarLabelPosition: 'below-icon',
          tabBarActiveTintColor: Palette.terracotta,
          tabBarInactiveTintColor: Palette.charcoalSubtle,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderColor: '#EFEAE1',
            height: tabBarHeight,
            paddingTop: 6,
            paddingBottom: bottomPadding,
            paddingHorizontal: 14,
            ...Shadows.soft,
          },
          tabBarItemStyle: {
            paddingHorizontal: 2,
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Home</Text>
            ),
            tabBarIcon: ({ color, focused }) => (
              <Home size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="stores"
          options={{
            title: 'Stores',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Stores</Text>
            ),
            tabBarIcon: ({ color, focused }) => (
              <Store size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: 'Search',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Search</Text>
            ),
            tabBarIcon: ({ color, focused }) => (
              <Search size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="orders"
          options={{
            title: 'Orders',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Orders</Text>
            ),
            tabBarBadge: activeOrdersCount > 0 ? activeOrdersCount : undefined,
            tabBarBadgeStyle: styles.badgeStyle,
            tabBarIcon: ({ color, focused }) => (
              <ShoppingBag size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Profile</Text>
            ),
            tabBarIcon: ({ color, focused }) => (
              <User size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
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
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 2,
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
