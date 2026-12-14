/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from "react";

export interface MenuItem {
  id: string;
  nameEn: string;
  nameHi: string;
  descEn: string;
  descHi: string;
  price: number;
  isVeg: boolean;
  imageSrc: string;
  category: "beverages" | "snacks" | "main" | "desserts";
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type OrderType = "Delivery" | "Takeaway" | "Dine-in";

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  toast: string | null;
  getWhatsAppOrderUrl: (details: {
    name: string;
    phone: string;
    address: string;
    orderType: OrderType;
    notes?: string;
  }) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("sm_cafe_cart");
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("sm_cafe_cart", JSON.stringify(cart));
    }
  }, [cart]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });

    setToast(`Added ${item.nameEn} to cart!`);
    setTimeout(() => setToast(null), 2500);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id === id) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter((i): i is CartItem => i !== null)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getWhatsAppOrderUrl = ({
    name,
    phone,
    address,
    orderType,
    notes,
  }: {
    name: string;
    phone: string;
    address: string;
    orderType: OrderType;
    notes?: string;
  }) => {
    let text = `*New Order - S.M. Cafe & Restaurant*\n\n`;
    text += `*Order Type:* ${orderType}\n`;
    text += `*Customer Name:* ${name}\n`;
    text += `*Phone:* ${phone}\n`;
    if (orderType === "Delivery") {
      text += `*Delivery Address:* ${address}\n`;
    } else if (orderType === "Dine-in") {
      text += `*Table / Note:* ${address || "Dine-in guest"}\n`;
    }

    text += `\n*Items Ordered:*\n`;
    cart.forEach((item, index) => {
      text += `${index + 1}. ${item.nameEn} (${item.nameHi}) x${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    text += `\n*Total Amount:* ₹${totalPrice}\n`;
    if (notes) {
      text += `*Special Instructions:* ${notes}\n`;
    }
    text += `\nThank you for choosing S.M. Cafe & Restaurant!`;

    const encoded = encodeURIComponent(text);
    return `https://wa.me/917355642621?text=${encoded}`;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        toast,
        getWhatsAppOrderUrl,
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
