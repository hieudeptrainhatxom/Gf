import React from 'react';
import { Home, Package, ShoppingBag, Store, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AppPage } from '../types';

export const MobileBottomNav: React.FC = () => {
  const { page, navigate, cartCount, user, orders } = useStore();

  const items: {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    target: AppPage;
    isActive: boolean;
    badge?: number;
  }[] = [
    {
      id: 'home',
      label: 'Trang chủ',
      icon: Home,
      target: 'home',
      isActive: page === 'home',
    },
    {
      id: 'catalog',
      label: 'Nông sản',
      icon: Store,
      target: 'catalog',
      isActive: page === 'catalog' || page === 'product',
    },
    {
      id: 'cart',
      label: 'Giỏ hàng',
      icon: ShoppingBag,
      target: 'cart',
      isActive: page === 'cart' || page === 'checkout',
      badge: cartCount > 0 ? cartCount : undefined,
    },
    {
      id: 'orders',
      label: 'Đơn hàng',
      icon: Package,
      target: 'orders',
      isActive: page === 'orders' || page === 'order-confirmation',
      badge: orders.length > 0 && page !== 'orders' ? undefined : undefined,
    },
    {
      id: 'account',
      label: user ? 'Tài khoản' : 'Đăng nhập',
      icon: User,
      target: user ? 'account' : 'auth',
      isActive: page === 'account' || page === 'auth' || page === 'supplier',
    },
  ];

  return (
    <nav
      aria-label="Điều hướng di động"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE4DC] pb-safe"
    >
      <div className="grid grid-cols-5 h-[56px]">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.target)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors active:scale-95 ${
                item.isActive ? 'text-[#1B6B3A]' : 'text-[#516358]'
              }`}
            >
              {item.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-[#1B6B3A]"
                />
              )}
              <span className="relative inline-flex items-center justify-center">
                <Icon className={`w-5 h-5 ${item.isActive ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#1B6B3A] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </span>
              <span
                className={`mt-1 text-[10px] leading-none whitespace-nowrap ${
                  item.isActive ? 'font-bold text-[#1B6B3A]' : 'font-medium text-[#516358]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
