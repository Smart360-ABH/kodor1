import React, { createContext, useContext, useState, ReactNode } from "react";

interface OrderContextType {
  isOrderDialogOpen: boolean;
  selectedProduct: string | null;
  openOrder: (productName?: string) => void;
  closeOrder: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [isOrderDialogOpen, setIsOrderDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const openOrder = (productName?: string) => {
    if (productName) setSelectedProduct(productName);
    setIsOrderDialogOpen(true);
  };

  const closeOrder = () => {
    setIsOrderDialogOpen(false);
    // Add small delay before clearing product to allow dialog close animation
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <OrderContext.Provider value={{ isOrderDialogOpen, selectedProduct, openOrder, closeOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrderDialog() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error("useOrderDialog must be used within an OrderProvider");
  }
  return context;
}
