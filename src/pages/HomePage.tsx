import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, REGIONS, SUPPLIERS } from '../data/constants';
import { GENERATED_PHOTOS } from '../data/artwork';
import { ProductCard } from '../components/ProductCard';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { RegionId } from '../types';

type ShowcaseTab = 'featured' | 'promo' | 'seasonal' | 'new';

export const HomePage: React.FC = () => {
  const { approvedProducts, navigate, openCatalogWithFilter } = useStore();
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('featured');
  const [activeRegion, setActiveRegion] = useState<RegionId>('tay-nguyen');

  const showcaseProducts = useMemo(() => {
    let list = approvedProducts;
    if (activeTab === 'featured') list = approvedProducts.filter((p) => p.isFeatured);
    else if (activeTab === 'promo') list = approvedProducts.filter((p) => p.isPromo || (p.originalPrice && p.originalPrice > p.price));
    else if (activeTab === 'seasonal') list = approvedProducts.filter((p) => p.isSeasonal);
    else if (activeTab === 'new') list = [...approvedProducts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return list.slice(0, 8);
  }, [approvedProducts, activeTab]);

  const regionalProducts = useMemo(() => {
    return approvedProducts.filter((p) => p.region === activeRegion).slice(0, 4);
  }, [approvedProducts, activeRegion]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of approvedProducts) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [approvedProducts]);

  const showcaseTabs: { id: ShowcaseTab; label: string }[] = [
    { id: 'featured', label: 'Nổi bật' },
    { id: 'promo', label: 'Ưu đãi mùa vụ' },
    { id: 'seasonal', label: 'Đang chính vụ' },
    { id: 'new', label: 'Mới thu hoạch' },
  ];

  return (
    <div className="space-y-12 lg:space-y-20">
      {/* 1. Hero Banner — 2-column balanced split */}
      <section className="bg-white border-b border-[#DCE4DC]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#1B6B3A]">
                GF Mall — Green Farm Mall
              </p>
              <h1 className="mt-2 sm:mt-3 font-display text-[clamp(1.85rem,4vw,3.5rem)] font-bold tracking-tight text-[#132219] leading-[1.12] text-balance">
                Kết nối nông sản – Vươn xa thị trường
              </h1>
              <p className="mt-3 sm:mt-5 text-sm sm:text-lg text-[#516358] leading-relaxed max-w-xl">
                Đặt mua trực tiếp rau củ, trái cây, gạo đặc sản và sản phẩm địa phương từ nông dân và
                hợp tác xã. Rõ ràng vùng trồng, minh bạch hành trình giao nhận cho hàng tươi sống.
              </p>

              <div className="mt-5 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => openCatalogWithFilter({})}
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl sm:rounded-lg bg-[#1B6B3A] text-white font-semibold text-base inline-flex items-center justify-center gap-2 hover:bg-[#14532D] active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <span>Mua nông sản</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('supplier')}
                  className="w-full sm:w-auto min-h-[46px] sm:min-h-[48px] px-6 py-3 rounded-xl sm:rounded-lg bg-white border border-[#C6D4C7] text-[#132219] font-semibold text-sm sm:text-base hover:bg-[#F4F7F4] transition-colors whitespace-nowrap"
                >
                  Khu vực nhà cung cấp
                </button>
              </div>

              {/* Clean quantitative trust strip (unboxed, claim-adjacent) */}
              <div className="mt-6 sm:mt-10 pt-5 sm:pt-6 border-t border-[#EFF3EF] grid grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#132219] tabular-nums">
                    {approvedProducts.length}+
                  </p>
                  <p className="text-xs sm:text-sm text-[#516358] mt-0.5">Mặt hàng chọn lọc</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#132219] tabular-nums">
                    {SUPPLIERS.length} HTX
                  </p>
                  <p className="text-xs sm:text-sm text-[#516358] mt-0.5">Nhà vườn liên kết</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#132219] tabular-nums">
                    24–48h
                  </p>
                  <p className="text-xs sm:text-sm text-[#516358] mt-0.5">Giao mát từ vườn</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[210px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#DCE4DC] bg-[#EFF3EF]">
                <ImageWithFallback
                  src={GENERATED_PHOTOS.heroFarm}
                  alt="Nông trại xanh cao nguyên buổi sáng với khay rau củ quả tươi thu hoạch của GF Mall"
                  fallbackTitle="Nông trại cao nguyên GF Mall"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#132219]/80 via-[#132219]/35 to-transparent p-4 sm:p-6">
                  <p className="text-xs text-white/85">Thu hoạch trực tiếp từ nhà vườn liên kết</p>
                  <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                    Miễn phí giao hàng lạnh từ 300.000đ · Mã ưu đãi GFMALL10
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 6-Category Quick Strip — horizontal snap scroll on mobile */}
          <div className="mt-7 sm:mt-10 pt-6 sm:pt-8 border-t border-[#EFF3EF]">
            <div className="flex items-center justify-between gap-4 mb-3.5 sm:mb-4">
              <h2 className="font-display text-base sm:text-lg font-semibold text-[#132219]">
                Khám phá theo nhóm nông sản
              </h2>
              <button
                type="button"
                onClick={() => openCatalogWithFilter({})}
                className="text-sm font-medium text-[#1B6B3A] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>Xem tất cả</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 lg:grid-cols-6 sm:gap-3 no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => openCatalogWithFilter({ category: cat.id })}
                  className="snap-start shrink-0 w-[138px] sm:w-auto text-left p-3.5 sm:p-4 rounded-xl bg-[#F7F9F7] border border-[#DCE4DC] hover:border-[#1B6B3A] hover:bg-white active:scale-[0.98] transition-all min-h-[76px] sm:min-h-[84px] flex flex-col justify-between"
                >
                  <span className="font-display text-sm sm:text-[15px] font-semibold text-[#132219] leading-snug">
                    {cat.name}
                  </span>
                  <span className="text-xs text-[#516358] mt-1.5 tabular-nums">
                    {categoryCounts[cat.id] || 0} sản phẩm
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured / Seasonal / Promos / New Collection */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 sm:mb-7">
          <div>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-[#132219]">
              Nông sản tuyển chọn hôm nay
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#516358]">
              Cập nhật theo mùa vụ, ưu đãi trực tiếp từ hợp tác xã và lô mới thu hoạch.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc nhanh bộ sưu tập nông sản"
            className="flex items-center gap-1 p-1 bg-[#EFF3EF] rounded-xl overflow-x-auto no-scrollbar max-w-full"
          >
            {showcaseTabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                  activeTab === tab.id
                    ? 'bg-white text-[#1B6B3A] shadow-xs'
                    : 'text-[#516358] hover:text-[#132219]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {showcaseProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-7 text-center">
          <button
            type="button"
            onClick={() => openCatalogWithFilter({})}
            className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 rounded-xl sm:rounded-lg bg-white border border-[#C6D4C7] text-[#132219] text-sm font-semibold hover:border-[#1B6B3A] hover:text-[#1B6B3A] transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>Xem toàn bộ {approvedProducts.length} sản phẩm</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 3. Regional Specialties Explorer */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#DCE4DC] rounded-2xl p-4 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#EFF3EF]">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#1B6B3A]">Bản đồ nông sản Việt</p>
              <h2 className="mt-1 font-display text-xl sm:text-3xl font-bold text-[#132219]">
                Đặc sản theo vùng miền
              </h2>
              <p className="mt-1 text-sm sm:text-base text-[#516358]">
                Chọn vùng nguyên liệu để xem sản vật đặc trưng tại từng địa phương.
              </p>
            </div>

            <div className="flex overflow-x-auto no-scrollbar gap-2 pb-0.5">
              {REGIONS.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setActiveRegion(region.id)}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeRegion === region.id
                      ? 'bg-[#1B6B3A] text-white'
                      : 'bg-[#F4F7F4] text-[#3C4F43] hover:bg-[#E7EFE8]'
                  }`}
                >
                  {region.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#516358]">
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#1B6B3A] shrink-0" aria-hidden="true" />
              <span>
                Vùng nổi bật:{' '}
                <strong className="text-[#132219] font-medium">
                  {REGIONS.find((r) => r.id === activeRegion)?.provincesHighlight}
                </strong>
              </span>
            </p>
            <button
              type="button"
              onClick={() => openCatalogWithFilter({ region: activeRegion })}
              className="font-medium text-[#1B6B3A] hover:underline whitespace-nowrap"
            >
              Xem thêm {REGIONS.find((r) => r.id === activeRegion)?.name}
            </button>
          </div>

          <div className="mt-5 sm:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {regionalProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. How GF Mall Connects Farmers & Buyers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#DCE4DC] bg-[#EFF3EF]">
              <ImageWithFallback
                src={GENERATED_PHOTOS.coopPacking}
                alt="Xã viên hợp tác xã phân loại rau củ và trái cây vào thùng giấy giao hàng GF Mall"
                fallbackTitle="Đóng gói tại hợp tác xã GF Mall"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#1B6B3A]">Mô hình kết nối trực tiếp</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#132219] text-balance">
              Từ vườn trồng đến bàn ăn, rõ ràng từng chặng
            </h2>
            <p className="mt-3 text-base text-[#516358] leading-relaxed">
              GF Mall rút ngắn khâu trung gian để nông dân và hợp tác xã giữ trọn giá trị mùa vụ,
              đồng thời giúp người tiêu dùng dễ dàng kiểm tra xuất xứ trước khi đặt mua.
            </p>

            <ol className="mt-6 space-y-4">
              <li className="flex gap-4 items-start">
                <span className="font-mono text-sm font-semibold text-[#1B6B3A] pt-0.5 shrink-0">
                  01.
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#132219]">
                    Kết nối trực tiếp nông dân và hợp tác xã
                  </h3>
                  <p className="text-sm text-[#516358] mt-0.5">
                    Mỗi mặt hàng hiển thị rõ đơn vị cung ứng, vùng trồng và thông tin mùa vụ thực tế.
                  </p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="font-mono text-sm font-semibold text-[#1B6B3A] pt-0.5 shrink-0">
                  02.
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#132219]">
                    Truy xuất hành trình 6 bước minh bạch
                  </h3>
                  <p className="text-sm text-[#516358] mt-0.5">
                    Xem nhanh mã QR minh họa và nhật ký từ vùng trồng, chăm sóc, thu hoạch đến vận chuyển.
                  </p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="font-mono text-sm font-semibold text-[#1B6B3A] pt-0.5 shrink-0">
                  03.
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#132219]">
                    Đóng gói và giao nhận phù hợp hàng tươi sống
                  </h3>
                  <p className="text-sm text-[#516358] mt-0.5">
                    Thùng thoáng khí lót bảo ôn hạn chế dập nát, theo dõi đơn minh bạch qua 7 trạng thái.
                  </p>
                </div>
              </li>
            </ol>

            <div className="mt-7 pt-6 border-t border-[#DCE4DC] flex flex-wrap gap-6 text-sm text-[#3C4F43]">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
                Hỗ trợ đổi bù trong 24h nếu hàng dập hỏng
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
                Giao mát nội &amp; liên tỉnh
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
