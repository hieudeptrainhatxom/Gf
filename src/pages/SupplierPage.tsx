import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  LogOut,
  Package,
  PlusCircle,
  Store,
  Upload,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, REGIONS, SUPPLIERS, formatCurrency } from '../data/constants';
import { GALLERY_SCENES, GENERATED_PHOTOS, PRODUCT_ARTWORK } from '../data/artwork';
import { CategoryId, ORDER_STATUS_STEPS, OrderStatus, RegionId } from '../types';
import { ImageWithFallback } from '../components/ImageWithFallback';

type SupplierTab = 'products' | 'add-product' | 'orders';

const SAMPLE_IMAGE_PRESETS = [
  { label: 'Cà chua bi Đà Lạt', url: GENERATED_PHOTOS.dalatTomatoes },
  { label: 'Xoài Cát Hòa Lộc', url: GENERATED_PHOTOS.hoaLocMango },
  { label: 'Gạo thơm ST25', url: GENERATED_PHOTOS.st25Rice },
  { label: 'Mật ong Đắk Lắk', url: GENERATED_PHOTOS.daklakHoney },
  { label: 'Bơ sáp 034', url: PRODUCT_ARTWORK.avocado034 },
  { label: 'Cải bó xôi Baby', url: PRODUCT_ARTWORK.spinach },
];

