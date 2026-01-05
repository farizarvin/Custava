export type OrderCategory = 'design' | 'terima-beres';
export type OrderStatus = 'pending' | 'payment-pending' | 'in-progress' | 'preview-ready' | 'completed' | 'cancelled';
export type Gender = 'male' | 'female';

export interface User {
  id: string;
  name: string;
  email: string;
  robloxUsername?: string;
  avatarGender?: Gender;
  role: 'user' | 'admin';
}

export interface OrderItem {
  name: string;
  price: number;
  link: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  robloxUsername: string;
  category: OrderCategory;
  
  // Common fields
  theme: string;
  dominantColor: string;
  gender: Gender;
  referenceImages?: string[];
  additionalNotes?: string;
  
  // Design category fields
  budgetConstraint?: number;
  
  // Terima Beres category fields
  itemBudget?: number;
  totalPayment?: number;
  
  // Payment & Status
  serviceFee: number;
  paymentStatus: 'unpaid' | 'paid';
  status: OrderStatus;
  
  // Results
  previewImage?: string;
  items?: OrderItem[];
  totalItemPrice?: number;
  remainingRobux?: number;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  rating?: number;
  review?: string;
}
