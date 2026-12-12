import React, { useState } from 'react';
import { Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'full';
  alwaysShowGuide?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'compact',
  alwaysShowGuide = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Hide automatically when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuideModal(true);
  };

  // Show when native prompt is ready, on iOS, or when explicitly requested in install panels
  if (!isInstallable && !isIOS && !alwaysShowGuide) {
    return null;
  }

  return (
    <>
      {variant === 'compact' ? (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg bg-[#E9F3EC] border border-[#B8D8C2] text-[#14532D] text-xs font-semibold hover:bg-[#DCEEE2] transition-colors whitespace-nowrap shrink-0"
          aria-label="Cài ứng dụng GF Mall ra màn hình chính"
        >
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Cài app</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1B6B3A] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Cài GF Mall ra màn hình chính</span>
        </button>
      )}

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#132219]/50 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Hướng dẫn cài ứng dụng GF Mall lên điện thoại"
        >
          <div
            className="fixed inset-0"
            onClick={() => setShowGuideModal(false)}
          />
          <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-6 pb-8 sm:pb-6 shadow-2xl space-y-4">
            <div className="w-10 h-1.5 bg-[#DCE4DC] rounded-full mx-auto sm:hidden" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#1B6B3A]">Ứng dụng GF Mall (PWA)</p>
                <h3 className="font-display text-xl font-bold text-[#132219] mt-0.5">
                  Cài ra màn hình chính điện thoại
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[#516358] hover:bg-[#F4F7F4]"
                aria-label="Đóng hướng dẫn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-3 text-sm text-[#3C4F43]">
                <li className="flex items-start gap-3 p-3 rounded-xl bg-[#F7F9F7] border border-[#E5ECE6]">
                  <Share className="w-5 h-5 text-[#1B6B3A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Bước 1:</strong> Mở GF Mall bằng <strong>Safari</strong>, sau đó nhấn biểu tượng{' '}
                    <strong>Chia sẻ (Share)</strong> ở thanh công cụ phía dưới.
                  </span>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-xl bg-[#F7F9F7] border border-[#E5ECE6]">
                  <PlusSquare className="w-5 h-5 text-[#1B6B3A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Bước 2:</strong> Kéo xuống chọn <strong>Thêm vào Màn hình chính</strong> rồi nhấn{' '}
                    <strong>Thêm</strong> ở góc trên phải.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-3 text-sm text-[#3C4F43]">
                <li className="p-3 rounded-xl bg-[#F7F9F7] border border-[#E5ECE6]">
                  <strong>Trên Android (Chrome):</strong> Nhấn biểu tượng menu <strong>⋮</strong> ở góc trên phải
                  → chọn <strong>Cài đặt ứng dụng</strong> hoặc <strong>Thêm vào màn hình chính</strong>.
                </li>
                <li className="p-3 rounded-xl bg-[#F7F9F7] border border-[#E5ECE6]">
                  <strong>Trên iPhone (Safari):</strong> Nhấn nút <strong>Chia sẻ</strong> ở thanh đáy → chọn{' '}
                  <strong>Thêm vào Màn hình chính</strong>.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full min-h-[46px] rounded-xl bg-[#1B6B3A] text-white text-sm font-semibold hover:bg-[#14532D]"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}
    </>
  );
};
