export type View = 'home' | 'service' | 'cart' | 'profile';

export type AuthPage = 'login' | 'signup' | 'forgot' | 'otp' | 'reset' | 'details';
export type Modal = 'none' | 'accountCreated' | 'resetSuccess' | 'orderSuccess';
export type AppScreen = 
  | { name: 'onboarding' }
  | { name: 'auth'; page: AuthPage }
  | { name: 'main'; view: View }
  | { name: 'productList'; category: string; }
  | { name: 'productDetail'; plant: Plant }
  | { name: 'machineryDetail'; plant: Plant }
  | { name: 'hireWorker' }
  | { name: 'cultivationList' }
  | { name: 'cultivationDetail'; article: CultivationArticle }
  | { name: 'payment' }
  | { name: 'trackOrder'; order: Order };

export interface Plant {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  imageUrl: string;
  isBookmarked: boolean;
  description: string;
  size?: 'Small' | 'Medium' | 'Large';
  rating?: number;
  reviews?: number;
  stock?: boolean;
  relatedImages?: string[];
  variant?: string;
}

export interface Service {
  id: string;
  name: string;
  imageUrl: string;
}

export interface OrderItem {
  plant: Plant;
  quantity: number;
}

export type CartItem = OrderItem;

export type OrderStatus = 'Order Confirmed' | 'Packed' | 'Shipped' | 'Delivery';

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  date: string;
  status: OrderStatus[];
  estimatedDelivery: string;
}

export interface CultivationArticle {
    id: string;
    title: string;
    category: 'Crops' | 'Vegetables' | 'Flowers' | 'Fruits';
    imageUrl: string;
    date: string;
    shortDescription: string;
    content: {
        type: 'heading' | 'paragraph' | 'image';
        text?: string;
        imageUrl?: string;
    }[];
}

export interface PaymentMethod {
    id: string;
    name: string;
    iconUrl: string;
}
