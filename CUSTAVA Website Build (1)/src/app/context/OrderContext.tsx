import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order } from '../types';

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Order>;
  updateOrder: (id: string, data: Partial<Order>) => Promise<void>;
  getOrderById: (id: string) => Order | undefined;
  getUserOrders: (userId: string) => Order[];
  getAllOrders: () => Order[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

// Mock data untuk demo
const mockOrders: Order[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Demo User',
    userEmail: 'demo@custava.com',
    robloxUsername: 'DemoPlayer123',
    category: 'design',
    theme: 'Cyberpunk Futuristic',
    dominantColor: 'Neon Blue & Purple',
    gender: 'male',
    budgetConstraint: 500,
    serviceFee: 10000,
    paymentStatus: 'paid',
    status: 'preview-ready',
    previewImage: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800',
    items: [
      { name: 'Cyberpunk Jacket', price: 150, link: 'https://roblox.com/catalog/123' },
      { name: 'Neon Pants', price: 120, link: 'https://roblox.com/catalog/124' },
      { name: 'Futuristic Boots', price: 80, link: 'https://roblox.com/catalog/125' },
      { name: 'LED Glasses', price: 100, link: 'https://roblox.com/catalog/126' }
    ],
    totalItemPrice: 450,
    createdAt: '2025-01-03T10:00:00Z',
    updatedAt: '2025-01-04T15:30:00Z'
  },
  {
    id: '2',
    userId: '1',
    userName: 'Demo User',
    userEmail: 'demo@custava.com',
    robloxUsername: 'DemoPlayer123',
    category: 'terima-beres',
    theme: 'Anak Sekolah Korea',
    dominantColor: 'Putih & Hitam',
    gender: 'female',
    itemBudget: 55000,
    totalPayment: 65000,
    serviceFee: 10000,
    paymentStatus: 'paid',
    status: 'completed',
    previewImage: 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=800',
    items: [
      { name: 'Korean School Uniform Top', price: 180, link: 'https://roblox.com/catalog/201' },
      { name: 'Plaid Skirt', price: 100, link: 'https://roblox.com/catalog/202' },
      { name: 'White Sneakers', price: 60, link: 'https://roblox.com/catalog/203' }
    ],
    totalItemPrice: 340,
    remainingRobux: 60,
    rating: 5,
    review: 'Perfect! Exactly what I wanted!',
    createdAt: '2025-01-01T08:00:00Z',
    updatedAt: '2025-01-03T12:00:00Z',
    completedAt: '2025-01-03T12:00:00Z'
  }
];

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Load orders from localStorage or use mock data
    const storedOrders = localStorage.getItem('custava_orders');
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    } else {
      setOrders(mockOrders);
      localStorage.setItem('custava_orders', JSON.stringify(mockOrders));
    }
  }, []);

  const addOrder = async (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    localStorage.setItem('custava_orders', JSON.stringify(updatedOrders));
    
    return newOrder;
  };

  const updateOrder = async (id: string, data: Partial<Order>) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const updatedOrders = orders.map(order => 
      order.id === id 
        ? { ...order, ...data, updatedAt: new Date().toISOString() }
        : order
    );
    
    setOrders(updatedOrders);
    localStorage.setItem('custava_orders', JSON.stringify(updatedOrders));
  };

  const getOrderById = (id: string) => {
    return orders.find(order => order.id === id);
  };

  const getUserOrders = (userId: string) => {
    return orders.filter(order => order.userId === userId);
  };

  const getAllOrders = () => {
    return orders;
  };

  return (
    <OrderContext.Provider value={{
      orders,
      addOrder,
      updateOrder,
      getOrderById,
      getUserOrders,
      getAllOrders
    }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}
