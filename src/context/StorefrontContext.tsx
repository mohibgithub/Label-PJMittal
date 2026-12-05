import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product } from '../data/kavraData';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  variantLabel: string;
  size: string;
  unitPriceInr: number;
  quantity: number;
}

interface StorefrontContextValue {
  cart: CartItem[];
  totalItems: number;
  subtotalInr: number;
  isMenuOpen: boolean;
  isCartOpen: boolean;
  isAccountOpen: boolean;
  quickViewProduct: Product | null;
  savedIds: string[];
  openMenu: () => void;
  closeMenu: () => void;
  openCart: () => void;
  closeCart: () => void;
  openAccount: () => void;
  closeAccount: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (item: Omit<CartItem, 'key' | 'quantity'>, openDrawer?: boolean) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  toggleSaved: (productId: string) => void;
  scrollToSection: (sectionId: string) => void;
}

const StorefrontContext = createContext<StorefrontContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'kavra_atelier_bag_v1';
const SAVED_STORAGE_KEY = 'kavra_atelier_saved_v1';

export const StorefrontProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : ['sculpted-tailored-blazer'];
    } catch {
      return ['sculpted-tailored-blazer'];
    }
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotalInr = cart.reduce((acc, item) => acc + item.unitPriceInr * item.quantity, 0);

  const openMenu = useCallback(() => {
    setIsCartOpen(false);
    setIsAccountOpen(false);
    setIsMenuOpen(true);
  }, []);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  const openCart = useCallback(() => {
    setIsMenuOpen(false);
    setIsAccountOpen(false);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openAccount = useCallback(() => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
    setIsAccountOpen(true);
  }, []);

  const closeAccount = useCallback(() => setIsAccountOpen(false), []);

  const openQuickView = useCallback((product: Product) => setQuickViewProduct(product), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  const addToCart = useCallback(
    (incoming: Omit<CartItem, 'key' | 'quantity'>, openDrawer = true) => {
      const key = `${incoming.productId}::${incoming.variantLabel}::${incoming.size}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { ...incoming, key, quantity: 1 }];
      });
      if (openDrawer) {
        setIsMenuOpen(false);
        setIsAccountOpen(false);
        setIsCartOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleSaved = useCallback((productId: string) => {
    setSavedIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
    setIsAccountOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <StorefrontContext.Provider
      value={{
        cart,
        totalItems,
        subtotalInr,
        isMenuOpen,
        isCartOpen,
        isAccountOpen,
        quickViewProduct,
        savedIds,
        openMenu,
        closeMenu,
        openCart,
        closeCart,
        openAccount,
        closeAccount,
        openQuickView,
        closeQuickView,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        toggleSaved,
        scrollToSection,
      }}
    >
      {children}
    </StorefrontContext.Provider>
  );
};

export const useStorefront = (): StorefrontContextValue => {
  const ctx = useContext(StorefrontContext);
  if (!ctx) {
    throw new Error('useStorefront must be used inside StorefrontProvider');
  }
  return ctx;
};
