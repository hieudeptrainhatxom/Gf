import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  Address,
  AppPage,
  CartItem,
  CategoryId,
  ORDER_STATUS_STEPS,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  RegionId,
  Review,
  SupportTicket,
  ToastMessage,
  User,
} from '../types';
import { INITIAL_DEMO_ORDERS, INITIAL_PRODUCTS, INITIAL_REVIEWS } from '../data/products';
import { FREE_SHIPPING_THRESHOLD, PROMO_CODES, STANDARD_SHIPPING_FEE } from '../data/constants';

const STORAGE_KEYS = {
  products: 'gfmall_products_v1',
  cart: 'gfmall_cart_v1',
  user: 'gfmall_user_v1',
  addresses: 'gfmall_addresses_v1',
  orders: 'gfmall_orders_v1',
  reviews: 'gfmall_reviews_v1',
  tickets: 'gfmall_tickets_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface CatalogFilterState {
  search: string;
  category: CategoryId | 'all';
  region: RegionId | 'all';
  supplierId: string | 'all';
  priceRange: 'all' | 'under-80' | '80-150' | 'over-150';
  inStockOnly: boolean;
  sortBy: 'popular' | 'newest' | 'price-asc' | 'price-desc';
}

const DEFAULT_FILTERS: CatalogFilterState = {
  search: '',
  category: 'all',
  region: 'all',
  supplierId: 'all',
  priceRange: 'all',
  inStockOnly: false,
  sortBy: 'popular',
};

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-demo-1',
    recipientName: 'Nguyễn Minh Anh',
    phone: '0912345678',
    province: 'TP. Hồ Chí Minh',
    district: 'Quận 3',
    ward: 'Phường Võ Thị Sáu',
    streetAddress: '148 Võ Văn Tần',
    note: 'Giao giờ hành chính, gọi trước 15 phút',
    isDefault: true,
  },
];

interface StoreContextValue {
  // Navigation
  page: AppPage;
  selectedProductId: string | null;
  selectedOrderId: string | null;
  returnAfterAuth: AppPage | null;
  navigate: (page: AppPage, options?: { productId?: string; orderId?: string }) => void;
  openCatalogWithFilter: (partial: Partial<CatalogFilterState>) => void;
  filters: CatalogFilterState;
  setFilters: React.Dispatch<React.SetStateAction<CatalogFilterState>>;
  resetFilters: () => void;

