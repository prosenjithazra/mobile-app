import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { Home, Store, Search, ShoppingBag, User } from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { FloatingCartBar } from '@/components/cart/FloatingCartBar';
import { useApp } from '@/context/AppContext';

export default function TabLayout() {
  const router = useRouter();
  const { orders } = useApp();

  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'delivered' && o.status !== 'cancelled'
  ).length;

  return (
    <View style={{ flex: 1, backgroundColor: Palette.ivoryBg }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: Palette.terracotta,
          tabBarInactiveTintColor: Palette.charcoalSubtle,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabBarLabel,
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
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#EFEAE1',
    height: Platform.select({ ios: 82, android: 68, default: 68 }),
    paddingBottom: Platform.select({ ios: 24, android: 10, default: 10 }),
    paddingTop: 8,
    ...Shadows.soft,
  },
  tabBarLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '700',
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
