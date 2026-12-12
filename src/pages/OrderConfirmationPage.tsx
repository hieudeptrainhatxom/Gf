import React from 'react';
import { CheckCircle2, PackageCheck, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/constants';

export const OrderConfirmationPage: React.FC = () => {
  const { orders, selectedOrderId, navigate } = useStore();
  const order = orders.find((o) => o.id === selectedOrderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="font-display text-xl font-bold text-[#132219]">Chưa có đơn hàng mới</p>
        <button
          type="button"
          onClick={() => navigate('catalog')}
          className="mt-5 min-h-[46px] px-6 rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold"
        >
          Tiếp tục mua nông sản
        </button>
      </div>
    );
  }

  const paymentLabel =
    order.paymentMethod === 'cod'
      ? 'Thanh toán khi nhận hàng (COD)'
      : order.paymentMethod === 'bank-qr'
      ? 'Chuyển khoản ngân hàng QR (Demo)'
      : 'Ví điện tử / Cổng thanh toán (Demo)';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
      <div className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="text-center pb-6 border-b border-[#EFF3EF]">
          <div className="w-14 h-14 rounded-full bg-[#E9F3EC] text-[#1B6B3A] flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-[#1B6B3A]">Đặt hàng thành công</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#132219]">
            Cảm ơn bạn đã ủng hộ nông sản Việt
          </h1>
          <p className="mt-2 text-sm text-[#516358]">
            Mã đơn hàng của bạn là{' '}
            <strong className="font-mono text-[#132219] text-base tabular-nums">
              {order.orderCode}
            </strong>
          </p>
        </div>

        {/* Receipt details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
          <div className="p-4 rounded-xl bg-[#F7F9F7] border border-[#E5ECE6]">
            <p className="text-xs font-semibold text-[#516358]">Địa chỉ nhận hàng</p>
            <p className="mt-1.5 font-semibold text-[#132219]">{order.address.recipientName}</p>
            <p className="font-mono text-xs text-[#3C4F43] mt-0.5 tabular-nums">{order.address.phone}</p>
            <p className="mt-1 text-[#3C4F43]">
              {order.address.streetAddress}, {order.address.ward}, {order.address.district},{' '}
              {order.address.province}
            </p>
            {order.address.note && (
              <p className="mt-1 text-xs text-[#516358]">Ghi chú: {order.address.note}</p>
            )}
          </div>

          <div className="p-4 rounded-xl bg-[#F7F9F7] border border-[#E5ECE6]">
            <p className="text-xs font-semibold text-[#516358]">Thanh toán &amp; Trạng thái</p>
            <p className="mt-1.5 font-semibold text-[#132219]">{paymentLabel}</p>
            <p className="text-xs text-[#516358] mt-1">{order.paymentStatus}</p>
            <p className="mt-3 text-xs text-[#516358]">Trạng thái hiện tại</p>
            <p className="font-semibold text-[#1B6B3A] mt-0.5">{order.status}</p>
          </div>
        </div>

        {/* Ordered items */}
        <div>
          <h2 className="font-display text-base font-bold text-[#132219] mb-3">
            Sản phẩm đã đặt ({order.items.reduce((s, i) => s + i.quantity, 0)} phần)
          </h2>
          <ul className="divide-y divide-[#EFF3EF] border border-[#EFF3EF] rounded-xl px-4">
            {order.items.map((item) => (
              <li key={item.productId} className="py-3 flex justify-between gap-3 text-sm">
                <div>
                  <p className="font-medium text-[#132219]">{item.productName}</p>
                  <p className="text-xs text-[#516358]">
                    {item.unit} × {item.quantity} · {item.supplierName}
                  </p>
                </div>
                <span className="font-semibold text-[#132219] tabular-nums shrink-0">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-1.5 text-sm px-1">
            <div className="flex justify-between text-[#516358]">
              <span>Tạm tính</span>
              <span className="tabular-nums">{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#516358]">
              <span>Phí giao hàng</span>
              <span className="tabular-nums">
                {order.shippingFee === 0 ? 'Miễn phí' : formatCurrency(order.shippingFee)}
              </span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#1B6B3A]">
                <span>Giảm giá ({order.promoCode})</span>
                <span className="tabular-nums">-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-[#DCE4DC] text-base font-bold text-[#132219]">
              <span>Tổng cộng</span>
              <span className="text-[#1B6B3A] tabular-nums">{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => navigate('orders', { orderId: order.id })}
            className="flex-1 min-h-[48px] px-5 py-3 rounded-lg bg-[#1B6B3A] text-white font-semibold text-sm hover:bg-[#14532D] inline-flex items-center justify-center gap-2"
          >
            <PackageCheck className="w-4 h-4" aria-hidden="true" />
            <span>Theo dõi trạng thái đơn hàng</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="flex-1 min-h-[48px] px-5 py-3 rounded-lg bg-white border border-[#C6D4C7] text-[#132219] font-semibold text-sm hover:bg-[#F4F7F4] inline-flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Tiếp tục mua nông sản</span>
          </button>
        </div>
      </div>
    </div>
  );
};
