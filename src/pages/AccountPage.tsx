import React, { useState } from 'react';
import { LogOut, MapPin, Package, Plus, Star, Trash2, User as UserIcon } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { VIETNAM_LOCATIONS, formatCurrency } from '../data/constants';

type AccountTab = 'profile' | 'addresses' | 'orders' | 'reviews';

export const AccountPage: React.FC = () => {
  const {
    user,
    logoutUser,
    addresses,
    saveAddress,
    deleteAddress,
    setDefaultAddress,
    orders,
    reviews,
    navigate,
  } = useStore();

  const [tab, setTab] = useState<AccountTab>('profile');
  const [showAddForm, setShowAddForm] = useState(false);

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
  const [addrError, setAddrError] = useState('');

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-[#DCE4DC] rounded-2xl p-8">
          <h1 className="font-display text-2xl font-bold text-[#132219]">
            Bạn chưa đăng nhập tài khoản
          </h1>
          <p className="mt-2 text-sm text-[#516358]">
            Đăng nhập để xem thông tin cá nhân, sổ địa chỉ đã lưu, lịch sử đơn hàng và các đánh giá của bạn.
          </p>
          <button
            type="button"
            onClick={() => navigate('auth')}
            className="mt-6 min-h-[46px] px-6 rounded-lg bg-[#1B6B3A] text-white font-semibold text-sm hover:bg-[#14532D]"
          >
            Đăng nhập / Đăng ký
          </button>
        </div>
      </div>
    );
  }

  const myReviews = reviews.filter((r) => r.userId === user.id || r.userName === user.name);

  const handleProvinceChange = (nextProv: string) => {
    setProvince(nextProv);
    const dists = Object.keys(VIETNAM_LOCATIONS[nextProv] || {});
    setDistrict(dists[0] || '');
    setWard(VIETNAM_LOCATIONS[nextProv]?.[dists[0]]?.[0] || '');
  };

  const handleDistrictChange = (nextDist: string) => {
    setDistrict(nextDist);
    setWard(VIETNAM_LOCATIONS[province]?.[nextDist]?.[0] || '');
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !/^0\d{9,10}$/.test(phone.replace(/\s+/g, '')) || streetAddress.trim().length < 5) {
      setAddrError('Vui lòng nhập đầy đủ họ tên, số điện thoại 10–11 số và địa chỉ chi tiết.');
      return;
    }
    setAddrError('');
    saveAddress({
      recipientName: recipientName.trim(),
      phone: phone.replace(/\s+/g, ''),
      province,
      district,
      ward,
      streetAddress: streetAddress.trim(),
      note: note.trim(),
      isDefault: addresses.length === 0,
    });
    setStreetAddress('');
    setNote('');
    setShowAddForm(false);
  };

  const tabs: { id: AccountTab; label: string }[] = [
    { id: 'profile', label: 'Thông tin cá nhân' },
    { id: 'addresses', label: `Địa chỉ (${addresses.length})` },
    { id: 'orders', label: `Đơn hàng (${orders.length})` },
    { id: 'reviews', label: `Đánh giá (${myReviews.length})` },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-8">
      {/* Header */}
      <div className="bg-white border border-[#DCE4DC] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#E9F3EC] text-[#1B6B3A] flex items-center justify-center shrink-0">
            <UserIcon className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#132219]">{user.name}</h1>
            <p className="text-sm text-[#516358]">
              {user.email || user.phone} · Thành viên từ {user.joinedAt}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={logoutUser}
          className="min-h-[44px] px-4 py-2 rounded-lg border border-[#DCE4DC] text-sm font-semibold text-[#132219] hover:border-[#B91C1C] hover:text-[#B91C1C] inline-flex items-center gap-2 self-start sm:self-center"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          <span>Đăng xuất</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === item.id
                ? 'bg-[#1B6B3A] text-white'
                : 'bg-white border border-[#DCE4DC] text-[#3C4F43] hover:border-[#1B6B3A]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Profile */}
      {tab === 'profile' && (
        <section className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#132219]">Thông tin cá nhân</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 text-sm">
            <div>
              <dt className="text-[#516358]">Họ và tên</dt>
              <dd className="font-semibold text-[#132219] mt-1">{user.name}</dd>
            </div>
            <div>
              <dt className="text-[#516358]">Vai trò</dt>
              <dd className="font-semibold text-[#132219] mt-1">
                {user.role === 'supplier' ? 'Nhà cung cấp / HTX' : 'Khách hàng mua sắm'}
              </dd>
            </div>
            <div>
              <dt className="text-[#516358]">Số điện thoại</dt>
              <dd className="font-mono font-semibold text-[#132219] mt-1 tabular-nums">
                {user.phone || 'Chưa cập nhật'}
              </dd>
            </div>
            <div>
              <dt className="text-[#516358]">Email</dt>
              <dd className="font-semibold text-[#132219] mt-1">
                {user.email || 'Chưa cập nhật'}
              </dd>
            </div>
          </dl>
        </section>
      )}

      {/* Tab 2: Saved Addresses */}
      {tab === 'addresses' && (
        <section className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-[#132219]">Địa chỉ giao hàng đã lưu</h2>
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="min-h-[42px] px-4 rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{showAddForm ? 'Đóng biểu mẫu' : 'Thêm địa chỉ mới'}</span>
            </button>
          </div>

          {showAddForm && (
            <form
              onSubmit={handleCreateAddress}
              className="p-5 rounded-xl bg-[#F7F9F7] border border-[#DCE4DC] grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Họ tên người nhận *"
                className="h-11 px-3.5 rounded-lg bg-white border border-[#DCE4DC] text-sm"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Số điện thoại *"
                className="h-11 px-3.5 rounded-lg bg-white border border-[#DCE4DC] text-sm"
              />
              <select
                value={province}
                onChange={(e) => handleProvinceChange(e.target.value)}
                className="h-11 px-3 rounded-lg bg-white border border-[#DCE4DC] text-sm"
              >
                {provinces.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <select
                value={district}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="h-11 px-3 rounded-lg bg-white border border-[#DCE4DC] text-sm"
              >
                {Object.keys(VIETNAM_LOCATIONS[province] || {}).map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="h-11 px-3 rounded-lg bg-white border border-[#DCE4DC] text-sm"
              >
                {(VIETNAM_LOCATIONS[province]?.[district] || []).map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
              <input
                type="text"
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                placeholder="Số nhà, tên đường chi tiết *"
                className="h-11 px-3.5 rounded-lg bg-white border border-[#DCE4DC] text-sm"
              />
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ghi chú giao hàng (không bắt buộc)"
                className="sm:col-span-2 h-11 px-3.5 rounded-lg bg-white border border-[#DCE4DC] text-sm"
              />
              {addrError && <p className="sm:col-span-2 text-xs text-[#B91C1C]">{addrError}</p>}
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="min-h-[44px] px-5 rounded-lg bg-[#1B6B3A] text-white text-sm font-semibold"
                >
                  Lưu địa chỉ
                </button>
              </div>
            </form>
          )}

          {addresses.length === 0 ? (
            <p className="text-sm text-[#516358] py-4">Chưa có địa chỉ giao hàng nào được lưu.</p>
          ) : (
            <div className="space-y-3">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="p-4 rounded-xl border border-[#DCE4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="text-sm">
                    <p className="font-semibold text-[#132219] inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
                      {addr.recipientName} · <span className="font-mono">{addr.phone}</span>
                      {addr.isDefault && (
                        <span className="text-xs text-[#1B6B3A]">· Mặc định</span>
                      )}
                    </p>
                    <p className="text-[#3C4F43] mt-1">
                      {addr.streetAddress}, {addr.ward}, {addr.district}, {addr.province}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {!addr.isDefault && (
                      <button
                        type="button"
                        onClick={() => setDefaultAddress(addr.id)}
                        className="px-3 py-1.5 rounded-lg border border-[#C6D4C7] text-xs font-semibold text-[#132219] hover:border-[#1B6B3A]"
                      >
                        Đặt mặc định
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteAddress(addr.id)}
                      className="p-2 text-[#6B7E72] hover:text-[#B91C1C]"
                      aria-label="Xóa địa chỉ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Tab 3: Orders */}
      {tab === 'orders' && (
        <section className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#132219]">Lịch sử đơn hàng</h2>
            <button
              type="button"
              onClick={() => navigate('orders')}
              className="text-sm font-semibold text-[#1B6B3A] hover:underline"
            >
              Mở trang theo dõi chi tiết
            </button>
          </div>
          {orders.length === 0 ? (
            <p className="text-sm text-[#516358]">Bạn chưa đặt đơn hàng nào.</p>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-4 rounded-xl border border-[#DCE4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-mono text-sm font-bold text-[#132219] inline-flex items-center gap-2">
                      <Package className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
                      {ord.orderCode}
                    </p>
                    <p className="text-xs text-[#516358] mt-1">
                      {ord.items.length} mặt hàng · Trạng thái:{' '}
                      <strong className="text-[#1B6B3A]">{ord.status}</strong>
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-[#132219] tabular-nums">
                      {formatCurrency(ord.total)}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('orders', { orderId: ord.id })}
                      className="min-h-[40px] px-3.5 rounded-lg bg-[#EFF3EF] text-[#132219] text-xs font-semibold hover:bg-[#DCE4DC]"
                    >
                      Theo dõi
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Tab 4: My Reviews */}
      {tab === 'reviews' && (
        <section className="bg-white border border-[#DCE4DC] rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#132219]">Đánh giá đã gửi</h2>
          {myReviews.length === 0 ? (
            <p className="text-sm text-[#516358]">
              Bạn chưa gửi đánh giá sản phẩm nào. Sau khi nhận hàng, hãy chia sẻ cảm nhận để giúp người mua khác nhé!
            </p>
          ) : (
            <ul className="divide-y divide-[#EFF3EF]">
              {myReviews.map((rev) => (
                <li key={rev.id} className="py-4">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => navigate('product', { productId: rev.productId })}
                      className="font-semibold text-sm text-[#132219] hover:text-[#1B6B3A]"
                    >
                      {rev.productName}
                    </button>
                    <span className="text-xs text-[#516358] tabular-nums">{rev.createdAt}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= rev.rating ? 'fill-[#B45309] text-[#B45309]' : 'text-[#DCE4DC]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-sm text-[#3C4F43]">{rev.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
};
