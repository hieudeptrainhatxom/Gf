import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Package,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ORDER_STATUS_STEPS, Order } from '../types';
import { formatCurrency } from '../data/constants';
import { ImageWithFallback } from '../components/ImageWithFallback';

export const OrdersPage: React.FC = () => {
  const {
    orders,
    selectedOrderId,
    navigate,
    advanceOrderStatus,
    addReview,
    submitSupportTicket,
    user,
  } = useStore();

  const [activeId, setActiveId] = useState<string>(selectedOrderId || orders[0]?.id || '');
  const [reviewingTarget, setReviewingTarget] = useState<{
    orderId: string;
    productId: string;
    productName: string;
  } | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const [supportOrder, setSupportOrder] = useState<Order | null>(null);
  const [supportMessage, setSupportMessage] = useState('');

  const activeOrder = useMemo(
    () => orders.find((o) => o.id === activeId) || orders[0] || null,
    [orders, activeId]
  );

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="bg-white border border-[#DCE4DC] rounded-2xl p-10">
          <div className="w-16 h-16 rounded-full bg-[#EFF3EF] text-[#1B6B3A] flex items-center justify-center mx-auto mb-4">
            <Package className="w-7 h-7" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#132219]">
            Bạn chưa có đơn hàng nào
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#516358] max-w-md mx-auto">
            Khi bạn đặt mua nông sản trên GF Mall, mã đơn và hành trình 7 trạng thái giao nhận sẽ hiển thị tại đây.
          </p>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mt-6 min-h-[46px] px-6 py-2.5 rounded-lg bg-[#1B6B3A] text-white font-semibold text-sm hover:bg-[#14532D]"
          >
            Khám phá nông sản ngay
          </button>
        </div>
      </div>
    );
  }

  const currentStepIdx = activeOrder ? ORDER_STATUS_STEPS.indexOf(activeOrder.status) : 0;
  const canPostDeliveryAction =
    activeOrder && (activeOrder.status === 'Đã giao' || activeOrder.status === 'Hoàn tất');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewingTarget || reviewComment.trim().length < 5) return;
    addReview({
      productId: reviewingTarget.productId,
      rating: reviewRating,
      comment: reviewComment,
      orderId: reviewingTarget.orderId,
    });
    setReviewingTarget(null);
    setReviewComment('');
    setReviewRating(5);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportOrder || supportMessage.trim().length < 8) return;
    submitSupportTicket({
      orderCode: supportOrder.orderCode,
      name: user?.name || supportOrder.address.recipientName,
      contact: user?.phone || user?.email || supportOrder.address.phone,
      topic: 'Hỗ trợ sau khi nhận hàng',
      message: supportMessage.trim(),
    });
    setSupportOrder(null);
    setSupportMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="pb-6 border-b border-[#DCE4DC]">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#132219]">
          Đơn hàng &amp; Theo dõi giao nhận
        </h1>
        <p className="mt-1 text-sm sm:text-base text-[#516358]">
          Theo dõi minh bạch tiến độ xử lý nông sản tươi qua 7 trạng thái từ vườn đến tay người nhận.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Order list */}
        <aside className="lg:col-span-4 space-y-3">
          {orders.map((ord) => {
            const isSelected = activeOrder?.id === ord.id;
            return (
              <button
                key={ord.id}
                type="button"
                onClick={() => setActiveId(ord.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-colors ${
                  isSelected
                    ? 'bg-white border-[#1B6B3A]'
                    : 'bg-white border-[#DCE4DC] hover:border-[#B8CBB9]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-[#132219] tabular-nums">
                    {ord.orderCode}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#516358]" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs text-[#516358]">
                  {ord.items.reduce((s, i) => s + i.quantity, 0)} sản phẩm ·{' '}
                  <strong className="text-[#1B6B3A]">{ord.status}</strong>
                </p>
                <div className="mt-2 pt-2 border-t border-[#EFF3EF] flex items-center justify-between text-sm">
                  <span className="text-xs text-[#516358]">Tổng tiền</span>
                  <span className="font-bold text-[#132219] tabular-nums">
                    {formatCurrency(ord.total)}
                  </span>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active order tracking detail */}
        {activeOrder && (
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#EFF3EF]">
                <div>
                  <p className="text-xs text-[#516358]">Mã đơn hàng</p>
                  <h2 className="font-mono text-xl font-bold text-[#132219] tabular-nums">
                    {activeOrder.orderCode}
                  </h2>
                  <p className="text-sm text-[#1B6B3A] font-semibold mt-1">
                    Trạng thái hiện tại: {activeOrder.status}
                  </p>
                </div>

                {/* Demo action to progress through all 7 statuses */}
                {currentStepIdx < ORDER_STATUS_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => advanceOrderStatus(activeOrder.id)}
                    className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#E9F3EC] border border-[#B8D8C2] text-[#14532D] text-xs sm:text-sm font-semibold hover:bg-[#DCEEE2] transition-colors inline-flex items-center gap-2 self-start sm:self-center"
                  >
                    <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Mô phỏng sang: “{ORDER_STATUS_STEPS[currentStepIdx + 1]}”
                    </span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B3A]">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    Đơn hàng đã hoàn tất
                  </span>
                )}
              </div>

              {/* Exact 7-Stage Stepper — horizontal snap strip on mobile */}
              <div>
                <h3 className="font-display text-sm font-semibold text-[#132219] mb-3.5">
                  Tiến trình giao nhận (7 trạng thái)
                </h3>
                <ol className="flex overflow-x-auto snap-x gap-2 pb-1 -mx-1 px-1 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-7 no-scrollbar">
                  {ORDER_STATUS_STEPS.map((stage, idx) => {
                    const reached = idx <= currentStepIdx;
                    const isCurrent = idx === currentStepIdx;
                    return (
                      <li
                        key={stage}
                        className={`snap-start shrink-0 w-[108px] sm:w-auto p-3 rounded-xl border text-center flex flex-col items-center gap-1.5 ${
                          isCurrent
                            ? 'bg-[#1B6B3A] text-white border-[#1B6B3A]'
                            : reached
                            ? 'bg-[#E9F3EC] text-[#14532D] border-[#C1DFC9]'
                            : 'bg-[#F7F9F7] text-[#7A8B80] border-[#E5ECE6]'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-mono font-bold flex items-center justify-center shrink-0 tabular-nums ${
                            isCurrent
                              ? 'bg-white text-[#1B6B3A]'
                              : reached
                              ? 'bg-[#1B6B3A] text-white'
                              : 'bg-[#DCE4DC] text-[#516358]'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="text-[11px] sm:text-xs font-semibold leading-tight">
                          {stage}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Chronological timeline log */}
              <div className="pt-4 border-t border-[#EFF3EF]">
                <h3 className="font-display text-sm font-semibold text-[#132219] mb-3">
                  Nhật ký cập nhật chi tiết
                </h3>
                <ul className="space-y-2.5">
                  {[...activeOrder.timeline].reverse().map((ev, i) => (
                    <li
                      key={`${ev.status}-${i}`}
                      className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 text-sm"
                    >
                      <span className="font-mono text-xs text-[#516358] tabular-nums shrink-0 sm:w-36">
                        {ev.timestamp}
                      </span>
                      <div>
                        <span className="font-semibold text-[#132219]">{ev.status}</span>
                        <span className="text-[#516358]"> — {ev.note}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Products in Order + Post-delivery Review / Support */}
              <div className="pt-5 border-t border-[#EFF3EF] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#132219]">
                    Danh sách sản phẩm
                  </h3>
                  {canPostDeliveryAction && (
                    <button
                      type="button"
                      onClick={() => setSupportOrder(activeOrder)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B45309] hover:underline"
                    >
                      <HelpCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Yêu cầu hỗ trợ / đổi trả</span>
                    </button>
                  )}
                </div>

                <ul className="divide-y divide-[#EFF3EF]">
                  {activeOrder.items.map((item) => {
                    const alreadyReviewed = activeOrder.reviewedProductIds.includes(item.productId);
                    return (
                      <li
                        key={item.productId}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-12 rounded-lg overflow-hidden bg-[#EFF3EF] border border-[#DCE4DC] shrink-0">
                            <ImageWithFallback
                              src={item.productImage}
                              alt={item.productName}
                              fallbackTitle={item.productName}
                            />
                          </div>
                          <div>
                            <button
                              type="button"
                              onClick={() => navigate('product', { productId: item.productId })}
                              className="text-left text-sm font-semibold text-[#132219] hover:text-[#1B6B3A]"
                            >
                              {item.productName}
                            </button>
                            <p className="text-xs text-[#516358]">
                              {item.unit} × {item.quantity} · {formatCurrency(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>

                        {canPostDeliveryAction && (
                          <div>
                            {alreadyReviewed ? (
                              <span className="text-xs font-medium text-[#1B6B3A] inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Đã gửi đánh giá
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setReviewingTarget({
                                    orderId: activeOrder.id,
                                    productId: item.productId,
                                    productName: item.productName,
                                  })
                                }
                                className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#1B6B3A] text-[#1B6B3A] text-xs font-semibold hover:bg-[#E9F3EC]"
                              >
                                Đánh giá sản phẩm
                              </button>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Delivery address & totals summary */}
              <div className="pt-5 border-t border-[#EFF3EF] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#516358]">Người nhận</p>
                  <p className="font-medium text-[#132219] mt-1">
                    {activeOrder.address.recipientName} · {activeOrder.address.phone}
                  </p>
                  <p className="text-xs text-[#516358] mt-0.5">
                    {activeOrder.address.streetAddress}, {activeOrder.address.ward},{' '}
                    {activeOrder.address.district}, {activeOrder.address.province}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-xs text-[#516358]">{activeOrder.paymentStatus}</p>
                  <p className="mt-1 text-lg font-bold text-[#1B6B3A] tabular-nums">
                    Tổng cộng: {formatCurrency(activeOrder.total)}
                  </p>
                </div>
              </div>
            </section>

            {/* Inline Post-delivery Review Form */}
            {reviewingTarget && (
              <section className="bg-white border-2 border-[#1B6B3A] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[#132219]">
                    Đánh giá: {reviewingTarget.productName}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setReviewingTarget(null)}
                    className="text-xs font-medium text-[#516358] hover:text-[#132219]"
                  >
                    Đóng
                  </button>
                </div>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="w-10 h-10 rounded-lg border border-[#DCE4DC] flex items-center justify-center"
                        aria-label={`Chọn ${star} sao`}
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= reviewRating
                              ? 'fill-[#B45309] text-[#B45309]'
                              : 'text-[#C6D4C7]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={3}
                    required
                    minLength={5}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Sản phẩm có tươi ngon và đúng như mô tả không?"
                    className="w-full p-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold hover:bg-[#14532D]"
                  >
                    Gửi đánh giá
                  </button>
                </form>
              </section>
            )}

            {/* Inline Post-delivery Support Request Form */}
            {supportOrder && (
              <section className="bg-white border-2 border-[#B45309] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[#132219]">
                    Yêu cầu hỗ trợ cho đơn {supportOrder.orderCode}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSupportOrder(null)}
                    className="text-xs font-medium text-[#516358] hover:text-[#132219]"
                  >
                    Đóng
                  </button>
                </div>
                <form onSubmit={handleSupportSubmit} className="space-y-4">
                  <textarea
                    rows={3}
                    required
                    minLength={8}
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    placeholder="Mô tả vấn đề bạn gặp phải (hàng dập nát, thiếu số lượng, cần tư vấn bảo quản)..."
                    className="w-full p-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2 rounded-lg bg-[#B45309] text-white text-sm font-semibold hover:bg-[#92400E]"
                  >
                    Gửi yêu cầu hỗ trợ
                  </button>
                </form>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
