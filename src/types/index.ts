export type NavigationTab = 
  | 'home' 
  | 'atlas' 
  | 'destinations' 
  | 'experiences' 
  | 'planner' 
  | 'magazine' 
  | 'article' 
  | 'field-notebook' 
  | 'events'
  | 'shop';

export type HeritagePillar = 'heritage' | 'mountain' | 'ocean';

export interface Destination {
  id: string;
  name: string;
  subtitle: string;
  region: 'Bắc' | 'Trung' | 'Tây Nguyên' | 'Nam';
  category: HeritagePillar;
  conservationStatus: string;
  badge: string;
  image: string;
  rating: number;
  reviewCount?: number;
  description: string;
  season: string;
  difficulty: string;
  difficultyLevel: 1 | 2 | 3 | 4 | 5;
  duration: string;
  elevation?: string;
  coordinates: {
    lat: number;
    lng: number;
    display: string;
  };
  features: string[];
  hiddenGem?: boolean;
  permitRequired?: boolean;
  permitNote?: string;
  approximateCost?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  category: 'am-thuc' | 'van-hoa' | 'thien-nhien' | 'mao-hiem' | 'wellness';
  location: string;
  duration: string;
  image: string;
  description: string;
  stamina: string;
  equipment: string;
  price: number;
  currency: string;
  highlightBadge?: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: 'Trail Run' | 'Lễ Hội Văn Hóa' | 'Kỹ Năng' | 'Di Sản' | 'Ẩm Thực';
  location: string;
  date: string;
  time: string;
  image: string;
  description: string;
  priceText: string;
  badge: string;
  earlyBirdNote?: string;
  spotsLeft?: number;
}

export interface ArticleStory {
  id: string;
  title: string;
  subtitle: string;
  chapter: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  unescoTag: string;
  coverImage: string;
  leadParagraph: string;
  pullQuote: string;
  pullQuoteSource: string;
  coordinates: string;
  sections: {
    title: string;
    subheading: string;
    content: string[];
    image?: string;
    imageCaption?: string;
    cameraExif?: string;
  }[];
  itinerary: {
    day: string;
    title: string;
    morning: string;
    afternoon: string;
    evening: string;
  }[];
  fieldSpecs: {
    gps: string;
    goldenHours: string;
    dressCode: string;
    bestMonths: string;
  };
}

export interface RangerStation {
  id: string;
  name: string;
  type: string;
  location: string;
  coordinates: string;
  elevation?: string;
  hotline: string;
  specialty: string;
  vhfChannel?: string;
}

export interface GearItem {
  id: string;
  name: string;
  category: 'Trang Phục Dã Ngoại' | 'Thiết Bị Sinh Tồn & Trại' | 'Y Tế & Sơ Cứu' | 'Điện Tử & Chống Nước';
  checked: boolean;
  essential?: boolean;
}

export interface ItineraryDay {
  id: string;
  dayNumber: number;
  title: string;
  route: string;
  distance: string;
  summary: string;
  activities: {
    time: string;
    title: string;
    type: 'bike' | 'stay' | 'photo' | 'warning' | 'boat' | 'cultural' | 'trek';
  }[];
  image?: string;
  imageCaption?: string;
  meals: string;
  accommodation: string;
}

export type ProductCategory = 'all' | 'gear' | 'handbook' | 'craft' | 'voucher';

export interface StoreProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'all'>;
  price: number;
  originalPrice?: number;
  image: string;
  origin: string;
  description: string;
  specs: string[];
  inStock: number;
  badge?: string;
}

export interface CartItem {
  product: StoreProduct;
  quantity: number;
}

export type PaymentMethod = 'vietqr' | 'cod' | 'wallet';

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  shippingAddress: string;
  paymentMethod: PaymentMethod;
  notes?: string;
  promoCode?: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
}
