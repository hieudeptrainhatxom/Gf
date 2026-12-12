import React from 'react';
import { QrCode, Sprout } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/constants';
import { PWAInstallButton } from './PWAInstallButton';

interface FooterProps {
  onOpenQrModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQrModal }) => {
  const { navigate, openCatalogWithFilter } = useStore();

  return (
    <footer className="bg-white border-t border-[#DCE4DC] mt-12 md:mt-16 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[#1B6B3A] text-white flex items-center justify-center">
                <Sprout className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold text-[#132219]">
                GF Mall — Green Farm Mall
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-[#1B6B3A]">
              “Kết nối nông sản – Vươn xa thị trường”
            </p>
            <p className="mt-2 text-sm text-[#516358] leading-relaxed">
              Nền tảng thương mại điện tử nông sản minh bạch nguồn gốc, kết nối trực tiếp nông dân,
              hợp tác xã với hộ gia đình và người mua trên toàn quốc.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenQrModal}
                className="min-h-[42px] px-3.5 rounded-lg border border-[#C6D4C7] text-xs font-semibold text-[#132219] hover:border-[#1B6B3A] hover:text-[#1B6B3A] inline-flex items-center gap-1.5"
              >
                <QrCode className="w-4 h-4 text-[#1B6B3A]" aria-hidden="true" />
                <span>Mở trên điện thoại (QR)</span>
              </button>
              <PWAInstallButton variant="compact" alwaysShowGuide />
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#132219]">Danh mục nông sản</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#516358]">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => openCatalogWithFilter({ category: cat.id })}
                    className="hover:text-[#1B6B3A] transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#132219]">Dành cho khách hàng</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#516358]">
              <li>
                <button type="button" onClick={() => navigate('cart')} className="hover:text-[#1B6B3A]">
                  Giỏ hàng &amp; Thanh toán
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('orders')} className="hover:text-[#1B6B3A]">
                  Theo dõi đơn hàng (7 trạng thái)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('account')} className="hover:text-[#1B6B3A]">
                  Tài khoản &amp; Sổ địa chỉ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('support')} className="hover:text-[#1B6B3A]">
                  Câu hỏi thường gặp &amp; Hỗ trợ
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#132219]">
              Hợp tác &amp; Minh bạch
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#516358]">
              <li>
                <button type="button" onClick={() => navigate('supplier')} className="hover:text-[#1B6B3A]">
                  Khu vực nhà cung cấp / HTX
                </button>
              </li>
              <li>Hotline hỗ trợ (Demo): 1900 6886</li>
              <li>Email: hotro@gfmall-demo.vn</li>
              <li className="text-xs text-[#6B7E72] pt-1 leading-relaxed">
                Lưu ý: Dữ liệu chứng nhận, truy xuất nguồn gốc, OTP và cổng thanh toán trong phiên bản này
                đều là dữ liệu minh họa cho mục đích trải nghiệm demo.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#EFF3EF] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#516358]">
          <p>© 2026 GF Mall — Green Farm Mall. Bản demo thương mại điện tử nông sản.</p>
          <p>Lưu trạng thái cục bộ trên trình duyệt để trải nghiệm trọn luồng mua sắm.</p>
        </div>
      </div>
    </footer>
  );
};
