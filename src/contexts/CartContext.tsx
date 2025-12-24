"use client";

import { useSession } from "@/lib/auth-client";
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export interface CartItem {
  id: string; // Format: "productId-colorId-sizeId"
  productId: number;
  productName: string;
  colorId: number;
  colorName: string;
  sizeId: number;
  sizeName: string;
  price: number; // Current price (salePrice if available, otherwise basePrice)
  basePrice: number; // Base/original price
  salePrice?: number | null; // Sale price (if on sale)
  quantity: number;
  image: string;
}


interface CartContextType {
  items: CartItem[];
  total: number;
  itemCount: number;
  isOpen: boolean;
  loadingItems: Record<string, boolean>;
  addItem: (item: CartItem) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

// Local storage key
const CART_STORAGE_KEY = "cart_items";

// Simple helper functions
const calculateTotal = (items: CartItem[]): number =>
  items.reduce((total, item) => total + item.price * item.quantity, 0);

const calculateItemCount = (items: CartItem[]): number =>
  items.reduce((count, item) => count + item.quantity, 0);

// Local storage helpers
const saveToLocalStorage = (items: CartItem[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }
};

const loadFromLocalStorage = (): CartItem[] => {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }
  return [];
};

const clearLocalStorage = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(CART_STORAGE_KEY);
  }
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { data: session } = useSession();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // 🚀 Buffering states
  const [loadingItems, setLoadingItems] = useState<Record<string, boolean>>({});
  const timeoutRefs = useRef<Record<string, NodeJS.Timeout>>({});

  // Derived values
  const total = calculateTotal(items);
  const itemCount = calculateItemCount(items);

  // Load cart on mount and session change
  useEffect(() => {
    if (session?.user) {
      const localItems = loadFromLocalStorage();
      if (localItems.length > 0) {
        // User just logged in with items in local storage
        transferLocalCartToDatabase(localItems);
      } else {
        // Just load from database
        loadCartFromDB();
      }
    } else {
      // Load from local storage for non-logged in users
      setItems(loadFromLocalStorage());
    }
  }, [session]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      Object.values(timeoutRefs.current).forEach((timeout) => {
        if (timeout) clearTimeout(timeout);
      });
    };
  }, []);

  // Database operations
  const loadCartFromDB = async () => {
    try {
      const response = await fetch("/api/cart");
      if (response.ok) {
        const data = await response.json();
        setItems(data.items || []);
      }
    } catch {
      // On error, fall back to local storage
      setItems(loadFromLocalStorage());
    }
  };

  const transferLocalCartToDatabase = async (localItems: CartItem[]) => {
    try {
      // Process each local item
      for (const item of localItems) {
        await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: item.productId,
            colorId: item.colorId,
            sizeId: item.sizeId,
            quantity: item.quantity,
          }),
        });
      }

      // Clear local storage after successful transfer
      clearLocalStorage();

      // Load the updated cart from database
      loadCartFromDB();
    } catch {
      // On error, fall back to loading from DB
      loadCartFromDB();
    }
  };

  // 🚀 Optimized API operations with debouncing
  const setItemLoading = (id: string, loading: boolean) => {
    setLoadingItems((prev) => ({ ...prev, [id]: loading }));
  };

  const debouncedApiCall = useCallback(
    (id: string, apiCall: () => Promise<void>, delay: number = 300) => {
      // Clear existing timeout
      if (timeoutRefs.current[id]) {
        clearTimeout(timeoutRefs.current[id]);
      }

      // Set loading state immediately
      setItemLoading(id, true);

      // Set new timeout for API call
      timeoutRefs.current[id] = setTimeout(async () => {
        try {
          await apiCall();
          await loadCartFromDB(); // Refresh cart after API call
        } finally {
          setItemLoading(id, false);
          delete timeoutRefs.current[id];
        }
      }, delay);
    },
    []
  );

  // Cart operations
  const addItem = async (item: CartItem) => {
    if (session?.user) {
      const apiCall = () =>
        fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: item.productId,
            colorId: item.colorId,
            sizeId: item.sizeId,
            quantity: item.quantity,
          }),
        }).then((res) => {
          if (!res.ok) throw new Error("Failed to add item");
        });

      debouncedApiCall(item.id, apiCall, 100); // Short delay for add
    } else {
      // For non-logged in users: update localStorage immediately
      const currentItems = loadFromLocalStorage();
      const existingIndex = currentItems.findIndex((i) => i.id === item.id);

      if (existingIndex >= 0) {
        currentItems[existingIndex].quantity += item.quantity;
      } else {
        currentItems.push(item);
      }

      saveToLocalStorage(currentItems);
      setItems(currentItems);
    }
  };

  const removeItem = async (id: string) => {
    if (session?.user) {
      const [productId, colorId, sizeId] = id.split("-").map(Number);
      const apiCall = () =>
        fetch("/api/cart", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId, colorId, sizeId }),
        }).then((res) => {
          if (!res.ok) throw new Error("Failed to remove item");
        });

      debouncedApiCall(id, apiCall, 100); // Short delay for remove
    } else {
      // For non-logged in users: update localStorage immediately
      const currentItems = loadFromLocalStorage();
      const updatedItems = currentItems.filter((item) => item.id !== id);
      saveToLocalStorage(updatedItems);
      setItems(updatedItems);
    }
  };

  const updateQuantity = async (id: string, quantity: number) => {
    if (session?.user) {
      const [productId, colorId, sizeId] = id.split("-").map(Number);

      const apiCall = () => {
        if (quantity <= 0) {
          return fetch("/api/cart", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId, colorId, sizeId }),
          });
        } else {
          return fetch("/api/cart", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              productId,
              colorId,
              sizeId,
              quantity,
              replace: true,
            }),
          });
        }
      };

      debouncedApiCall(
        id,
        () =>
          apiCall().then((res) => {
            if (!res.ok) throw new Error("Failed to update quantity");
          }),
        300
      ); // Longer delay for quantity updates
    } else {
      // For non-logged in users: update localStorage immediately
      const currentItems = loadFromLocalStorage();

      if (quantity <= 0) {
        const updatedItems = currentItems.filter((item) => item.id !== id);
        saveToLocalStorage(updatedItems);
        setItems(updatedItems);
      } else {
        const updatedItems = currentItems.map((item) =>
          item.id === id ? { ...item, quantity } : item
        );
        saveToLocalStorage(updatedItems);
        setItems(updatedItems);
      }
    }
  };

  const clearCart = async () => {
    if (session?.user) {
      try {
        const response = await fetch("/api/cart", { method: "DELETE" });

        if (response.ok) {
          setItems([]);
        }
      } catch {
        // On error, do nothing
      }
    } else {
      // For non-logged in users: clear localStorage
      clearLocalStorage();
      setItems([]);
    }
  };

  // UI controls
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen(!isOpen);

  return (
    <CartContext.Provider
      value={{
        items,
        total,
        itemCount,
        isOpen,
        loadingItems,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        openCart,
        closeCart,
        toggleCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
