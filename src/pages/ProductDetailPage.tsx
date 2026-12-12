import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Star,
  Store,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, SUPPLIERS, formatCurrency } from '../data/constants';
import { generateDemoQrSvg } from '../data/artwork';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const {
    products,
    approvedProducts,
    selectedProductId,
    navigate,
    openCatalogWithFilter,
    addToCart,
    buyNow,
    reviews,
    addReview,
    user,
  } = useStore();

  const product = useMemo(
    () => products.find((p) => p.id === selectedProductId) || approvedProducts[0],
    [products, approvedProducts, selectedProductId]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
    setCommentInput('');
    setReviewError('');
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="font-display text-xl font-semibold text-[#132219]">
          Không tìm thấy thông tin sản phẩm
        </p>
        <button
          type="button"
          onClick={() => navigate('catalog')}
          className="mt-4 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold"
        >
          Quay lại danh sách nông sản
        </button>
      </div>
    );
  }

  const categoryName = CATEGORIES.find((c) => c.id === product.category)?.name || 'Nông sản';
  const supplier = SUPPLIERS.find((s) => s.id === product.supplierId);
  const isOutOfStock = product.stock <= 0;
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const qrDataUrl = useMemo(
    () => generateDemoQrSvg(`GFMALL-TRACE-${product.traceability.lotCode}-${product.id}`, '#132219'),
    [product.traceability.lotCode, product.id]
  );

  const relatedProducts = useMemo(
    () =>
      approvedProducts
        .filter((p) => p.id !== product.id && p.category === product.category)
        .slice(0, 4),
    [approvedProducts, product]
  );

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentInput.trim().length < 6) {
      setReviewError('Vui lòng nhập nhận xét ít nhất 6 ký tự để chia sẻ trải nghiệm của bạn.');
      return;
    }
    setReviewError('');
    addReview({
      productId: product.id,
      rating: ratingInput,
      comment: commentInput,
    });
    setCommentInput('');
    setRatingInput(5);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10 space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Đường dẫn" className="flex flex-wrap items-center gap-2 text-sm text-[#516358]">
        <button
          type="button"
          onClick={() => navigate('catalog')}
          className="inline-flex items-center gap-1.5 text-[#1B6B3A] font-medium hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Danh sách nông sản</span>
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => openCatalogWithFilter({ category: product.category })}
          className="hover:text-[#132219]"
        >
          {categoryName}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#132219] font-medium truncate max-w-xs sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main Purchase Section: Sticky Gallery Left + Contiguous Purchase Module Right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFF3EF] border border-[#DCE4DC]">
            <ImageWithFallback
              src={product.images[activeImageIdx]?.url || product.images[0]?.url || ''}
              alt={product.images[activeImageIdx]?.alt || product.name}
              fallbackTitle={product.name}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          {product.images[activeImageIdx]?.caption && (
            <p className="text-xs text-[#516358]">{product.images[activeImageIdx].caption}</p>
          )}

          {product.images.length > 1 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-1">
              {product.images.map((img, idx) => (
                <button
                  key={`${product.id}-img-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-colors bg-[#EFF3EF] ${
                    activeImageIdx === idx
                      ? 'border-[#1B6B3A]'
                      : 'border-transparent hover:border-[#B8CBB9]'
                  }`}
                  aria-label={`Xem hình ảnh ${idx + 1} của ${product.name}`}
                >
                  <ImageWithFallback
                    src={img.url}
                    alt={img.alt}
                    fallbackTitle={product.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Purchase Module */}
        <div className="lg:col-span-6 bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#516358]">
              <span>{categoryName}</span>
              <span aria-hidden="true">·</span>
              <span>Xuất xứ: {product.origin}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#132219] font-medium tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#B45309] text-[#B45309]" aria-hidden="true" />
                {product.rating.toFixed(1)} ({productReviews.length} đánh giá)
              </span>
            </div>

            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#132219] leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-[#1B6B3A] tabular-nums">
                {formatCurrency(product.price)}
              </span>
              <span className="text-sm text-[#516358]">/ {product.unit}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-base text-[#738479] line-through tabular-nums">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <p className="text-base text-[#3C4F43] leading-relaxed">{product.description}</p>

          {/* Key Specifications */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#EFF3EF] text-sm">
            <div>
              <dt className="text-[#516358]">Quy cách đóng gói</dt>
              <dd className="font-medium text-[#132219] mt-0.5">{product.specification}</dd>
            </div>
            <div>
              <dt className="text-[#516358]">Mùa vụ / Thu hoạch</dt>
              <dd className="font-medium text-[#132219] mt-0.5">{product.seasonOrHarvest}</dd>
            </div>
            <div>
              <dt className="text-[#516358]">Tình trạng kho</dt>
              <dd
                className={`font-semibold mt-0.5 tabular-nums ${
                  isOutOfStock ? 'text-[#B91C1C]' : 'text-[#1B6B3A]'
                }`}
              >
                {isOutOfStock ? 'Tạm hết hàng' : `Còn hàng (${product.stock} phần)`}
              </dd>
            </div>
            <div>
              <dt className="text-[#516358]">Hướng dẫn bảo quản</dt>
              <dd className="font-medium text-[#132219] mt-0.5">{product.preservationNote}</dd>
            </div>
          </dl>

          {/* Quantity & Primary Purchase CTAs */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-[#132219]">Số lượng:</span>
              <div className="inline-flex items-center border border-[#C6D4C7] rounded-lg bg-[#F7F9F7]">
                <button
                  type="button"
                  disabled={isOutOfStock || quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center text-[#132219] hover:bg-[#E9F3EC] disabled:opacity-40 rounded-l-lg"
                  aria-label="Giảm số lượng"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold text-base tabular-nums text-[#132219]">
                  {isOutOfStock ? 0 : quantity}
                </span>
                <button
                  type="button"
                  disabled={isOutOfStock || quantity >= product.stock}
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="w-11 h-11 flex items-center justify-center text-[#132219] hover:bg-[#E9F3EC] disabled:opacity-40 rounded-r-lg"
                  aria-label="Tăng số lượng"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {!isOutOfStock && (
                <span className="text-sm text-[#516358] tabular-nums">
                  Tạm tính: <strong className="text-[#132219]">{formatCurrency(product.price * quantity)}</strong>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={isOutOfStock}
                onClick={() => addToCart(product.id, quantity, true)}
                className="min-h-[48px] px-5 py-3 rounded-lg border-2 border-[#1B6B3A] text-[#1B6B3A] font-semibold text-base inline-flex items-center justify-center gap-2 hover:bg-[#E9F3EC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Thêm vào giỏ</span>
              </button>
              <button
                type="button"
                disabled={isOutOfStock}
                onClick={() => buyNow(product.id, quantity)}
                className="min-h-[48px] px-5 py-3 rounded-lg bg-[#1B6B3A] text-white font-semibold text-base hover:bg-[#14532D] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Mua ngay
              </button>
            </div>
          </div>

          {/* Supplier Information Box */}
          <div className="p-4 rounded-xl bg-[#F7F9F7] border border-[#DCE4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E9F3EC] text-[#1B6B3A] flex items-center justify-center shrink-0 mt-0.5">
                <Store className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-[#516358]">Đơn vị cung cấp</p>
                <p className="font-display font-semibold text-[#132219]">{product.supplierName}</p>
                <p className="text-xs text-[#516358] mt-0.5 inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#1B6B3A]" aria-hidden="true" />
                  {product.supplierLocation}
                  {supplier ? ` · ${supplier.farmerCount} nông hộ liên kết` : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openCatalogWithFilter({ supplierId: product.supplierId })}
              className="min-h-[40px] px-3.5 py-2 rounded-lg bg-white border border-[#C6D4C7] text-xs font-semibold text-[#132219] hover:border-[#1B6B3A] hover:text-[#1B6B3A] whitespace-nowrap self-start sm:self-center"
            >
              Xem hàng của HTX
            </button>
          </div>
        </div>
      </section>

      {/* Traceability Section (QR + 6-Stage Timeline) */}
      <section className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#EFF3EF]">
          <div>
            <p className="text-sm font-semibold text-[#1B6B3A]">Minh bạch nông sản</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#132219]">
              Truy xuất nguồn gốc sản phẩm
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#516358] bg-[#F4F7F4] px-3.5 py-2 rounded-lg border border-[#DCE4DC]">
            Thông tin truy xuất, mã QR và chứng nhận dưới đây là <strong>dữ liệu mẫu của bản demo</strong>,
            không khẳng định chứng nhận kiểm định thật.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* QR Card */}
          <div className="lg:col-span-4 bg-[#F7F9F7] border border-[#DCE4DC] rounded-xl p-6 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132219]">
              <QrCode className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
              <span>Mã QR truy xuất minh họa</span>
            </div>
            <div className="mt-4 p-3 bg-white rounded-xl border border-[#DCE4DC]">
              <img
                src={qrDataUrl}
                alt={`Mã QR truy xuất mẫu cho lô ${product.traceability.lotCode}`}
                className="w-40 h-40"
              />
            </div>
            <p className="mt-4 font-mono text-sm font-semibold text-[#132219] tabular-nums">
              Mã lô: {product.traceability.lotCode}
            </p>
            <p className="mt-1 text-xs text-[#516358]">
              Ngày thu hoạch mẫu: {product.traceability.harvestDate}
            </p>
            <p className="mt-3 pt-3 border-t border-[#DCE4DC] text-xs text-[#516358] leading-relaxed">
              {product.traceability.demoCertNote}
            </p>
          </div>

          {/* 6-Step Traceability Timeline */}
          <div className="lg:col-span-8">
            <ol className="space-y-4">
              {product.traceability.steps.map((step, index) => (
                <li
                  key={step.stage}
                  className="flex gap-4 p-4 rounded-xl bg-[#F7F9F7] border border-[#E5ECE6]"
                >
                  <div className="flex flex-col items-center shrink-0">
                    <span className="w-8 h-8 rounded-full bg-[#1B6B3A] text-white text-xs font-mono font-semibold flex items-center justify-center tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[#132219]">
                        {step.stage}
                      </h3>
                      <span className="text-xs text-[#516358]">
                        {step.date} · {step.location}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#3C4F43] leading-relaxed">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#EFF3EF]">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#132219]">
                Đánh giá từ khách hàng
              </h2>
              <p className="text-sm text-[#516358] mt-0.5 tabular-nums">
                Trung bình {product.rating.toFixed(1)}/5 sao · {productReviews.length} nhận xét
              </p>
            </div>
          </div>

          {productReviews.length === 0 ? (
            <p className="py-8 text-sm text-[#516358]">
              Chưa có nhận xét nào cho sản phẩm này. Hãy là người đầu tiên chia sẻ cảm nhận!
            </p>
          ) : (
            <ul className="divide-y divide-[#EFF3EF]">
              {productReviews.map((rev) => (
                <li key={rev.id} className="py-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[#132219]">{rev.userName}</span>
                      {rev.verifiedPurchase && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#1B6B3A]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Đã mua tại GF Mall
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-[#516358] tabular-nums">{rev.createdAt}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-0.5" aria-label={`${rev.rating} trên 5 sao`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= rev.rating
                            ? 'fill-[#B45309] text-[#B45309]'
                            : 'text-[#D1DDD3]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-[#3C4F43] leading-relaxed">{rev.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Write a review */}
        <div className="lg:col-span-5 bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8">
          <h3 className="font-display text-lg font-bold text-[#132219]">Viết nhận xét của bạn</h3>
          <p className="text-sm text-[#516358] mt-1">
            {user
              ? `Đang gửi đánh giá với tên ${user.name}.`
              : 'Bạn có thể gửi nhận xét nhanh ngay tại đây hoặc đăng nhập để gắn nhãn tài khoản.'}
          </p>

          <form onSubmit={handleSubmitReview} className="mt-5 space-y-4">
            <div>
              <span className="block text-sm font-medium text-[#132219] mb-2">Mức độ hài lòng</span>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRatingInput(star)}
                    className="w-10 h-10 rounded-lg border border-[#DCE4DC] flex items-center justify-center hover:border-[#B45309]"
                    aria-label={`Chọn ${star} sao`}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= ratingInput
                          ? 'fill-[#B45309] text-[#B45309]'
                          : 'text-[#C6D4C7]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="review-comment" className="block text-sm font-medium text-[#132219] mb-1.5">
                Nhận xét chi tiết
              </label>
              <textarea
                id="review-comment"
                rows={4}
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Chia sẻ độ tươi ngon, hương vị hoặc cách đóng gói khi bạn nhận hàng..."
                className="w-full p-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm text-[#132219] focus:bg-white focus:border-[#1B6B3A] focus:outline-none"
              />
              {reviewError && <p className="mt-1.5 text-xs text-[#B91C1C]">{reviewError}</p>}
            </div>

            <button
              type="submit"
              className="w-full min-h-[46px] rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors"
            >
              Gửi đánh giá
            </button>
          </form>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#132219] mb-5">
            Nông sản cùng danh mục
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
