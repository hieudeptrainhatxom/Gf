import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, MapPin, QrCode, Tag, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PROMO_CODES, VIETNAM_LOCATIONS, formatCurrency } from '../data/constants';
import { generateDemoQrSvg } from '../data/artwork';
import { Address, PaymentMethod } from '../types';

export const CheckoutPage: React.FC = () => {
  const {
    user,
    cart,
    products,
    addresses,
    saveAddress,
    calculateTotals,
    placeOrder,
    navigate,
    showToast,
  } = useStore();

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0] || null;
  const [addressMode, setAddressMode] = useState<'saved' | 'new'>(defaultAddr ? 'saved' : 'new');
  const [selectedAddressId, setSelectedAddressId] = useState<string>(defaultAddr?.id || '');

  // New address form fields
  const provinces = Object.keys(VIETNAM_LOCATIONS);
  const [recipientName, setRecipientName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [province, setProvince] = useState(provinces[0]);
  const [district, setDistrict] = useState(Object.keys(VIETNAM_LOCATIONS[provinces[0]])[0]);
  const [ward, setWard] = useState(
    VIETNAM_LOCATIONS[provinces[0]][Object.keys(VIETNAM_LOCATIONS[provinces[0]])[0]][0]
  );
  const [streetAddress, setStreetAddress] = useState('');
  const [note, setNote] = useState('');
  const [shouldSaveAddress, setShouldSaveAddress] = useState(true);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Payment & Promo
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [ewalletProvider, setEwalletProvider] = useState<'momo-demo' | 'vnpay-demo'>('momo-demo');
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');

  const detailedItems = useMemo(
    () =>
      cart
        .map((ci) => {
          const p = products.find((prod) => prod.id === ci.productId);
          return p ? { ...ci, product: p } : null;
        })
        .filter((i): i is NonNullable<typeof i> => i !== null),
    [cart, products]
  );

  const totals = calculateTotals(appliedCode);
  const bankQrUrl = useMemo(
    () => generateDemoQrSvg(`GFMALL-DEMO-VIETQR-${totals.total}-${user?.id || 'guest'}`, '#1B6B3A'),
    [totals.total, user?.id]
  );

  // Redirect guards rendered cleanly
  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-[#DCE4DC] rounded-2xl p-8">
          <h1 className="font-display text-2xl font-bold text-[#132219]">
            Cần đăng nhập để hoàn tất đặt hàng
          </h1>
          <p className="mt-2 text-sm text-[#516358]">
            Giỏ hàng của bạn vẫn được giữ nguyên. Đăng nhập để lưu địa chỉ nhận hàng và theo dõi tiến độ giao nhận.
          </p>
          <button
            type="button"
            onClick={() => navigate('auth')}
            className="mt-6 min-h-[46px] px-6 py-2.5 rounded-lg bg-[#1B6B3A] text-white font-semibold text-sm hover:bg-[#14532D]"
          >
            Đăng nhập ngay
          </button>
        </div>
      </div>
    );
  }

  if (detailedItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-[#DCE4DC] rounded-2xl p-8">
          <h1 className="font-display text-2xl font-bold text-[#132219]">Giỏ hàng đang trống</h1>
          <p className="mt-2 text-sm text-[#516358]">
            Hãy thêm nông sản vào giỏ trước khi tiến hành thanh toán.
          </p>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mt-6 min-h-[46px] px-6 py-2.5 rounded-lg bg-[#1B6B3A] text-white font-semibold text-sm"
          >
            Xem danh sách nông sản
          </button>
        </div>
      </div>
    );
  }

  const handleProvinceChange = (nextProvince: string) => {
    setProvince(nextProvince);
    const districts = Object.keys(VIETNAM_LOCATIONS[nextProvince] || {});
    const nextDist = districts[0] || '';
    setDistrict(nextDist);
    const wards = VIETNAM_LOCATIONS[nextProvince]?.[nextDist] || [];
    setWard(wards[0] || '');
  };

  const handleDistrictChange = (nextDistrict: string) => {
    setDistrict(nextDistrict);
    const wards = VIETNAM_LOCATIONS[province]?.[nextDistrict] || [];
    setWard(wards[0] || '');
  };

  const handleApplyPromo = (codeOverride?: string) => {
    const code = (codeOverride ?? promoInput).trim().toUpperCase();
    setPromoInput(code);
    if (!code) {
      setAppliedCode('');
      return;
    }
    const check = calculateTotals(code);
    if (check.promoError) {
      showToast(check.promoError, 'error');
      setAppliedCode('');
    } else {
      setAppliedCode(code);
      showToast(`Đã áp dụng mã ưu đãi ${code}.`, 'success');
    }
  };

  const validateNewAddress = (): boolean => {
    const errors: Record<string, string> = {};
    if (!recipientName.trim()) errors.recipientName = 'Vui lòng nhập họ tên người nhận.';
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^0\d{9,10}$/.test(cleanPhone)) {
      errors.phone = 'Số điện thoại cần gồm 10–11 chữ số bắt đầu bằng số 0.';
    }
    if (!province) errors.province = 'Vui lòng chọn Tỉnh/Thành phố.';
    if (!district) errors.district = 'Vui lòng chọn Quận/Huyện.';
    if (!ward) errors.ward = 'Vui lòng chọn Phường/Xã.';
    if (streetAddress.trim().length < 5) {
      errors.streetAddress = 'Vui lòng nhập số nhà, tên đường chi tiết.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    let finalAddress: Address | null = null;

    if (addressMode === 'saved' && addresses.length > 0) {
      finalAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];
    } else {
      if (!validateNewAddress()) {
        showToast('Vui lòng kiểm tra lại các trường địa chỉ bắt buộc.', 'error');
        return;
      }
      const addrPayload: Omit<Address, 'id'> = {
        recipientName: recipientName.trim(),
        phone: phone.replace(/\s+/g, ''),
        province,
        district,
        ward,
        streetAddress: streetAddress.trim(),
        note: note.trim(),
        isDefault: addresses.length === 0,
      };
      finalAddress = shouldSaveAddress
        ? saveAddress(addrPayload)
        : { ...addrPayload, id: `temp-${Date.now()}` };
    }

    if (!finalAddress) {
      showToast('Vui lòng nhập địa chỉ giao hàng.', 'error');
      return;
    }

    placeOrder({
      address: finalAddress,
      paymentMethod,
      promoCode: appliedCode || undefined,
    });
  };

  const districtOptions = Object.keys(VIETNAM_LOCATIONS[province] || {});
  const wardOptions = VIETNAM_LOCATIONS[province]?.[district] || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="pb-6 border-b border-[#DCE4DC] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#132219]">
            Thanh toán &amp; Giao hàng
          </h1>
          <p className="mt-1 text-sm text-[#516358]">
            Kiểm tra địa chỉ nhận hàng tươi sống và chọn hình thức thanh toán phù hợp.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('cart')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B6B3A] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Quay lại giỏ hàng</span>
        </button>
      </div>

      <form onSubmit={handlePlaceOrder} className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Delivery Address Section */}
          <section className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#1B6B3A]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#132219]">
                  1. Địa chỉ giao hàng
                </h2>
              </div>

              {addresses.length > 0 && (
                <div className="inline-flex p-1 bg-[#EFF3EF] rounded-lg text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setAddressMode('saved')}
                    className={`px-3 py-1.5 rounded-md transition-colors ${
                      addressMode === 'saved'
                        ? 'bg-white text-[#1B6B3A]'
                        : 'text-[#516358] hover:text-[#132219]'
                    }`}
                  >
                    Địa chỉ đã lưu ({addresses.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddressMode('new')}
                    className={`px-3 py-1.5 rounded-md transition-colors ${
                      addressMode === 'new'
                        ? 'bg-white text-[#1B6B3A]'
                        : 'text-[#516358] hover:text-[#132219]'
                    }`}
                  >
                    + Nhập địa chỉ mới
                  </button>
                </div>
              )}
            </div>

            {addressMode === 'saved' && addresses.length > 0 ? (
              <div className="space-y-3">
                {addresses.map((addr) => {
                  const selected = addr.id === (selectedAddressId || addresses[0].id);
                  return (
                    <label
                      key={addr.id}
                      className={`block p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                        selected
                          ? 'border-[#1B6B3A] bg-[#F4F9F5]'
                          : 'border-[#DCE4DC] bg-white hover:border-[#B8CBB9]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="savedAddress"
                          checked={selected}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="mt-1 w-4 h-4 accent-[#1B6B3A]"
                        />
                        <div className="flex-1 text-sm">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-[#132219]">{addr.recipientName}</span>
                            <span className="text-[#516358]">·</span>
                            <span className="font-mono text-[#132219] tabular-nums">{addr.phone}</span>
                            {addr.isDefault && (
                              <span className="text-xs font-semibold text-[#1B6B3A]">· Mặc định</span>
                            )}
                          </div>
                          <p className="mt-1 text-[#3C4F43]">
                            {addr.streetAddress}, {addr.ward}, {addr.district}, {addr.province}
                          </p>
                          {addr.note && (
                            <p className="mt-1 text-xs text-[#516358]">Ghi chú: {addr.note}</p>
                          )}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="addr-name" className="block text-sm font-medium text-[#132219] mb-1">
                    Họ tên người nhận <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="addr-name"
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Ví dụ: Nguyễn Minh Anh"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm text-[#132219] focus:bg-white focus:border-[#1B6B3A] focus:outline-none"
                  />
                  {formErrors.recipientName && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{formErrors.recipientName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="addr-phone" className="block text-sm font-medium text-[#132219] mb-1">
                    Số điện thoại <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="addr-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ví dụ: 0912345678"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm text-[#132219] focus:bg-white focus:border-[#1B6B3A] focus:outline-none"
                  />
                  {formErrors.phone && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{formErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="addr-province" className="block text-sm font-medium text-[#132219] mb-1">
                    Tỉnh / Thành phố <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="addr-province"
                    value={province}
                    onChange={(e) => handleProvinceChange(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm text-[#132219] focus:bg-white focus:border-[#1B6B3A]"
                  >
                    {provinces.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="addr-district" className="block text-sm font-medium text-[#132219] mb-1">
                    Quận / Huyện <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="addr-district"
                    value={district}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm text-[#132219] focus:bg-white focus:border-[#1B6B3A]"
                  >
                    {districtOptions.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="addr-ward" className="block text-sm font-medium text-[#132219] mb-1">
                    Phường / Xã <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="addr-ward"
                    value={ward}
                    onChange={(e) => setWard(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm text-[#132219] focus:bg-white focus:border-[#1B6B3A]"
                  >
                    {wardOptions.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="addr-street" className="block text-sm font-medium text-[#132219] mb-1">
                    Địa chỉ chi tiết <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="addr-street"
                    type="text"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="Số nhà, tên đường, tòa nhà..."
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm text-[#132219] focus:bg-white focus:border-[#1B6B3A] focus:outline-none"
                  />
                  {formErrors.streetAddress && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{formErrors.streetAddress}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="addr-note" className="block text-sm font-medium text-[#132219] mb-1">
                    Ghi chú giao hàng (không bắt buộc)
                  </label>
                  <input
                    id="addr-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ví dụ: Giao buổi sáng trước 11h, gọi trước khi đến..."
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm text-[#132219] focus:bg-white focus:border-[#1B6B3A] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="inline-flex items-center gap-2.5 text-sm text-[#3C4F43] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={shouldSaveAddress}
                      onChange={(e) => setShouldSaveAddress(e.target.checked)}
                      className="w-4 h-4 accent-[#1B6B3A]"
                    />
                    <span>Lưu địa chỉ này để chọn lại cho các lần đặt sau</span>
                  </label>
                </div>
              </div>
            )}
          </section>

          {/* 2. Payment Method Section */}
          <section className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#1B6B3A]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#132219]">
                2. Phương thức thanh toán
              </h2>
            </div>

            <div className="space-y-3">
              {/* COD */}
              <label
                className={`block p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                  paymentMethod === 'cod'
                    ? 'border-[#1B6B3A] bg-[#F4F9F5]'
                    : 'border-[#DCE4DC] hover:border-[#B8CBB9]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-1 w-4 h-4 accent-[#1B6B3A]"
                  />
                  <div>
                    <p className="font-semibold text-sm sm:text-base text-[#132219]">
                      Thanh toán khi nhận hàng (COD)
                    </p>
                    <p className="text-xs sm:text-sm text-[#516358] mt-0.5">
                      Kiểm tra độ tươi ngon của nông sản rồi thanh toán tiền mặt trực tiếp cho nhân viên giao hàng.
                    </p>
                  </div>
                </div>
              </label>

              {/* Bank QR Demo */}
              <label
                className={`block p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                  paymentMethod === 'bank-qr'
                    ? 'border-[#1B6B3A] bg-[#F4F9F5]'
                    : 'border-[#DCE4DC] hover:border-[#B8CBB9]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'bank-qr'}
                    onChange={() => setPaymentMethod('bank-qr')}
                    className="mt-1 w-4 h-4 accent-[#1B6B3A]"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-sm sm:text-base text-[#132219]">
                      Chuyển khoản ngân hàng bằng mã QR minh họa
                    </p>
                    <p className="text-xs sm:text-sm text-[#516358] mt-0.5">
                      Hiển thị mã QR chuyển khoản mẫu — không phát sinh giao dịch tiền thật trong bản demo.
                    </p>

                    {paymentMethod === 'bank-qr' && (
                      <div className="mt-4 p-4 rounded-xl bg-white border border-[#DCE4DC] flex flex-col sm:flex-row gap-4 items-center">
                        <img
                          src={bankQrUrl}
                          alt="Mã QR chuyển khoản ngân hàng minh họa GF Mall"
                          className="w-32 h-32 rounded-lg border border-[#EFF3EF]"
                        />
                        <div className="text-xs sm:text-sm space-y-1 text-[#3C4F43]">
                          <p className="font-semibold text-[#132219] inline-flex items-center gap-1.5">
                            <QrCode className="w-4 h-4 text-[#1B6B3A]" />
                            Thông tin chuyển khoản minh họa
                          </p>
                          <p>Ngân hàng: Vietcombank (Demo)</p>
                          <p className="font-mono tabular-nums">Số tài khoản: 0123 4567 8999</p>
                          <p>Chủ tài khoản: GF MALL GREEN FARM (DEMO)</p>
                          <p>
                            Số tiền: <strong className="text-[#1B6B3A] tabular-nums">{formatCurrency(totals.total)}</strong>
                          </p>
                          <p className="text-[11px] text-[#6B7E72] pt-1">
                            * Chế độ mô phỏng: Không chuyển tiền thật. Nhấn “Xác nhận đặt hàng” để tạo đơn ngay.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </label>

              {/* E-wallet / Gateway Demo */}
              <label
                className={`block p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                  paymentMethod === 'ewallet-demo'
                    ? 'border-[#1B6B3A] bg-[#F4F9F5]'
                    : 'border-[#DCE4DC] hover:border-[#B8CBB9]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'ewallet-demo'}
                    onChange={() => setPaymentMethod('ewallet-demo')}
                    className="mt-1 w-4 h-4 accent-[#1B6B3A]"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-sm sm:text-base text-[#132219]">
                      Ví điện tử / Cổng thanh toán (Chế độ demo)
                    </p>
                    <p className="text-xs sm:text-sm text-[#516358] mt-0.5">
                      Mô phỏng xác nhận thanh toán nhanh qua ví điện tử. Không yêu cầu nhập số thẻ thật.
                    </p>

                    {paymentMethod === 'ewallet-demo' && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {[
                          { id: 'momo-demo' as const, label: 'Ví MoMo (Demo)' },
                          { id: 'vnpay-demo' as const, label: 'Cổng VNPay QR (Demo)' },
                        ].map((w) => (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => setEwalletProvider(w.id)}
                            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                              ewalletProvider === w.id
                                ? 'bg-[#1B6B3A] text-white border-[#1B6B3A]'
                                : 'bg-white text-[#132219] border-[#DCE4DC]'
                            }`}
                          >
                            {w.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </label>
            </div>
          </section>
        </div>

        {/* Right Order Summary + Promo Code */}
        <aside className="lg:col-span-5 bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-7 space-y-6 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold text-[#132219]">
            Tóm tắt đơn hàng ({detailedItems.reduce((s, i) => s + i.quantity, 0)} phần)
          </h2>

          <ul className="divide-y divide-[#EFF3EF] max-h-64 overflow-y-auto pr-1">
            {detailedItems.map(({ product, quantity }) => (
              <li key={product.id} className="py-3 flex justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <p className="font-medium text-[#132219] line-clamp-1">{product.name}</p>
                  <p className="text-xs text-[#516358]">
                    {product.unit} × {quantity}
                  </p>
                </div>
                <span className="font-semibold text-[#132219] tabular-nums shrink-0">
                  {formatCurrency(product.price * quantity)}
                </span>
              </li>
            ))}
          </ul>

          {/* Promo code box */}
          <div className="pt-4 border-t border-[#EFF3EF] space-y-2.5">
            <label htmlFor="promo-code" className="text-sm font-semibold text-[#132219] flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
              <span>Mã giảm giá</span>
            </label>
            <div className="flex gap-2">
              <input
                id="promo-code"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Nhập mã (VD: GFMALL10)"
                className="flex-1 h-11 px-3.5 rounded-lg bg-[#F7F9F7] border border-[#DCE4DC] text-sm font-mono uppercase text-[#132219]"
              />
              <button
                type="button"
                onClick={() => handleApplyPromo()}
                className="h-11 px-4 rounded-lg bg-[#EFF3EF] text-[#132219] text-sm font-semibold hover:bg-[#DCE4DC] whitespace-nowrap"
              >
                Áp dụng
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {PROMO_CODES.map((p) => (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => handleApplyPromo(p.code)}
                  className={`text-xs px-2.5 py-1 rounded border font-mono transition-colors ${
                    appliedCode === p.code
                      ? 'bg-[#E9F3EC] border-[#1B6B3A] text-[#1B6B3A] font-semibold'
                      : 'bg-[#F7F9F7] border-[#DCE4DC] text-[#516358] hover:border-[#1B6B3A]'
                  }`}
                  title={p.description}
                >
                  {p.code}
                </button>
              ))}
            </div>
            {totals.appliedPromo && (
              <p className="text-xs text-[#1B6B3A] inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Đang áp dụng mã {totals.appliedPromo}
              </p>
            )}
          </div>

          {/* Totals breakdown */}
          <div className="pt-4 border-t border-[#EFF3EF] space-y-2.5 text-sm">
            <div className="flex justify-between text-[#516358]">
              <span>Tạm tính</span>
              <span className="tabular-nums text-[#132219] font-medium">
                {formatCurrency(totals.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#516358]">
              <span>Phí giao hàng lạnh</span>
              <span className="tabular-nums text-[#132219] font-medium">
                {totals.shippingFee === 0 ? 'Miễn phí' : formatCurrency(totals.shippingFee)}
              </span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-[#1B6B3A]">
                <span>Giảm giá ({totals.appliedPromo})</span>
                <span className="tabular-nums font-semibold">-{formatCurrency(totals.discount)}</span>
              </div>
            )}
            <div className="pt-3 border-t border-[#DCE4DC] flex justify-between text-base font-bold text-[#132219]">
              <span>Tổng thanh toán</span>
              <span className="text-[#1B6B3A] text-xl tabular-nums">
                {formatCurrency(totals.total)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[50px] px-5 py-3 rounded-lg bg-[#1B6B3A] text-white font-semibold text-base hover:bg-[#14532D] transition-colors"
          >
            Xác nhận đặt hàng ({formatCurrency(totals.total)})
          </button>

          <p className="text-xs text-[#516358] flex items-start gap-2">
            <Truck className="w-4 h-4 text-[#1B6B3A] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Nông sản tươi được đóng gói bảo ôn và bàn giao vận chuyển trong ngày để giữ độ tươi ngon.
            </span>
          </p>
        </aside>
      </form>
    </div>
  );
};
