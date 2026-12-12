import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, REGIONS, SUPPLIERS } from '../data/constants';
import { ProductCard } from '../components/ProductCard';
import { CategoryId, RegionId } from '../types';

export const CatalogPage: React.FC = () => {
  const { approvedProducts, filters, setFilters, resetFilters } = useStore();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const matched = approvedProducts.filter((p) => {
      if (q) {
        const inName = p.name.toLowerCase().includes(q);
        const inSupplier = p.supplierName.toLowerCase().includes(q);
        const inOrigin = p.origin.toLowerCase().includes(q);
        if (!inName && !inSupplier && !inOrigin) return false;
      }
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.region !== 'all' && p.region !== filters.region) return false;
      if (filters.supplierId !== 'all' && p.supplierId !== filters.supplierId) return false;
      if (filters.inStockOnly && p.stock <= 0) return false;

      if (filters.priceRange === 'under-80' && p.price >= 80000) return false;
      if (filters.priceRange === '80-150' && (p.price < 80000 || p.price > 150000)) return false;
      if (filters.priceRange === 'over-150' && p.price <= 150000) return false;

      return true;
    });

    const sorted = [...matched];
    if (filters.sortBy === 'popular') sorted.sort((a, b) => b.popularity - a.popularity);
    else if (filters.sortBy === 'newest') sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    else if (filters.sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (filters.sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);

    return sorted;
  }, [approvedProducts, filters]);

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.category !== 'all' ||
    filters.region !== 'all' ||
    filters.supplierId !== 'all' ||
    filters.priceRange !== 'all' ||
    filters.inStockOnly;

  const filterPanelContent = (
    <div className="space-y-6">
      {/* Danh mục */}
      <div>
        <h3 className="font-display text-sm font-semibold text-[#132219] mb-2.5">Danh mục</h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setFilters((f) => ({ ...f, category: 'all' }))}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
              filters.category === 'all'
                ? 'bg-[#E9F3EC] text-[#1B6B3A] font-semibold'
                : 'text-[#3C4F43] hover:bg-[#F4F7F4]'
            }`}
          >
            Tất cả danh mục ({approvedProducts.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = approvedProducts.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilters((f) => ({ ...f, category: cat.id as CategoryId }))}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors ${
                  filters.category === cat.id
                    ? 'bg-[#E9F3EC] text-[#1B6B3A] font-semibold'
                    : 'text-[#3C4F43] hover:bg-[#F4F7F4]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs tabular-nums opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vùng miền */}
      <div className="pt-5 border-t border-[#EFF3EF]">
        <h3 className="font-display text-sm font-semibold text-[#132219] mb-2.5">Vùng miền</h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setFilters((f) => ({ ...f, region: 'all' }))}
            className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
              filters.region === 'all'
                ? 'bg-[#1B6B3A] text-white border-[#1B6B3A]'
                : 'bg-white text-[#3C4F43] border-[#DCE4DC] hover:border-[#1B6B3A]'
            }`}
          >
            Toàn quốc
          </button>
          {REGIONS.map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => setFilters((f) => ({ ...f, region: reg.id as RegionId }))}
              className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                filters.region === reg.id
                  ? 'bg-[#1B6B3A] text-white border-[#1B6B3A]'
                  : 'bg-white text-[#3C4F43] border-[#DCE4DC] hover:border-[#1B6B3A]'
              }`}
            >
              {reg.name}
            </button>
          ))}
        </div>
      </div>

      {/* Khoảng giá */}
      <div className="pt-5 border-t border-[#EFF3EF]">
        <h3 className="font-display text-sm font-semibold text-[#132219] mb-2.5">Khoảng giá</h3>
        <div className="space-y-1.5 text-sm">
          {[
            { id: 'all', label: 'Tất cả mức giá' },
            { id: 'under-80', label: 'Dưới 80.000đ' },
            { id: '80-150', label: 'Từ 80.000đ – 150.000đ' },
            { id: 'over-150', label: 'Trên 150.000đ' },
          ].map((opt) => (
            <label
              key={opt.id}
              className="flex items-center gap-2.5 py-1.5 cursor-pointer text-[#3C4F43] hover:text-[#132219]"
            >
              <input
                type="radio"
                name="priceRange"
                checked={filters.priceRange === opt.id}
                onChange={() =>
                  setFilters((f) => ({
                    ...f,
                    priceRange: opt.id as typeof f.priceRange,
                  }))
                }
                className="w-4 h-4 accent-[#1B6B3A]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Nhà cung cấp */}
      <div className="pt-5 border-t border-[#EFF3EF]">
        <label htmlFor="filter-supplier" className="block font-display text-sm font-semibold text-[#132219] mb-2">
          Nhà cung cấp / HTX
        </label>
        <select
          id="filter-supplier"
          value={filters.supplierId}
          onChange={(e) => setFilters((f) => ({ ...f, supplierId: e.target.value }))}
          className="w-full h-11 px-3 rounded-lg bg-white border border-[#DCE4DC] text-sm text-[#132219]"
        >
          <option value="all">Tất cả nhà cung cấp</option>
          {SUPPLIERS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Tình trạng hàng */}
      <div className="pt-5 border-t border-[#EFF3EF]">
        <label className="flex items-center gap-3 cursor-pointer py-1">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))}
            className="w-4 h-4 accent-[#1B6B3A] rounded"
          />
          <span className="text-sm font-medium text-[#132219]">Chỉ hiện sản phẩm còn hàng</span>
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full min-h-[42px] px-4 py-2 rounded-lg border border-[#C6D4C7] text-sm font-medium text-[#132219] hover:bg-[#F4F7F4] inline-flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Đặt lại bộ lọc</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 lg:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#DCE4DC]">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#132219]">
            Danh mục nông sản GF Mall
          </h1>
          <p className="mt-1 text-sm sm:text-base text-[#516358]">
            Tìm kiếm theo tên sản phẩm, vùng miền hoặc hợp tác xã cung cấp.
          </p>
        </div>

        {/* Search + Sort toolbar */}
        <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search
              className="w-4 h-4 text-[#6B7E72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
              placeholder="Tìm tên nông sản hoặc HTX..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#DCE4DC] text-sm text-[#132219] focus:border-[#1B6B3A] focus:outline-none"
              aria-label="Tìm theo tên sản phẩm hoặc nhà cung cấp"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden min-h-[44px] px-4 rounded-xl bg-white border border-[#DCE4DC] text-sm font-semibold text-[#132219] inline-flex items-center gap-2 whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
              <span>Bộ lọc</span>
            </button>

            <select
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((f) => ({ ...f, sortBy: e.target.value as typeof f.sortBy }))
              }
              aria-label="Sắp xếp sản phẩm"
              className="flex-1 sm:flex-none h-11 px-3.5 rounded-xl bg-white border border-[#DCE4DC] text-sm text-[#132219]"
            >
              <option value="popular">Phổ biến nhất</option>
              <option value="newest">Mới nhất</option>
              <option value="price-asc">Giá: Thấp đến cao</option>
              <option value="price-desc">Giá: Cao đến thấp</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quick horizontal category strip for 1-thumb mobile filtering */}
      <div className="lg:hidden mt-4 flex overflow-x-auto gap-2 pb-1 -mx-3.5 px-3.5 no-scrollbar">
        <button
          type="button"
          onClick={() => setFilters((f) => ({ ...f, category: 'all' }))}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
            filters.category === 'all'
              ? 'bg-[#1B6B3A] text-white border-[#1B6B3A]'
              : 'bg-white text-[#3C4F43] border-[#DCE4DC]'
          }`}
        >
          Tất cả ({approvedProducts.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setFilters((f) => ({ ...f, category: cat.id as CategoryId }))}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors ${
              filters.category === cat.id
                ? 'bg-[#1B6B3A] text-white border-[#1B6B3A]'
                : 'bg-white text-[#3C4F43] border-[#DCE4DC]'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>

      {/* Main layout: Sidebar filters + Product grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="bg-white border border-[#DCE4DC] rounded-xl p-5 sticky top-24">
            {filterPanelContent}
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm text-[#516358]">
            <p className="tabular-nums">
              Hiển thị <strong className="text-[#132219]">{filteredProducts.length}</strong> nông sản
              {filters.search.trim() ? ` cho từ khóa “${filters.search.trim()}”` : ''}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-[#1B6B3A] hover:underline"
              >
                Xóa tất cả bộ lọc
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#DCE4DC] rounded-2xl p-10 text-center">
              <p className="font-display text-lg font-semibold text-[#132219]">
                Không tìm thấy nông sản phù hợp
              </p>
              <p className="mt-2 text-sm text-[#516358] max-w-md mx-auto">
                Hãy thử bỏ bớt bộ lọc vùng miền, khoảng giá hoặc tìm bằng từ khóa ngắn hơn (ví dụ:
                “Đà Lạt”, “gạo”, “xoài”, “mật ong”).
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold hover:bg-[#14532D] inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Xem lại toàn bộ nông sản</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter Bottom Sheet */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="Lọc nông sản"
        >
          <div
            className="fixed inset-0 bg-[#132219]/45 backdrop-blur-[1px]"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-full bg-white max-h-[85vh] rounded-t-3xl flex flex-col shadow-2xl">
            <div className="pt-2.5 pb-1 flex justify-center">
              <div className="w-10 h-1.5 rounded-full bg-[#DCE4DC]" />
            </div>
            <div className="px-5 py-3 border-b border-[#EFF3EF] flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#132219]">Lọc nông sản</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-[#F4F7F4]"
                aria-label="Đóng bộ lọc"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">{filterPanelContent}</div>
            <div className="p-4 border-t border-[#DCE4DC] bg-white pb-safe">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full min-h-[48px] rounded-xl bg-[#1B6B3A] text-white font-semibold text-sm active:scale-[0.98]"
              >
                Xem {filteredProducts.length} kết quả
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
