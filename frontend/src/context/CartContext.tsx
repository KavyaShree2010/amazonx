'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '@/types';
import {
  addCartItem,
  clearCartApi,
  getCart,
  removeCartItem,
  searchProducts,
  toProduct,
  updateCartItemQuantity,
} from '@/lib/api';
import { useUser } from './UserContext';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { user } = useUser();

  useEffect(() => {
    const saved = localStorage.getItem('amazonx_cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    const sync = async () => {
      if (!user) return;

      const remote = await getCart(user.id);
      const products = await searchProducts();
      if (!remote || !products) return;

      const byId = new Map(products.map((p) => [String(p.id), toProduct(p)]));
      const remoteMapped: CartItem[] = remote
        .map((item) => {
          const product = byId.get(String(item.productId));
          if (!product) return null;
          return { product, quantity: item.quantity };
        })
        .filter((item): item is CartItem => item !== null);

      const localById = new Map(cart.map((item) => [item.product.id, item]));
      const remoteById = new Map(remoteMapped.map((item) => [item.product.id, item]));

      // Merge local guest cart into account cart so users can continue checkout seamlessly after sign-in.
      for (const [productId, localItem] of localById.entries()) {
        const remoteItem = remoteById.get(productId);

        if (!remoteItem) {
          await addCartItem(user.id, productId, localItem.quantity);
          remoteById.set(productId, localItem);
          continue;
        }

        if (localItem.quantity > remoteItem.quantity) {
          await updateCartItemQuantity(user.id, productId, localItem.quantity);
          remoteById.set(productId, { ...remoteItem, quantity: localItem.quantity });
        }
      }

      const merged = Array.from(remoteById.values());

      setCart(merged);
      localStorage.setItem('amazonx_cart', JSON.stringify(merged));
    };

    sync();
    // Intentionally depend on user only: this sync should run once per auth transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    localStorage.setItem('amazonx_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    if (user) {
      addCartItem(user.id, product.id, 1);
    }
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => 
      prev.map(item => item.product.id === productId ? { ...item, quantity } : item)
    );

    if (user) {
      updateCartItemQuantity(user.id, productId, quantity);
    }
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter(item => item.product.id !== productId));
    if (user) {
      removeCartItem(user.id, productId);
    }
  };

  const clearCart = () => {
    setCart([]);
    if (user) {
      clearCartApi(user.id);
    }
  };
  
  const getTotalItems = () => cart.reduce((total, item) => total + item.quantity, 0);
  const getTotalPrice = () => cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, getTotalItems, getTotalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};