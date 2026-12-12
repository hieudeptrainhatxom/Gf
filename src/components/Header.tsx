import React, { useState } from 'react';
import { Menu, QrCode, Search, ShoppingBag, Sprout, User as UserIcon, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AppPage } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  onOpenQrModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQrModal }) => {
  const { page, navigate, openCatalogWithFilter, cartCount, user, setCartDrawerOpen } = useStore();
  const [searchInput, setSearchInput] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openCatalogWithFilter({ search: searchInput.trim() });
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const navItems: { label: string; target: AppPage }[] = [
    { label: 'Trang chủ', target: 'home' },
    { label: 'Nông sản', target: 'catalog' },
    { label: 'Nhà cung cấp', target: 'supplier' },
    { label: 'Hỗ trợ', target: 'support' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE4DC]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-[52px] md:h-16 flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => {
            navigate('home');
            setMobileMenuOpen(false);
          }}
          className="inline-flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded min-h-[44px]"
          aria-label="GF Mall — Về trang chủ"
        >
          <span className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-[#1B6B3A] text-white flex items-center justify-center shrink-0">
            <Sprout className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg md:text-xl font-bold tracking-tight text-[#132219]">
            GF Mall
          </span>
        </button>

        {/* Zone 2: Clean single-line desktop navigation + inline search */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-center max-w-2xl">
          <nav className="flex items-center gap-5" aria-label="Điều hướng chính">
            {navItems.map((item) => {
              const active =
                page === item.target || (item.target === 'catalog' && page === 'product');
              return (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => navigate(item.target)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'text-[#1B6B3A] border-[#1B6B3A]'
                      : 'text-[#3C4F43] border-transparent hover:text-[#132219] hover:border-[#B8CBB9]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-xs">
            <label htmlFor="header-search" className="sr-only">
              Tìm nông sản hoặc nhà cung cấp
            </label>
            <input
              id="header-search"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Tìm nông sản, HTX..."
              className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-[#F4F7F4] border border-[#DCE4DC] text-sm text-[#132219] placeholder:text-[#6B7E72] focus:bg-white focus:border-[#1B6B3A] focus:outline-none transition-colors"
            />
            <button
              type="submit"
              aria-label="Tìm kiếm"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#516358] hover:text-[#1B6B3A] rounded-md"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Zone 3: Mobile compact tools / Desktop account + QR + Cart */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <PWAInstallButton variant="compact" />

          <button
            type="button"
            onClick={onOpenQrModal}
            className="w-10 h-10 md:w-auto md:px-3 rounded-lg border border-[#DCE4DC] bg-white flex items-center justify-center gap-1.5 text-[#132219] hover:border-[#1B6B3A] hover:text-[#1B6B3A] transition-colors shrink-0"
            aria-label="Mở trên điện thoại bằng mã QR"
            title="Mở trên điện thoại bằng mã QR"
          >
            <QrCode className="w-4 h-4 text-[#1B6B3A] shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline text-xs font-semibold whitespace-nowrap">
              Mở trên ĐT
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((v) => !v);
              setMobileMenuOpen(false);
            }}
            className="md:hidden w-10 h-10 rounded-lg border border-[#DCE4DC] flex items-center justify-center text-[#132219] hover:bg-[#F4F7F4]"
            aria-label="Mở ô tìm kiếm"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => navigate(user ? 'account' : 'auth')}
            className="hidden md:inline-flex items-center gap-2 h-10 px-3 rounded-lg text-sm font-medium text-[#132219] hover:bg-[#EFF3EF] transition-colors whitespace-nowrap shrink-0"
          >
            <UserIcon className="w-4 h-4 text-[#1B6B3A] shrink-0" aria-hidden="true" />
            <span className="max-w-[110px] truncate">{user ? user.name : 'Đăng nhập'}</span>
          </button>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            className="hidden md:inline-flex items-center gap-2 h-10 px-3.5 rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors whitespace-nowrap shrink-0"
            aria-label={`Mở giỏ hàng, hiện có ${cartCount} sản phẩm`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Giỏ hàng</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded bg-white text-[#1B6B3A] text-xs font-bold inline-flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((v) => !v);
              setMobileSearchOpen(false);
            }}
            className="md:hidden w-10 h-10 rounded-lg border border-[#DCE4DC] flex items-center justify-center text-[#132219] hover:bg-[#F4F7F4]"
            aria-label={mobileMenuOpen ? 'Đóng menu mở rộng' : 'Mở menu mở rộng'}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile expandable search bar */}
      {mobileSearchOpen && (
        <div className="md:hidden px-3.5 pb-3 pt-1.5 bg-white border-t border-[#EFF3EF]">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Tìm tên nông sản hoặc HTX..."
              className="flex-1 h-11 px-3.5 rounded-xl bg-[#F4F7F4] border border-[#DCE4DC] text-[#132219]"
              autoFocus
            />
            <button
              type="submit"
              className="h-11 px-4 rounded-xl bg-[#1B6B3A] text-white text-sm font-semibold whitespace-nowrap"
            >
              Tìm
            </button>
          </form>
        </div>
      )}

      {/* Mobile secondary menu (Supplier, Support, Quick QR) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#DCE4DC] px-3.5 py-3 space-y-1 shadow-lg">
          <button
            type="button"
            onClick={() => {
              navigate('supplier');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold text-[#132219] hover:bg-[#F4F7F4]"
          >
            Khu vực nhà cung cấp / Hợp tác xã
          </button>
          <button
            type="button"
            onClick={() => {
              navigate('support');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold text-[#132219] hover:bg-[#F4F7F4]"
          >
            Câu hỏi thường gặp &amp; Hỗ trợ
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQrModal();
            }}
            className="w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold text-[#1B6B3A] bg-[#F4F9F5]"
          >
            Lấy mã QR &amp; Cài GF Mall lên điện thoại
          </button>
        </div>
      )}
    </header>
  );
};
