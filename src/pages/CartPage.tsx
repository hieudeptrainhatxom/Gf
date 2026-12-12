import React from 'react';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE, formatCurrency } from '../data/constants';
import { ImageWithFallback } from '../components/ImageWithFallback';

export const CartPage: React.FC = () => {
  const {
    cart,
    products,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    navigate,
    requireAuthForCheckout,
    user,
  } = useStore();

  const detailedItems = cart
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((i): i is NonNullable<typeof i> => i !== null);

  const shippingFee =
    cartSubtotal === 0 || cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  const handleProceedCheckout = () => {
    if (requireAuthForCheckout()) {
      navigate('checkout');
    }
  };

  if (detailedItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="bg-white border border-[#DCE4DC] rounded-2xl p-10">
          <div className="w-16 h-16 rounded-full bg-[#EFF3EF] text-[#1B6B3A] flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-7 h-7" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#132219]">
            Giỏ hàng của bạn đang trống
          </h1>
          <p className="mt-2 text-base text-[#516358] max-w-md mx-auto">
            Chưa có nông sản nào được chọn. Hãy xem các sản phẩm tươi ngon đang vào mùa tại GF Mall.
          </p>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mt-6 min-h-[48px] px-6 py-3 rounded-lg bg-[#1B6B3A] text-white font-semibold text-base hover:bg-[#14532D] inline-flex items-center gap-2"
          >
            <span>Đi chọn nông sản</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCE4DC]">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#132219]">
            Giỏ hàng của bạn
          </h1>
          <p className="mt-1 text-sm text-[#516358] tabular-nums">
            {detailedItems.reduce((s, i) => s + i.quantity, 0)} sản phẩm được lưu tự động trên thiết bị
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('catalog')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B6B3A] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Tiếp tục mua sắm</span>
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white border border-[#DCE4DC] rounded-2xl overflow-hidden">
          {remainingForFreeShip > 0 ? (
            <div className="px-6 py-3.5 bg-[#F4F8F5] border-b border-[#DCE4DC] text-sm text-[#2B4F37]">
              Thêm <strong className="tabular-nums">{formatCurrency(remainingForFreeShip)}</strong> nữa để được{' '}
              <strong>miễn phí giao hàng lạnh</strong> (áp dụng từ {formatCurrency(FREE_SHIPPING_THRESHOLD)}).
            </div>
          ) : (
            <div className="px-6 py-3.5 bg-[#E9F3EC] border-b border-[#DCE4DC] text-sm text-[#14532D] font-medium">
              Đơn hàng của bạn được miễn phí giao hàng tiêu chuẩn.
            </div>
          )}

          <ul className="divide-y divide-[#EFF3EF]">
            {detailedItems.map(({ product, quantity }) => (
              <li key={product.id} className="p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:items-center">
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: product.id })}
                  className="w-24 h-20 rounded-xl overflow-hidden bg-[#EFF3EF] border border-[#DCE4DC] shrink-0"
                >
                  <ImageWithFallback
                    src={product.images[0]?.url || ''}
                    alt={product.images[0]?.alt || product.name}
                    fallbackTitle={product.name}
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="text-left font-display text-base font-semibold text-[#132219] hover:text-[#1B6B3A]"
                  >
                    {product.name}
                  </button>
                  <p className="text-xs text-[#516358] mt-0.5">
                    {product.unit} · {product.origin} · {product.supplierName}
                  </p>
                  <p className="text-sm font-semibold text-[#1B6B3A] mt-1.5 tabular-nums">
                    {formatCurrency(product.price)} / {product.unit}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="inline-flex items-center border border-[#C6D4C7] rounded-lg bg-[#F7F9F7]">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(product.id, quantity - 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-[#E9F3EC] rounded-l-lg"
                      aria-label="Giảm số lượng"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      disabled={quantity >= product.stock}
                      onClick={() => updateCartQuantity(product.id, quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-[#E9F3EC] disabled:opacity-40 rounded-r-lg"
                      aria-label="Tăng số lượng"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-right min-w-[96px]">
                    <p className="font-bold text-base text-[#132219] tabular-nums">
                      {formatCurrency(product.price * quantity)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="mt-1 inline-flex items-center gap-1 text-xs text-[#6B7E72] hover:text-[#B91C1C]"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Xóa</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Summary sidebar */}
        <aside className="lg:col-span-4 bg-white border border-[#DCE4DC] rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-bold text-[#132219]">Tóm tắt đơn hàng</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-[#516358]">
              <span>Tạm tính</span>
              <span className="font-medium text-[#132219] tabular-nums">
                {formatCurrency(cartSubtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#516358]">
              <span>Phí giao hàng bảo ôn</span>
              <span className="font-medium text-[#132219] tabular-nums">
                {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#EFF3EF] flex justify-between text-base font-bold text-[#132219]">
              <span>Tổng thanh toán</span>
              <span className="text-[#1B6B3A] tabular-nums text-lg">
                {formatCurrency(cartSubtotal + shippingFee)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleProceedCheckout}
            className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#1B6B3A] text-white font-semibold text-base hover:bg-[#14532D] transition-colors"
          >
            {user ? 'Tiến hành thanh toán' : 'Đăng nhập để đặt hàng'}
          </button>

          <p className="text-xs text-[#516358] leading-relaxed">
            Bạn có thể nhập mã giảm giá (ví dụ <strong className="font-mono text-[#132219]">GFMALL10</strong>,{' '}
            <strong className="font-mono text-[#132219]">FREESHIP</strong>) và chọn phương thức thanh toán ở bước tiếp theo.
          </p>
        </aside>
      </div>
    </div>
  );
};
