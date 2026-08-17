import React, { createContext, useContext, useState, useMemo } from 'react';
import {
  Store,
  Product,
  Order,
  CartItem,
  LocationItem,
  Offer,
  NotificationItem,
  OrderStatus,
} from '@/types';
import { STORES } from '@/data/stores';
import { PRODUCTS } from '@/data/products';
import { LOCATIONS } from '@/data/locations';
import { INITIAL_ORDERS } from '@/data/orders';
import { NOTIFICATIONS } from '@/data/notifications';

interface AppContextType {
  // Cart State
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  getItemQuantity: (productId: string) => number;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;
  cartStore: Store | null;
  freeDeliveryRemaining: number;

  // Location State
  currentLocation: LocationItem;
  setCurrentLocation: (loc: LocationItem) => void;

  // Stores State
  stores: Store[];
  toggleStoreStatus: (storeId: string) => void;

  // Products & Vendor Catalog State
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (productId: string, data: Partial<Product>) => void;
  deleteProduct: (productId: string) => void;
  updateProductStock: (productId: string, inStock: boolean, stockCount?: number) => void;

  // Wishlist State
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Orders State
  orders: Order[];
  createOrder: (data: {
    address: string;
    paymentMethod: 'cod' | 'upi' | 'card';
    instructions?: string;
  }) => Order;
  advanceOrderStatus: (orderId: string, nextStatus?: OrderStatus) => void;
  reorder: (orderId: string) => void;

  // Notifications State
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  unreadNotificationCount: number;

  // User Role Switcher
  userRole: 'customer' | 'vendor';
  setUserRole: (role: 'customer' | 'vendor') => void;

  // Search History
  recentSearches: string[];
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;

  // Coupon State
  appliedCoupon: Offer | null;
  applyCoupon: (coupon: Offer | null) => void;
  couponDiscount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Cart
  const [cart, setCart] = useState<CartItem[]>([
    {
      product: PRODUCTS[0], // Gobindobhog Rice
      quantity: 1,
    },
    {
      product: PRODUCTS[2], // Mother Dairy Milk
      quantity: 2,
    },
    {
      product: PRODUCTS[4], // Farm Eggs
      quantity: 1,
    },
  ]);

  // 2. Location
  const [currentLocation, setCurrentLocation] = useState<LocationItem>(LOCATIONS[0]);

  // 3. Stores
  const [stores, setStores] = useState<Store[]>(STORES);

  // 4. Products
  const [products, setProducts] = useState<Product[]>(PRODUCTS);

  // 5. Wishlist
  const [wishlist, setWishlist] = useState<string[]>([
    'prod-rice-gobindo',
    'prod-ghee-jharna',
    'prod-lemon-gondhoraj',
    'prod-mishti-doi',
  ]);

