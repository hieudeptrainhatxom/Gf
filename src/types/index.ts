export type CategoryId =
  | 'rau-cu'
  | 'trai-cay'
  | 'gao-ngu-coc'
  | 'dac-san'
  | 'che-bien'
  | 'ocop';

export type RegionId = 'mien-bac' | 'mien-trung' | 'tay-nguyen' | 'mien-nam';

export type OrderStatus =
  | 'Đặt hàng'
  | 'Xác nhận'
  | 'Chuẩn bị hàng'
  | 'Bàn giao vận chuyển'
  | 'Đang giao'
  | 'Đã giao'
  | 'Hoàn tất';

export const ORDER_STATUS_STEPS: OrderStatus[] = [
  'Đặt hàng',
  'Xác nhận',
  'Chuẩn bị hàng',
  'Bàn giao vận chuyển',
  'Đang giao',
  'Đã giao',
  'Hoàn tất',
];

export interface ProductImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface TraceabilityStep {
  stage: 'Vùng trồng' | 'Chăm sóc' | 'Thu hoạch' | 'Sơ chế' | 'Đóng gói' | 'Vận chuyển';
  date: string;
  location: string;
  detail: string;
}

export interface ProductTraceability {
  lotCode: string;
  harvestDate: string;
  demoCertNote: string;
  steps: TraceabilityStep[];
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  region: RegionId;
  price: number;
  originalPrice?: number;
  unit: string;
  specification: string;
  stock: number;
  supplierId: string;
  supplierName: string;
  supplierLocation: string;
  origin: string;
  seasonOrHarvest: string;
  description: string;
  preservationNote: string;
  images: ProductImage[];
  traceability: ProductTraceability;
  isFeatured?: boolean;
  isSeasonal?: boolean;
  isNew?: boolean;
  isPromo?: boolean;
  popularity: number;
  rating: number;
  reviewCount: number;
  approvalStatus: 'approved' | 'pending';
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  type: 'Hợp tác xã' | 'Nhà vườn' | 'Cơ sở đặc sản';
  region: RegionId;
  province: string;
  establishedYear: number;
  farmerCount: number;
  description: string;
  demoStandardNote: string;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  verifiedPurchase: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Address {
  id: string;
  recipientName: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  streetAddress: string;
  note?: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: 'buyer' | 'supplier';
  supplierId?: string;
  joinedAt: string;
}

export type PaymentMethod = 'cod' | 'bank-qr' | 'ewallet-demo';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  unit: string;
  price: number;
  quantity: number;
  supplierName: string;
}

export interface OrderStatusEvent {
  status: OrderStatus;
  timestamp: string;
  note: string;
}

export interface Order {
  id: string;
  orderCode: string;
  userId: string;
  items: OrderItem[];
  address: Address;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Chờ thanh toán khi nhận' | 'Đã xác nhận (Demo)' | 'Chờ xác nhận chuyển khoản (Demo)';
  subtotal: number;
  shippingFee: number;
  discount: number;
  promoCode?: string;
  total: number;
  status: OrderStatus;
  timeline: OrderStatusEvent[];
  createdAt: string;
  reviewedProductIds: string[];
}

export interface SupportTicket {
  id: string;
  orderCode?: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
  createdAt: string;
  status: 'Đã tiếp nhận';
}

export type AppPage =
  | 'home'
  | 'catalog'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'orders'
  | 'account'
  | 'auth'
  | 'supplier'
  | 'support';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}
