
export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'Man' | 'Women' | 'Children' | 'Explore';
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  ref?: string;
  modelInfo?: string;
  reviews?: Review[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Address {
  id: string;
  type: 'HOME' | 'OFFICE' | 'PARENTS';
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Delivered' | 'On the way' | 'Cancelled' | 'Processing';
  items: CartItem[];
  trackingNumber?: string;
}
