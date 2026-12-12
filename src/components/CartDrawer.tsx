import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE, formatCurrency } from '../data/constants';
import { ImageWithFallback } from './ImageWithFallback';

export const CartDrawer: React.FC = () => {
  const {
    isCartDrawerOpen,
    setCartDrawerOpen,
    cart,
    products,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    navigate,
    requireAuthForCheckout,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const detailedItems = cart
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((i): i is NonNullable<typeof i> => i !== null);

  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const shippingFee =
    cartSubtotal === 0 || cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;

  const handleCheckout = () => {
    setCartDrawerOpen(false);
    if (requireAuthForCheckout()) {
      navigate('checkout');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng"
    >
      <div
        className="fixed inset-0 bg-[#132219]/45 backdrop-blur-[1px]"
        onClick={() => setCartDrawerOpen(false)}
      />

      <div className="relative w-full sm:max-w-md bg-white max-h-[88vh] sm:max-h-full sm:h-full rounded-t-3xl sm:rounded-none flex flex-col shadow-2xl">
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-[#DCE4DC]" />
        </div>
        <div className="px-5 py-3.5 sm:py-4 border-b border-[#DCE4DC] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1B6B3A]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#132219]">
              Giỏ hàng ({detailedItems.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#516358] hover:bg-[#F4F7F4]"
            aria-label="Đóng giỏ hàng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress note */}
        {detailedItems.length > 0 && (
          <div className="px-5 py-3 bg-[#F4F8F5] border-b border-[#E2EBE4] text-xs text-[#2B4F37]">
            {remainingForFreeShip > 0 ? (
              <span>
                Mua thêm <strong className="tabular-nums">{formatCurrency(remainingForFreeShip)}</strong> để
                được <strong>miễn phí giao hàng lạnh</strong> (đơn từ {formatCurrency(FREE_SHIPPING_THRESHOLD)}).
              </span>
            ) : (
              <span>Đơn hàng của bạn đã đủ điều kiện <strong>miễn phí giao hàng lạnh</strong>.</span>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {detailedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#EFF3EF] flex items-center justify-center text-[#1B6B3A] mb-4">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="font-display text-lg font-semibold text-[#132219]">Giỏ hàng đang trống</p>
              <p className="mt-1.5 text-sm text-[#516358] max-w-xs">
                Hãy chọn những loại rau củ, trái cây theo mùa và đặc sản tươi ngon từ các hợp tác xã.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('catalog');
                }}
                className="mt-5 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold hover:bg-[#14532D]"
              >
                Khám phá nông sản
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#EFF3EF]">
              {detailedItems.map(({ product, quantity }) => (
                <li key={product.id} className="py-4 flex gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFF3EF] border border-[#DCE4DC] shrink-0"
                  >
                    <ImageWithFallback
                      src={product.images[0]?.url || ''}
                      alt={product.images[0]?.alt || product.name}
                      fallbackTitle={product.name}
                    />
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => navigate('product', { productId: product.id })}
                        className="text-left text-sm font-semibold text-[#132219] line-clamp-2 hover:text-[#1B6B3A]"
                      >
                        {product.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="p-1.5 text-[#6B7E72] hover:text-[#B91C1C] rounded"
                        aria-label={`Xóa ${product.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#516358] mt-0.5">{product.unit}</p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#1B6B3A] tabular-nums">
                        {formatCurrency(product.price * quantity)}
                      </span>
                      <div className="inline-flex items-center border border-[#C6D4C7] rounded-md">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#EFF3EF]"
                          aria-label="Giảm số lượng"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          disabled={quantity >= product.stock}
                          onClick={() => updateCartQuantity(product.id, quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#EFF3EF] disabled:opacity-40"
                          aria-label="Tăng số lượng"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="p-5 border-t border-[#DCE4DC] bg-[#F7F9F7] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#516358]">
                <span>Tạm tính</span>
                <span className="tabular-nums font-medium text-[#132219]">
                  {formatCurrency(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#516358]">
                <span>Phí giao hàng dự kiến</span>
                <span className="tabular-nums font-medium text-[#132219]">
                  {shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#DCE4DC] text-base font-bold text-[#132219]">
                <span>Tổng cộng</span>
                <span className="text-[#1B6B3A] tabular-nums">
                  {formatCurrency(cartSubtotal + shippingFee)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={handleCheckout}
                className="w-full min-h-[46px] rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors"
              >
                Tiến hành đặt hàng
              </button>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('cart');
                }}
                className="w-full min-h-[42px] rounded-lg bg-white border border-[#C6D4C7] text-[#132219] text-sm font-medium hover:bg-[#F4F7F4]"
              >
                Xem chi tiết giỏ hàng
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
