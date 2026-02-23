export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'customer' | 'admin' | 'delivery';
  photoURL?: string;
  addresses: Address[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  area: string;
  city: string;
  zip: string;
  isDefault: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon?: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
}

export interface MenuItem {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  description: string;
  images: string[];
  basePrice: number;
  sizes: MenuSize[];
  flavors: string[];
  preparationTime: number;
  isAvailable: boolean;
  isFeatured: boolean;
  isSameDayDelivery: boolean;
  minAdvanceHours: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface MenuSize {
  name: string;
  price: number;
}

export interface Flavor {
  id: string;
  name: string;
  description: string;
  imageFull: string;
  imageHalf: string;
  isActive: boolean;
  sortOrder: number;
}

export interface Occasion {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  relatedItems: string[];
  isActive: boolean;
  createdAt: Date;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  size: string;
  flavor: string;
  quantity: number;
  unitPrice: number;
  customMessage?: string;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  items: OrderItem[];
  subtotal: number;
  discount: number;
  discountCode?: string;
  vat: number;
  deliveryCharge: number;
  total: number;
  status: OrderStatus;
  deliveryType: 'pickup' | 'delivery';
  deliveryAddress?: {
    street: string;
    area: string;
    city: string;
    zip: string;
  };
  pickupDate?: Date;
  deliveryDate?: Date;
  deliveryTimeSlot: string;
  payment: {
    method: 'bKash' | 'Nagad' | 'card' | 'cash';
    transactionId?: string;
    status: 'pending' | 'verified' | 'failed' | 'refunded';
    verifiedAt?: Date;
    amount: number;
  };
  deliveryPartnerId?: string;
  deliveryLocation?: {
    lat: number;
    lng: number;
    updatedAt: Date;
  };
  notes?: string;
  referenceImages?: string[];
  cakeMessage?: string;
  cakeShape?: string;
  colorScheme?: string;
  theme?: string;
  addOns?: {
    name: string;
    price: number;
    quantity: number;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'preparing' 
  | 'ready' 
  | 'out_for_delivery' 
  | 'delivered' 
  | 'cancelled' 
  | 'refunded';

export interface Deal {
  id: string;
  name: string;
  slug: string;
  description: string;
  type: 'bogo' | 'percentage' | 'fixed' | 'weekend';
  value: number;
  minOrderAmount: number;
  applicableCategories: string[];
  applicableItems: string[];
  daysOfWeek: number[];
  startTime: string;
  endTime: string;
  isActive: boolean;
  validFrom: Date;
  validUntil: Date;
  createdAt: Date;
}

export interface Review {
  id: string;
  customerId: string;
  orderId: string;
  rating: number;
  comment: string;
  images: string[];
  isApproved: boolean;
  isFeatured: boolean;
  createdAt: Date;
}

export interface Gallery {
  id: string;
  title: string;
  image: string;
  category: string;
  occasionId?: string;
  tags: string[];
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
}

export interface Partner {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  logo: string;
  discountPercentage: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Settings {
  id: string;
  storeName: string;
  tagline: string;
  logo: string;
  favicon: string;
  address: {
    street: string;
    area: string;
    city: string;
    country: string;
  };
  phones: string[];
  email: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    whatsapp: string;
    tiktok: string;
    googleReview: string;
  };
  workingHours: {
    [key: string]: {
      open: string;
      close: string;
      isClosed: boolean;
    };
  };
  vatPercentage: number;
  currency: string;
  deliveryAreas: {
    name: string;
    charge: number;
    minOrder: number;
  }[];
  paymentConfig: {
    bKash: {
      number: string;
      instructions: string;
    };
    Nagad: {
      number: string;
      instructions: string;
    };
    card: {
      enabled: boolean;
      stripeKey: string;
    };
  };
  orderPrefix: string;
  minAdvanceHours: number;
  sameDayDeliveryCutoff: string;
}
