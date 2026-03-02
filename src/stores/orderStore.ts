import { create } from "zustand";
import type { Order, OrderStatus, CartItem } from "../types";

interface OrderStore {
  orders: Order[];
  currentOrder: Order | null;
  createOrder: (items: CartItem[], mesaId?: string) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  clearCurrentOrder: () => void;
}

export const useOrderStore = create<OrderStore>((set) => ({
  orders: [],
  currentOrder: null,
  createOrder: (items) => {
    const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const order: Order = {
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      items: [...items],
      total,
      status: "pendiente",
      createdAt: new Date(),
    };
    set((state) => ({ orders: [order, ...state.orders], currentOrder: order }));
    return order;
  },
  updateOrderStatus: (orderId, status) => {
    set((state) => ({
      orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
      currentOrder: state.currentOrder?.id === orderId ? { ...state.currentOrder, status } : state.currentOrder,
    }));
  },
  clearCurrentOrder: () => set({ currentOrder: null }),
}));
