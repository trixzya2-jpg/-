export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  sizes: string[];
  images: string[];
  category: string;
  inStock: boolean;
  createdAt: any;
  updatedAt: any;
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'admin';
  createdAt: any;
}

export interface Order {
  id: string;
  userId: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
    size: string;
    image: string;
  }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  customerInfo: {
    name: string;
    phone: string;
    address: string;
  };
  createdAt: any;
}