  // Data
  products: Product[];
  approvedProducts: Product[];
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  user: User | null;
  addresses: Address[];
  orders: Order[];
  reviews: Review[];
  tickets: SupportTicket[];
  isCartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  showToast: (text: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;

  // Actions
  addToCart: (productId: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  buyNow: (productId: string, quantity?: number) => void;

  // Auth
  loginUser: (userData: Omit<User, 'id' | 'joinedAt'> & { id?: string }) => void;
  logoutUser: () => void;
  requireAuthForCheckout: () => boolean;

  // Addresses
  saveAddress: (address: Omit<Address, 'id'> & { id?: string }) => Address;
  deleteAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;

  // Orders
  calculateTotals: (promoCodeInput?: string) => {
    subtotal: number;
    shippingFee: number;
    discount: number;
    total: number;
    appliedPromo?: string;
    promoError?: string;
  };
  placeOrder: (params: {
    address: Address;
    paymentMethod: PaymentMethod;
    promoCode?: string;
  }) => Order | null;
  advanceOrderStatus: (orderId: string, targetStatus?: OrderStatus, note?: string) => void;

  // Reviews
  addReview: (params: {
    productId: string;
    rating: number;
    comment: string;
    orderId?: string;
  }) => void;

  // Supplier actions
  addSupplierProduct: (product: Omit<Product, 'id' | 'createdAt' | 'popularity' | 'rating' | 'reviewCount' | 'approvalStatus'>) => Product;
  updateSupplierProductStock: (productId: string, stock: number, price: number) => void;
  toggleApproveDemoProduct: (productId: string) => void;

  // Support tickets
  submitSupportTicket: (ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>) => SupportTicket;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [page, setPage] = useState<AppPage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [returnAfterAuth, setReturnAfterAuth] = useState<AppPage | null>(null);
  const [filters, setFilters] = useState<CatalogFilterState>(DEFAULT_FILTERS);
  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [products, setProducts] = useState<Product[]>(() =>
    readStorage<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [user, setUser] = useState<User | null>(() => readStorage<User | null>(STORAGE_KEYS.user, null));
  const [addresses, setAddresses] = useState<Address[]>(() =>
    readStorage<Address[]>(STORAGE_KEYS.addresses, DEFAULT_ADDRESSES)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage<Order[]>(STORAGE_KEYS.orders, INITIAL_DEMO_ORDERS)
  );
  const [reviews, setReviews] = useState<Review[]>(() =>
    readStorage<Review[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS)
  );
  const [tickets, setTickets] = useState<SupportTicket[]>(() =>
    readStorage<SupportTicket[]>(STORAGE_KEYS.tickets, [])
  );

  // Sync to localStorage
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  }, [user]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
  }, [addresses]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  }, [reviews]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.tickets, JSON.stringify(tickets));
  }, [tickets]);

  const showToast = (text: string, type: ToastMessage['type'] = 'success') => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, type, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const navigate = (nextPage: AppPage, options?: { productId?: string; orderId?: string }) => {
    if (options?.productId) setSelectedProductId(options.productId);
    if (options?.orderId) setSelectedOrderId(options.orderId);
    setPage(nextPage);
    setCartDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCatalogWithFilter = (partial: Partial<CatalogFilterState>) => {
    setFilters({ ...DEFAULT_FILTERS, ...partial });
    navigate('catalog');
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const approvedProducts = useMemo(
    () => products.filter((p) => p.approvalStatus === 'approved'),
    [products]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart, products]);

  const addToCart = (productId: string, quantity = 1, openDrawer = false) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    if (product.stock <= 0) {
      showToast('Sản phẩm này hiện đang tạm hết hàng.', 'error');
      return;
    }

    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + quantity);
        return prev.map((i) => (i.productId === productId ? { ...i, quantity: nextQty } : i));
      }
      return [...prev, { productId, quantity: Math.min(product.stock, quantity) }];
    });

    showToast(`Đã thêm "${product.name}" vào giỏ hàng.`, 'success');
    if (openDrawer) setCartDrawerOpen(true);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      showToast(`Đã xóa "${product.name}" khỏi giỏ hàng.`, 'info');
      return;
    }
    const clamped = Math.min(product.stock, quantity);
    setCart((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity: clamped } : i)));
  };

  const removeFromCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setCart((prev) => prev.filter((i) => i.productId !== productId));
    if (product) showToast(`Đã xóa "${product.name}" khỏi giỏ hàng.`, 'info');
  };

  const clearCart = () => setCart([]);

  const requireAuthForCheckout = (): boolean => {
    if (!user) {
      setReturnAfterAuth('checkout');
      showToast('Vui lòng đăng nhập để tiếp tục đặt hàng và lưu thông tin giao nhận.', 'info');
      navigate('auth');
      return false;
    }
    return true;
  };

  const buyNow = (productId: string, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product || product.stock <= 0) {
      showToast('Sản phẩm hiện tạm hết hàng.', 'error');
      return;
    }
    addToCart(productId, quantity, false);
    if (!user) {
      setReturnAfterAuth('checkout');
      showToast('Đăng nhập nhanh để hoàn tất đơn hàng của bạn.', 'info');
      navigate('auth');
    } else {
      navigate('checkout');
    }
  };

  const loginUser = (userData: Omit<User, 'id' | 'joinedAt'> & { id?: string }) => {
    const nextUser: User = {
      id: userData.id || `user-${Date.now()}`,
      name: userData.name.trim() || 'Khách hàng GF Mall',
      email: userData.email,
      phone: userData.phone,
      role: userData.role,
      supplierId: userData.supplierId,
      joinedAt: new Date().toLocaleDateString('vi-VN'),
    };
    setUser(nextUser);
    showToast(`Xin chào ${nextUser.name}! Đăng nhập thành công.`, 'success');

    if (nextUser.role === 'supplier') {
      setReturnAfterAuth(null);
      navigate('supplier');
      return;
    }

    if (returnAfterAuth) {
      const target = returnAfterAuth;
      setReturnAfterAuth(null);
      navigate(target);
    } else {
      navigate('account');
    }
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Bạn đã đăng xuất khỏi tài khoản.', 'info');
    navigate('home');
  };

  const saveAddress = (addr: Omit<Address, 'id'> & { id?: string }): Address => {
    const id = addr.id || `addr-${Date.now()}`;
    const newAddr: Address = { ...addr, id };
    setAddresses((prev) => {
      const exists = prev.some((a) => a.id === id);
      let list = exists ? prev.map((a) => (a.id === id ? newAddr : a)) : [newAddr, ...prev];
      if (newAddr.isDefault || list.length === 1) {
        list = list.map((a) => ({ ...a, isDefault: a.id === id }));
      }
      return list;
    });
    showToast('Đã lưu địa chỉ giao hàng.', 'success');
    return newAddr;
  };

  const deleteAddress = (addressId: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== addressId));
    showToast('Đã xóa địa chỉ đã lưu.', 'info');
  };

  const setDefaultAddress = (addressId: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === addressId })));
    showToast('Đã cập nhật địa chỉ giao hàng mặc định.', 'success');
  };

  const calculateTotals = (promoCodeInput?: string) => {
    const subtotal = cartSubtotal;
    let shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    let discount = 0;
    let appliedPromo: string | undefined;
    let promoError: string | undefined;

    const code = promoCodeInput?.trim().toUpperCase();
    if (code) {
      const found = PROMO_CODES.find((p) => p.code === code);
      if (!found) {
        promoError = 'Mã giảm giá không hợp lệ. Thử: GFMALL10, NONGSAU20 hoặc FREESHIP.';
      } else if (subtotal < found.minOrder) {
        promoError = `Mã ${found.code} áp dụng cho đơn từ ${new Intl.NumberFormat('vi-VN').format(found.minOrder)}đ.`;
      } else {
        appliedPromo = found.code;
        if (found.type === 'percent') {
          discount = Math.min(50000, Math.round((subtotal * found.value) / 100));
        } else if (found.type === 'fixed') {
          discount = found.value;
        } else if (found.type === 'freeship') {
          shippingFee = 0;
        }
      }
    }

    const total = Math.max(0, subtotal + shippingFee - discount);
    return { subtotal, shippingFee, discount, total, appliedPromo, promoError };
  };

  const placeOrder = (params: {
    address: Address;
    paymentMethod: PaymentMethod;
    promoCode?: string;
  }): Order | null => {
    if (!user) {
      requireAuthForCheckout();
      return null;
    }
    if (cart.length === 0) {
      showToast('Giỏ hàng đang trống, vui lòng chọn nông sản trước khi đặt.', 'error');
      return null;
    }

    const totals = calculateTotals(params.promoCode);
    const items = cart
      .map((ci) => {
        const p = products.find((prod) => prod.id === ci.productId);
        if (!p) return null;
        return {
          productId: p.id,
          productName: p.name,
          productImage: p.images[0]?.url || '',
          unit: p.unit,
          price: p.price,
          quantity: ci.quantity,
          supplierName: p.supplierName,
        };
      })
      .filter((i): i is NonNullable<typeof i> => i !== null);

    const now = new Date();
    const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}`;
    const rand = Math.floor(1000 + Math.random() * 9000);
    const orderCode = `GFM-${datePart}-${rand}`;
    const timeLabel = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(
      2,
      '0'
    )}`;

    const paymentStatus: Order['paymentStatus'] =
      params.paymentMethod === 'cod'
        ? 'Chờ thanh toán khi nhận'
        : params.paymentMethod === 'bank-qr'
        ? 'Chờ xác nhận chuyển khoản (Demo)'
        : 'Đã xác nhận (Demo)';

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderCode,
      userId: user.id,
      items,
      address: params.address,
      paymentMethod: params.paymentMethod,
      paymentStatus,
      subtotal: totals.subtotal,
      shippingFee: totals.shippingFee,
      discount: totals.discount,
      promoCode: totals.appliedPromo,
      total: totals.total,
      status: 'Đặt hàng',
      timeline: [
        {
          status: 'Đặt hàng',
          timestamp: timeLabel,
          note: 'Đơn hàng đã được tiếp nhận trên hệ thống GF Mall.',
        },
      ],
      createdAt: now.toISOString(),
      reviewedProductIds: [],
    };

    // Decrease stock on ordered items
    setProducts((prev) =>
      prev.map((p) => {
        const ordered = items.find((i) => i.productId === p.id);
        if (!ordered) return p;
        return { ...p, stock: Math.max(0, p.stock - ordered.quantity) };
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setSelectedOrderId(newOrder.id);
    showToast(`Đặt hàng thành công! Mã đơn ${orderCode}.`, 'success');
    navigate('order-confirmation', { orderId: newOrder.id });
    return newOrder;
  };

  const advanceOrderStatus = (orderId: string, targetStatus?: OrderStatus, note?: string) => {
    const now = new Date();
    const timeLabel = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(
      2,
      '0'
    )}`;

    const defaultNotes: Record<OrderStatus, string> = {
      'Đặt hàng': 'Đơn hàng đã được tạo.',
      'Xác nhận': 'Nhà cung cấp đã xác nhận đơn và lên lịch thu hoạch.',
      'Chuẩn bị hàng': 'Hợp tác xã đang sơ chế, phân loại và đóng thùng giữ mát.',
      'Bàn giao vận chuyển': 'Đơn hàng đã bàn giao cho đơn vị vận chuyển hàng tươi sống.',
      'Đang giao': 'Tài xế đang giao hàng đến địa chỉ người nhận.',
      'Đã giao': 'Đơn hàng đã giao thành công đến tay người mua.',
      'Hoàn tất': 'Người mua xác nhận hài lòng — đơn hàng hoàn tất.',
    };

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const currentIdx = ORDER_STATUS_STEPS.indexOf(ord.status);
        const nextStatus =
          targetStatus ||
          (currentIdx < ORDER_STATUS_STEPS.length - 1 ? ORDER_STATUS_STEPS[currentIdx + 1] : ord.status);
        if (nextStatus === ord.status) return ord;

        const nextIdx = ORDER_STATUS_STEPS.indexOf(nextStatus);
        const newTimeline = [...ord.timeline];
        for (let i = currentIdx + 1; i <= nextIdx; i++) {
          const st = ORDER_STATUS_STEPS[i];
          if (!newTimeline.some((e) => e.status === st)) {
            newTimeline.push({
              status: st,
              timestamp: timeLabel,
              note: i === nextIdx && note ? note : defaultNotes[st],
            });
          }
        }

        return {
          ...ord,
          status: nextStatus,
          timeline: newTimeline,
        };
      })
    );
    showToast('Đã cập nhật trạng thái đơn hàng.', 'success');
  };

  const addReview = (params: {
    productId: string;
    rating: number;
    comment: string;
    orderId?: string;
  }) => {
    const product = products.find((p) => p.id === params.productId);
    if (!product) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      userId: user?.id || 'guest',
      userName: user?.name || 'Khách hàng GF Mall',
      rating: params.rating,
      comment: params.comment.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      verifiedPurchase: Boolean(params.orderId || user),
    };

    setReviews((prev) => [newReview, ...prev]);

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== product.id) return p;
        const totalReviews = p.reviewCount + 1;
        const avg = Number(((p.rating * p.reviewCount + params.rating) / totalReviews).toFixed(1));
        return { ...p, rating: avg, reviewCount: totalReviews };
      })
    );

    if (params.orderId) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === params.orderId
            ? { ...o, reviewedProductIds: Array.from(new Set([...o.reviewedProductIds, product.id])) }
            : o
        )
      );
    }

    showToast('Cảm ơn bạn đã gửi đánh giá nông sản!', 'success');
  };

  const addSupplierProduct = (
    productData: Omit<
      Product,
      'id' | 'createdAt' | 'popularity' | 'rating' | 'reviewCount' | 'approvalStatus'
    >
  ): Product => {
    const created: Product = {
      ...productData,
      id: `p-sup-${Date.now()}`,
      popularity: 60,
      rating: 5.0,
      reviewCount: 0,
      approvalStatus: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setProducts((prev) => [created, ...prev]);
    showToast('Đã gửi sản phẩm mới! Trạng thái hiện tại: Chờ kiểm duyệt.', 'success');
    return created;
  };

  const updateSupplierProductStock = (productId: string, stock: number, price: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: Math.max(0, stock), price: Math.max(1000, price) } : p))
    );
    showToast('Đã cập nhật tồn kho và giá bán sản phẩm.', 'success');
  };

  const toggleApproveDemoProduct = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, approvalStatus: p.approvalStatus === 'pending' ? 'approved' : 'pending' }
          : p
      )
    );
    showToast('Đã cập nhật trạng thái kiểm duyệt (chế độ demo).', 'info');
  };

  const submitSupportTicket = (
    ticketData: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>
  ): SupportTicket => {
    const ticket: SupportTicket = {
      ...ticketData,
      id: `HT-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toLocaleString('vi-VN'),
      status: 'Đã tiếp nhận',
    };
    setTickets((prev) => [ticket, ...prev]);
    showToast(`Đã gửi yêu cầu hỗ trợ (${ticket.id}). Đội ngũ GF Mall sẽ phản hồi sớm!`, 'success');
    return ticket;
  };

  return (
    <StoreContext.Provider
      value={{
        page,
        selectedProductId,
        selectedOrderId,
        returnAfterAuth,
        navigate,
        openCatalogWithFilter,
        filters,
        setFilters,
        resetFilters,
        products,
        approvedProducts,
        cart,
        cartCount,
        cartSubtotal,
        user,
        addresses,
        orders,
        reviews,
        tickets,
        isCartDrawerOpen,
        setCartDrawerOpen,
        toasts,
        showToast,
        dismissToast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        buyNow,
        loginUser,
        logoutUser,
        requireAuthForCheckout,
        saveAddress,
        deleteAddress,
        setDefaultAddress,
        calculateTotals,
        placeOrder,
        advanceOrderStatus,
        addReview,
        addSupplierProduct,
        updateSupplierProductStock,
        toggleApproveDemoProduct,
        submitSupportTicket,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
