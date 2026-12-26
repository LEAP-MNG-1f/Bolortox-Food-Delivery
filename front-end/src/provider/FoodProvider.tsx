"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { FoodType } from "@/data/mockFoodData";

export type CartItem = {
  food: FoodType;
  quantity: number;
};

export type OrderDetails = {
  customerName: string;
  phoneNumber: string;
  address: string;
};

export type PlacedOrder = OrderDetails & {
  orderNumber: string;
  items: CartItem[];
  totalPrice: number;
  createdAt: string;
};

type FoodCartContextValue = {
  cart: CartItem[];
  itemCount: number;
  totalPrice: number;
  addItem: (food: FoodType, quantity?: number) => void;
  updateQuantity: (foodId: string, quantity: number) => void;
  removeItem: (foodId: string) => void;
  placeOrder: (details: OrderDetails) => PlacedOrder;
};

export const FoodContext = createContext<FoodCartContextValue | null>(null);

export function FoodProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const savedCart = window.localStorage.getItem("food-delivery-cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart) as CartItem[]);
      } catch (error) {
        console.error("Could not restore the saved cart.", error);
      }
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isReady) {
      window.localStorage.setItem("food-delivery-cart", JSON.stringify(cart));
    }
  }, [cart, isReady]);

  const addItem = useCallback((food: FoodType, quantity = 1) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.food._id === food._id);
      if (existingItem) {
        return currentCart.map((item) =>
          item.food._id === food._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...currentCart, { food, quantity }];
    });
  }, []);

  const removeItem = useCallback((foodId: string) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.food._id !== foodId)
    );
  }, []);

  const updateQuantity = useCallback(
    (foodId: string, quantity: number) => {
      if (quantity < 1) {
        removeItem(foodId);
        return;
      }
      setCart((currentCart) =>
        currentCart.map((item) =>
          item.food._id === foodId ? { ...item, quantity } : item
        )
      );
    },
    [removeItem]
  );

  const placeOrder = useCallback(
    (details: OrderDetails) => {
      if (cart.length === 0) {
        throw new Error("Add at least one item before placing an order.");
      }

      const order: PlacedOrder = {
        ...details,
        orderNumber: `FD-${Date.now()}`,
        items: cart,
        totalPrice: cart.reduce(
          (total, item) => total + item.food.price * item.quantity,
          0
        ),
        createdAt: new Date().toISOString(),
      };
      const savedOrders = window.localStorage.getItem("food-delivery-orders");
      const orders = savedOrders ? JSON.parse(savedOrders) : [];
      window.localStorage.setItem(
        "food-delivery-orders",
        JSON.stringify([order, ...orders])
      );
      setCart([]);
      return order;
    },
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      itemCount: cart.reduce((count, item) => count + item.quantity, 0),
      totalPrice: cart.reduce(
        (total, item) => total + item.food.price * item.quantity,
        0
      ),
      addItem,
      updateQuantity,
      removeItem,
      placeOrder,
    }),
    [addItem, cart, placeOrder, removeItem, updateQuantity]
  );

  return <FoodContext.Provider value={value}>{children}</FoodContext.Provider>;
}

export function useFoodCart() {
  const context = useContext(FoodContext);
  if (!context) {
    throw new Error("useFoodCart must be used within a FoodProvider.");
  }
  return context;
}