  // 6. Orders
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);

  // 7. Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(NOTIFICATIONS);

  // 8. User Persona / Role
  const [userRole, setUserRole] = useState<'customer' | 'vendor'>('customer');

  // 9. Recent Searches
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Milk',
    'Gobindobhog Rice',
    'Eggs',
    'Mustard Oil',
  ]);

  // 10. Coupons
  const [appliedCoupon, setAppliedCoupon] = useState<Offer | null>(null);

  // Cart Calculations
  const cartStore = useMemo(() => {
    if (cart.length === 0) return null;
    const storeId = cart[0].product.storeId;
    return stores.find((s) => s.id === storeId) || stores[0];
  }, [cart, stores]);

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  const cartItemCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountType === 'flat') {
      return 100;
    }
    if (appliedCoupon.discountType === 'percentage') {
      return Math.round((cartTotal * 10) / 100);
    }
    return 0;
  }, [appliedCoupon, cartTotal]);

  const freeDeliveryRemaining = useMemo(() => {
    const threshold = cartStore?.freeDeliveryAbove || 399;
    return Math.max(0, threshold - cartTotal);
  }, [cartStore, cartTotal]);

  // Cart Actions
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      // If adding from a different store, we group or replace to maintain single-store delivery clarity
      const isFromDifferentStore = prev.length > 0 && prev[0].product.storeId !== product.storeId;
      const baseCart = isFromDifferentStore ? [] : [...prev];

      const existingIndex = baseCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...baseCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      } else {
        return [...baseCart, { product, quantity }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const getItemQuantity = (productId: string) => {
    const item = cart.find((i) => i.product.id === productId);
    return item ? item.quantity : 0;
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Actions
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  // Store Status Toggle
  const toggleStoreStatus = (storeId: string) => {
    setStores((prev) =>
      prev.map((s) => (s.id === storeId ? { ...s, isOpen: !s.isOpen } : s))
    );
  };

  // Product Add / Update
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: `prod-custom-${Date.now()}`,
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (productId: string, data: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...data } : p))
    );
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const updateProductStock = (productId: string, inStock: boolean, stockCount?: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? {
              ...p,
              inStock,
              stockCount: stockCount !== undefined ? stockCount : p.stockCount,
            }
          : p
      )
    );
  };

  // Orders Actions
  const createOrder = (data: {
    address: string;
    paymentMethod: 'cod' | 'upi' | 'card';
    instructions?: string;
  }): Order => {
    const currentStore = cartStore || stores[0];
    const subtotal = cartTotal;
    const deliveryFee = freeDeliveryRemaining === 0 ? 0 : currentStore.deliveryFee;
    const total = subtotal + deliveryFee - couponDiscount;

    const orderNumber = `KL${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: `order-${orderNumber.toLowerCase()}`,
      orderNumber,
      storeId: currentStore.id,
      storeName: currentStore.name,
      storeAvatar: currentStore.avatarUrl,
      storePhone: currentStore.phone,
      customerName: 'Prosenjit Hazra',
      customerPhone: '+91 98765 43210',
      customerAddress: data.address,
      neighbourhood: currentLocation.name,
      items: [...cart],
      subtotal,
      deliveryFee,
      discount: couponDiscount,
      total,
      status: 'placed',
      paymentMethod: data.paymentMethod,
      estimatedDeliveryTime: '25–35 min',
      createdAt: 'Just now',
      deliveryPartnerName: 'Raju Mondal (Paara Courier)',
      deliveryPartnerPhone: '+91 98308 19283',
      timeline: [
        {
          step: 'Order Placed',
          bengaliStep: 'অর্ডার নিশ্চিত হয়েছে',
          time: 'Just now',
          done: true,
          active: false,
          desc: `We received your order #${orderNumber} and sent it to ${currentStore.ownerName}.`,
        },
        {
          step: 'Store Accepted',
          bengaliStep: 'দোকানদার স্বীকার করেছেন',
          time: 'Pending',
          done: false,
          active: true,
          desc: `${currentStore.name} is confirming stock availability.`,
        },
        {
          step: 'Preparing Your Order',
          bengaliStep: 'অর্ডার প্রস্তুত হচ্ছে',
          time: 'Pending',
          done: false,
          active: false,
          desc: 'Shopkeeper is packing your items in fresh cloth bags.',
        },
        {
          step: 'Ready for Pickup',
          bengaliStep: 'পিকআপের জন্য প্রস্তুত',
          time: 'Pending',
          done: false,
          active: false,
          desc: 'Awaiting local rider pickup.',
        },
        {
          step: 'Out for Delivery',
          bengaliStep: 'ডেলিভারির জন্য বের হয়েছে',
          time: 'Pending',
          done: false,
          active: false,
          desc: 'Rider is on route to your neighbourhood.',
        },
        {
          step: 'Delivered',
          bengaliStep: 'ডেলিভারি সম্পন্ন',
          time: 'Pending',
          done: false,
          active: false,
          desc: 'Handed over at your doorstep.',
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();

    // Add a notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `Order #${orderNumber} Confirmed! 🛍️`,
      message: `Your order from ${currentStore.name} has been placed. Estimated delivery in 25-35 min.`,
      timeAgo: 'Just now',
      type: 'order',
      read: false,
      orderId: newOrder.id,
      iconName: 'CheckCircle2',
    };
    setNotifications((prev) => [newNotif, ...prev]);

    return newOrder;
  };

  const advanceOrderStatus = (orderId: string, nextStatus?: OrderStatus) => {
    const statusOrder: OrderStatus[] = [
      'placed',
      'accepted',
      'packing',
      'ready',
      'out_for_delivery',
      'delivered',
    ];

    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;

        let targetStatus: OrderStatus;
        if (nextStatus) {
          targetStatus = nextStatus;
        } else {
          const currentIndex = statusOrder.indexOf(order.status);
          const nextIndex = Math.min(currentIndex + 1, statusOrder.length - 1);
          targetStatus = statusOrder[nextIndex];
        }

        const targetIndex = statusOrder.indexOf(targetStatus);

        const updatedTimeline = order.timeline.map((step, idx) => {
          if (idx < targetIndex) {
            return { ...step, done: true, active: false };
          } else if (idx === targetIndex) {
            return { ...step, done: targetStatus === 'delivered', active: targetStatus !== 'delivered', time: 'Just now' };
          } else {
            return { ...step, done: false, active: false };
          }
        });

        return {
          ...order,
          status: targetStatus,
          timeline: updatedTimeline,
        };
      })
    );
  };

  const reorder = (orderId: string) => {
    const targetOrder = orders.find((o) => o.id === orderId);
    if (!targetOrder) return;
    setCart(targetOrder.items);
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadNotificationCount = useMemo(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  // Search History
  const addRecentSearch = (term: string) => {
    if (!term.trim()) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== term.toLowerCase());
      return [term, ...filtered].slice(0, 8);
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  // Coupon
  const applyCoupon = (coupon: Offer | null) => {
    setAppliedCoupon(coupon);
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        getItemQuantity,
        clearCart,
        cartTotal,
        cartItemCount,
        cartStore,
        freeDeliveryRemaining,
        currentLocation,
        setCurrentLocation,
        stores,
        toggleStoreStatus,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        updateProductStock,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        createOrder,
        advanceOrderStatus,
        reorder,
        notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        unreadNotificationCount,
        userRole,
        setUserRole,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        appliedCoupon,
        applyCoupon,
        couponDiscount,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
