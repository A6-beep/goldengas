export type Language = 'en' | 'ar';

export type Category = 'all' | 'refill' | 'cylinders' | 'accessories' | 'safety';

export interface Product {
  id: string;
  nameEn: string;
  nameAr: string;
  category: 'refill' | 'cylinders' | 'accessories' | 'safety';
  price: number; // in NGN (₦)
  unitEn: string;
  unitAr: string;
  descriptionEn: string;
  descriptionAr: string;
  rating: number; // e.g. 4.8
  reviewCount: number;
  image: string;
  popular?: boolean;
  minQty?: number;
  step?: number;
}

export interface Review {
  id: string;
  productId?: string;
  productNameEn?: string;
  productNameAr?: string;
  customerName: string;
  location: string; // e.g., Tanke, Ilorin
  rating: number; // 1-5
  comment: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customKg?: number; // For custom gas refills
}

export interface DeliveryRequest {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  areaInIlorin: string; // e.g., Tanke, Fate, Gaa Akanbi, Adewole, Taiwo, Challenge
  serviceType: 'home_refill' | 'cylinder_swap' | 'new_setup';
  cylinderSizes: string[];
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'dispatched' | 'completed';
  createdAt: string;
}

export interface BulkOrderRequest {
  id: string;
  businessName: string;
  contactPerson: string;
  phone: string;
  email?: string;
  address: string;
  businessType: 'hotel' | 'bakery' | 'restaurant' | 'school' | 'factory' | 'other';
  estimatedKg: number;
  frequency: 'one_time' | 'weekly' | 'bi_weekly' | 'monthly';
  preferredStartDate: string;
  specialRequirements?: string;
  status: 'pending' | 'under_review' | 'approved';
  createdAt: string;
}