export const SupplierPage: React.FC = () => {
  const {
    user,
    loginUser,
    logoutUser,
    products,
    orders,
    addSupplierProduct,
    updateSupplierProductStock,
    toggleApproveDemoProduct,
    advanceOrderStatus,
    showToast,
  } = useStore();

  const [selectedSupplierId, setSelectedSupplierId] = useState(SUPPLIERS[0].id);
  const [supplierAccountInput, setSupplierAccountInput] = useState('htx.dalat@gfmall-demo.vn');
  const [tab, setTab] = useState<SupplierTab>('products');

  // New Product Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<CategoryId>('rau-cu');
  const [region, setRegion] = useState<RegionId>('tay-nguyen');
  const [price, setPrice] = useState('65000');
  const [unit, setUnit] = useState('Hộp 500g');
  const [stock, setStock] = useState('30');
  const [origin, setOrigin] = useState('Đà Lạt, Lâm Đồng');
  const [description, setDescription] = useState('');
  const [traceCare, setTraceCare] = useState(
    'Tưới nhỏ giọt và bón phân hữu cơ sinh học theo nhật ký nhà vườn (mẫu demo).'
  );
  const [traceHarvest, setTraceHarvest] = useState('Thu hoạch sáng sớm trong ngày');
  const [tracePack, setTracePack] = useState('Đóng hộp giấy thoáng khí và dán mã lô truy xuất.');
  const [imageUrl, setImageUrl] = useState<string>(SAMPLE_IMAGE_PRESETS[0].url);
  const [formError, setFormError] = useState('');

  // Quick edit stock/price state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editStock, setEditStock] = useState('0');
  const [editPrice, setEditPrice] = useState('0');

  const isSupplierLoggedIn = user?.role === 'supplier';
  const activeSupplier = useMemo(
    () =>
      SUPPLIERS.find((s) => s.id === (user?.supplierId || selectedSupplierId)) || SUPPLIERS[0],
    [user?.supplierId, selectedSupplierId]
  );

  const supplierProducts = useMemo(() => {
    return products.filter((p) => p.supplierId === activeSupplier.id || p.approvalStatus === 'pending');
  }, [products, activeSupplier.id]);

  const handleSupplierLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const sup = SUPPLIERS.find((s) => s.id === selectedSupplierId) || SUPPLIERS[0];
    loginUser({
      id: `supplier-${sup.id}`,
      name: sup.name,
      email: supplierAccountInput.trim() || `${sup.id}@gfmall-demo.vn`,
      role: 'supplier',
      supplierId: sup.id,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Ảnh tải lên nên nhỏ hơn 2MB để lưu mượt trên trình duyệt.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(price);
    const parsedStock = Number(stock);

    if (name.trim().length < 4) {
      setFormError('Vui lòng nhập tên sản phẩm ít nhất 4 ký tự.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 5000) {
      setFormError('Giá bán tối thiểu là 5.000đ.');
      return;
    }
    if (!Number.isFinite(parsedStock) || parsedStock < 0) {
      setFormError('Số lượng tồn kho không hợp lệ.');
      return;
    }
    if (!origin.trim() || description.trim().length < 10) {
      setFormError('Vui lòng điền vùng trồng và mô tả sản phẩm tối thiểu 10 ký tự.');
      return;
    }

    setFormError('');
    const lotCode = `GFM-NEW-${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toLocaleDateString('vi-VN');

    addSupplierProduct({
      name: name.trim(),
      category,
      region,
      price: parsedPrice,
      unit: unit.trim() || 'Phần 500g',
      specification: `${unit.trim() || 'Phần 500g'} — đóng gói trực tiếp tại ${activeSupplier.name}`,
      stock: parsedStock,
      supplierId: activeSupplier.id,
      supplierName: activeSupplier.name,
      supplierLocation: activeSupplier.province,
      origin: origin.trim(),
      seasonOrHarvest: traceHarvest.trim() || `Thu hoạch ${today}`,
      description: description.trim(),
      preservationNote: 'Bảo quản nơi thoáng mát hoặc ngăn mát tủ lạnh tùy loại nông sản.',
      images: [
        {
          url: imageUrl,
          alt: name.trim(),
          caption: `Ảnh do ${activeSupplier.name} đăng tải`,
        },
        {
          url: GALLERY_SCENES.traceabilityCard(origin.trim(), lotCode),
          alt: `Tem truy xuất mẫu cho ${name.trim()}`,
        },
      ],
      traceability: {
        lotCode,
        harvestDate: today,
        demoCertNote: 'Thông tin nhà cung cấp tự khai báo (dữ liệu minh họa bản demo).',
        steps: [
          {
            stage: 'Vùng trồng',
            date: 'Mùa vụ 2026',
            location: origin.trim(),
            detail: `Trồng tại vùng nguyên liệu của ${activeSupplier.name}.`,
          },
          {
            stage: 'Chăm sóc',
            date: 'Trong mùa vụ',
            location: origin.trim(),
            detail: traceCare.trim(),
          },
          {
            stage: 'Thu hoạch',
            date: today,
            location: origin.trim(),
            detail: traceHarvest.trim(),
          },
          {
            stage: 'Sơ chế',
            date: today,
            location: activeSupplier.name,
            detail: 'Phân loại thủ công và làm sạch trước khi đóng gói.',
          },
          {
            stage: 'Đóng gói',
            date: today,
            location: activeSupplier.name,
            detail: tracePack.trim(),
          },
          {
            stage: 'Vận chuyển',
            date: 'Giao trong 24–48 giờ',
            location: 'Mạng lưới GF Mall',
            detail: 'Bàn giao xe mát vận chuyển đến người tiêu dùng.',
          },
        ],
      },
      isNew: true,
    });

    setName('');
    setDescription('');
    setTab('products');
  };

  if (!isSupplierLoggedIn) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <div className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#E9F3EC] text-[#1B6B3A] flex items-center justify-center shrink-0">
              <Store className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1B6B3A]">Cổng nhà cung cấp (Demo)</p>
              <h1 className="mt-0.5 font-display text-2xl font-bold text-[#132219]">
                Đăng nhập Hợp tác xã &amp; Nhà vườn
              </h1>
              <p className="mt-1 text-sm text-[#516358]">
                Quản lý đơn hàng, cập nhật tồn kho và đăng bán nông sản mới kèm thông tin truy xuất nguồn gốc.
              </p>
            </div>
          </div>

          <form onSubmit={handleSupplierLogin} className="space-y-4">
            <div>
              <label htmlFor="sup-select" className="block text-sm font-medium text-[#132219] mb-1">
                Chọn hợp tác xã / nhà vườn demo
              </label>
              <select
                id="sup-select"
                value={selectedSupplierId}
                onChange={(e) => setSelectedSupplierId(e.target.value)}
                className="w-full h-11 px-3 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm text-[#132219]"
              >
                {SUPPLIERS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.province})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="sup-account" className="block text-sm font-medium text-[#132219] mb-1">
                Email hoặc SĐT quản trị (demo)
              </label>
              <input
                id="sup-account"
                type="text"
                value={supplierAccountInput}
                onChange={(e) => setSupplierAccountInput(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-lg bg-[#1B6B3A] text-white font-semibold text-base hover:bg-[#14532D] transition-colors"
            >
              Vào trang quản lý nhà cung cấp
            </button>
          </form>

          <p className="text-xs text-[#516358] leading-relaxed">
            Đây là giao diện mô phỏng dành cho đối tác cung ứng trên GF Mall. Sản phẩm mới đăng sẽ
            hiển thị trạng thái <strong>Chờ kiểm duyệt</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-8">
      {/* Supplier Header */}
      <div className="bg-white border border-[#DCE4DC] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#1B6B3A] text-white flex items-center justify-center shrink-0">
            <Store className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1B6B3A]">
              Khu vực nhà cung cấp (Chế độ Demo) · {activeSupplier.type}
            </p>
            <h1 className="font-display text-2xl font-bold text-[#132219]">
              {activeSupplier.name}
            </h1>
            <p className="text-sm text-[#516358] mt-0.5">
              {activeSupplier.province} · {activeSupplier.farmerCount} hộ nông dân liên kết
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={logoutUser}
          className="min-h-[42px] px-4 rounded-lg border border-[#DCE4DC] text-sm font-semibold text-[#132219] hover:border-[#B91C1C] hover:text-[#B91C1C] inline-flex items-center gap-2 self-start md:self-center"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          <span>Thoát chế độ nhà cung cấp</span>
        </button>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#DCE4DC] rounded-xl p-5">
          <p className="text-xs text-[#516358]">Sản phẩm đang quản lý</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#132219] tabular-nums">
            {supplierProducts.length}
          </p>
        </div>
        <div className="bg-white border border-[#DCE4DC] rounded-xl p-5">
          <p className="text-xs text-[#516358]">Đang chờ kiểm duyệt</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#B45309] tabular-nums">
            {supplierProducts.filter((p) => p.approvalStatus === 'pending').length}
          </p>
        </div>
        <div className="bg-white border border-[#DCE4DC] rounded-xl p-5">
          <p className="text-xs text-[#516358]">Tổng đơn hàng hệ thống</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#1B6B3A] tabular-nums">
            {orders.length}
          </p>
        </div>
        <div className="bg-white border border-[#DCE4DC] rounded-xl p-5">
          <p className="text-xs text-[#516358]">Hết hàng cần nhập</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#132219] tabular-nums">
            {supplierProducts.filter((p) => p.stock <= 0).length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'products' as const, label: 'Quản lý sản phẩm', icon: Package },
          { id: 'add-product' as const, label: 'Đăng nông sản mới', icon: PlusCircle },
          { id: 'orders' as const, label: `Đơn hàng (${orders.length})`, icon: CheckCircle2 },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
                tab === item.id
                  ? 'bg-[#1B6B3A] text-white'
                  : 'bg-white border border-[#DCE4DC] text-[#3C4F43] hover:border-[#1B6B3A]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Manage Products */}
      {tab === 'products' && (
        <section className="bg-white border border-[#DCE4DC] rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-[#EFF3EF] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#132219]">
                Danh sách nông sản của hợp tác xã
              </h2>
              <p className="text-xs sm:text-sm text-[#516358]">
                Cập nhật giá bán, tồn kho hoặc theo dõi sản phẩm mới đang chờ kiểm duyệt.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTab('add-product')}
              className="min-h-[42px] px-4 rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Thêm sản phẩm</span>
            </button>
          </div>

          <div className="divide-y divide-[#EFF3EF]">
            {supplierProducts.map((prod) => {
              const isEditing = editingId === prod.id;
              return (
                <div
                  key={prod.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#EFF3EF] border border-[#DCE4DC] shrink-0">
                      <ImageWithFallback
                        src={prod.images[0]?.url || ''}
                        alt={prod.name}
                        fallbackTitle={prod.name}
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#132219]">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-[#516358] mt-0.5">
                        {prod.unit} · {prod.origin} · Mã lô {prod.traceability.lotCode}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs">
                        {prod.approvalStatus === 'pending' ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#B45309]">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            Chờ kiểm duyệt
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#1B6B3A]">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Đang hiển thị bán
                          </span>
                        )}
                        <span className="text-[#516358] tabular-nums">
                          Tồn kho: <strong className="text-[#132219]">{prod.stock}</strong>
                        </span>
                        <span className="text-[#516358] tabular-nums">
                          Giá: <strong className="text-[#1B6B3A]">{formatCurrency(prod.price)}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {isEditing ? (
                      <>
                        <input
                          type="number"
                          min={0}
                          value={editStock}
                          onChange={(e) => setEditStock(e.target.value)}
                          className="w-24 h-10 px-2.5 rounded-lg border border-[#DCE4DC] text-sm tabular-nums"
                          aria-label="Tồn kho mới"
                          placeholder="Tồn kho"
                        />
                        <input
                          type="number"
                          min={1000}
                          step={1000}
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="w-28 h-10 px-2.5 rounded-lg border border-[#DCE4DC] text-sm tabular-nums"
                          aria-label="Giá mới"
                          placeholder="Giá bán"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            updateSupplierProductStock(
                              prod.id,
                              Number(editStock) || 0,
                              Number(editPrice) || prod.price
                            );
                            setEditingId(null);
                          }}
                          className="h-10 px-3.5 rounded-lg bg-[#1B6B3A] text-white text-xs font-semibold"
                        >
                          Lưu
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="h-10 px-3 rounded-lg border border-[#DCE4DC] text-xs font-medium"
                        >
                          Hủy
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(prod.id);
                            setEditStock(String(prod.stock));
                            setEditPrice(String(prod.price));
                          }}
                          className="min-h-[38px] px-3.5 rounded-lg border border-[#C6D4C7] text-xs font-semibold text-[#132219] hover:border-[#1B6B3A]"
                        >
                          Sửa giá / kho
                        </button>
                        {prod.approvalStatus === 'pending' && (
                          <button
                            type="button"
                            onClick={() => toggleApproveDemoProduct(prod.id)}
                            className="min-h-[38px] px-3.5 rounded-lg bg-[#E9F3EC] text-[#14532D] text-xs font-semibold hover:bg-[#D7EBDD]"
                          >
                            Duyệt thử lên sàn (Demo)
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Tab 2: Add New Product (Pending Review) */}
      {tab === 'add-product' && (
        <section className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#132219]">
            Đăng sản phẩm nông sản mới
          </h2>
          <p className="mt-1 text-sm text-[#516358]">
            Sản phẩm sau khi gửi sẽ ở trạng thái <strong>Chờ kiểm duyệt</strong> để đảm bảo thông tin nguồn gốc rõ ràng.
          </p>

          <form onSubmit={handleCreateProduct} className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Image Picker */}
            <div className="lg:col-span-4 space-y-4">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EFF3EF] border border-[#DCE4DC]">
                <ImageWithFallback src={imageUrl} alt="Xem trước ảnh sản phẩm mới" fallbackTitle={name || 'Ảnh sản phẩm'} />
              </div>

              <label className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-[#C6D4C7] text-sm font-semibold text-[#132219] hover:border-[#1B6B3A] flex items-center justify-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
                <span>Tải ảnh từ máy tính / điện thoại</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>

              <div>
                <p className="text-xs font-medium text-[#516358] mb-2">Hoặc chọn nhanh ảnh minh họa mẫu:</p>
                <div className="grid grid-cols-3 gap-2">
                  {SAMPLE_IMAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setImageUrl(preset.url)}
                      className={`aspect-[4/3] rounded-lg overflow-hidden border-2 ${
                        imageUrl === preset.url ? 'border-[#1B6B3A]' : 'border-transparent'
                      }`}
                      title={preset.label}
                    >
                      <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product & Traceability Fields */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="sp-name" className="block text-sm font-medium text-[#132219] mb-1">
                  Tên sản phẩm *
                </label>
                <input
                  id="sp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Xà lách thủy canh Đà Lạt thu hoạch sáng"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                />
              </div>

              <div>
                <label htmlFor="sp-cat" className="block text-sm font-medium text-[#132219] mb-1">
                  Danh mục *
                </label>
                <select
                  id="sp-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryId)}
                  className="w-full h-11 px-3 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sp-region" className="block text-sm font-medium text-[#132219] mb-1">
                  Vùng miền *
                </label>
                <select
                  id="sp-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as RegionId)}
                  className="w-full h-11 px-3 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                >
                  {REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sp-price" className="block text-sm font-medium text-[#132219] mb-1">
                  Giá bán (VNĐ) *
                </label>
                <input
                  id="sp-price"
                  type="number"
                  min={5000}
                  step={1000}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="sp-unit" className="block text-sm font-medium text-[#132219] mb-1">
                  Đơn vị bán *
                </label>
                <input
                  id="sp-unit"
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="Hộp 500g, Túi 1kg..."
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                />
              </div>

              <div>
                <label htmlFor="sp-stock" className="block text-sm font-medium text-[#132219] mb-1">
                  Số lượng tồn kho *
                </label>
                <input
                  id="sp-stock"
                  type="number"
                  min={0}
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="sp-origin" className="block text-sm font-medium text-[#132219] mb-1">
                  Vùng trồng / Xuất xứ *
                </label>
                <input
                  id="sp-origin"
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="Xã Xuân Thọ, Đà Lạt, Lâm Đồng"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="sp-desc" className="block text-sm font-medium text-[#132219] mb-1">
                  Mô tả sản phẩm *
                </label>
                <textarea
                  id="sp-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Mô tả hương vị, đặc điểm canh tác và cách dùng ngon nhất..."
                  className="w-full p-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                />
              </div>

              <div className="sm:col-span-2 pt-3 border-t border-[#EFF3EF]">
                <h3 className="font-display text-base font-bold text-[#132219] mb-3">
                  Thông tin truy xuất nguồn gốc (mẫu demo)
                </h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={traceCare}
                    onChange={(e) => setTraceCare(e.target.value)}
                    placeholder="Quy trình chăm sóc tại vườn"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                  />
                  <input
                    type="text"
                    value={traceHarvest}
                    onChange={(e) => setTraceHarvest(e.target.value)}
                    placeholder="Thời điểm / mùa vụ thu hoạch"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                  />
                  <input
                    type="text"
                    value={tracePack}
                    onChange={(e) => setTracePack(e.target.value)}
                    placeholder="Quy cách sơ chế & đóng gói"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                  />
                </div>
              </div>

              {formError && <p className="sm:col-span-2 text-sm text-[#B91C1C]">{formError}</p>}

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="min-h-[48px] px-7 rounded-lg bg-[#1B6B3A] text-white font-semibold text-base hover:bg-[#14532D]"
                >
                  Gửi sản phẩm chờ kiểm duyệt
                </button>
              </div>
            </div>
          </form>
        </section>
      )}

      {/* Tab 3: Supplier Order Management */}
      {tab === 'orders' && (
        <section className="bg-white border border-[#DCE4DC] rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-[#EFF3EF]">
            <h2 className="font-display text-lg font-bold text-[#132219]">
              Quản lý đơn hàng &amp; cập nhật trạng thái giao nhận
            </h2>
            <p className="text-xs sm:text-sm text-[#516358]">
              Nhà cung cấp có thể xác nhận đơn, chuẩn bị hàng và cập nhật tiến độ cho khách theo dõi.
            </p>
          </div>

          {orders.length === 0 ? (
            <p className="p-8 text-center text-sm text-[#516358]">Chưa có đơn hàng nào cần xử lý.</p>
          ) : (
            <div className="divide-y divide-[#EFF3EF]">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#132219] tabular-nums">
                        {ord.orderCode}
                      </span>
                      <span className="text-xs text-[#516358]">·</span>
                      <span className="text-xs font-semibold text-[#1B6B3A]">{ord.status}</span>
                    </div>
                    <p className="text-xs text-[#516358]">
                      Khách: {ord.address.recipientName} ({ord.address.phone}) · {ord.address.province}
                    </p>
                    <p className="text-sm text-[#3C4F43]">
                      {ord.items.map((i) => `${i.productName} (×${i.quantity})`).join(', ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-bold text-sm text-[#132219] tabular-nums">
                      {formatCurrency(ord.total)}
                    </span>
                    <select
                      aria-label={`Cập nhật trạng thái đơn ${ord.orderCode}`}
                      value={ord.status}
                      onChange={(e) => advanceOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className="h-10 px-3 rounded-lg bg-[#F7F9F7] border border-[#C6D4C7] text-xs font-semibold text-[#132219]"
                    >
                      {ORDER_STATUS_STEPS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
