import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, QrCode, Smartphone, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PWAInstallButton } from './PWAInstallButton';

interface OpenOnPhoneModalProps {
  open: boolean;
  onClose: () => void;
}

export const OpenOnPhoneModal: React.FC<OpenOnPhoneModalProps> = ({ open, onClose }) => {
  const { showToast } = useStore();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const href = window.location.href;
    // Automatically switch dev preview link to Shared App link so other phones can scan & open
    if (href.includes('://ais-dev-')) {
      return href.replace('://ais-dev-', '://ais-pre-');
    }
    return href;
  }, [open]);

  const isAiStudioSharedLink = shareUrl.includes('://ais-pre-');

  useEffect(() => {
    if (!open || !shareUrl) return;
    let active = true;
    QRCode.toDataURL(shareUrl, {
      width: 260,
      margin: 2,
      color: {
        dark: '#132219',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [open, shareUrl]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showToast('Đã sao chép đường dẫn chia sẻ GF Mall.', 'success');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast('Không thể tự động sao chép, bạn hãy chọn và chép đường dẫn bên dưới.', 'info');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#132219]/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Mở GF Mall trên điện thoại"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-6 pb-8 sm:pb-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="w-10 h-1.5 bg-[#DCE4DC] rounded-full mx-auto sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-[#E9F3EC] text-[#1B6B3A] flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-[#132219]">
                Mở GF Mall trên điện thoại
              </h2>
              <p className="text-xs text-[#516358]">
                Quét mã QR bằng Camera hoặc Zalo để truy cập ngay
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#516358] hover:bg-[#F4F7F4]"
            aria-label="Đóng hộp thoại QR"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col items-center p-5 rounded-2xl bg-[#F7F9F7] border border-[#DCE4DC]">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="Mã QR mở ứng dụng GF Mall trên điện thoại"
              className="w-52 h-52 rounded-xl bg-white p-2 border border-[#DCE4DC]"
            />
          ) : (
            <div className="w-52 h-52 rounded-xl bg-white border border-[#DCE4DC] flex flex-col items-center justify-center text-[#516358] gap-2">
              <QrCode className="w-8 h-8 text-[#1B6B3A]" />
              <span className="text-xs">Đang tạo mã QR...</span>
            </div>
          )}

          {isAiStudioSharedLink ? (
            <p className="mt-3 text-xs text-center text-[#3C4F43] leading-relaxed">
              Mã QR đã tự động trỏ tới <strong>Link chia sẻ (Shared App)</strong>. Hãy đảm bảo bạn đã bật quyền chia sẻ bằng nút <strong>Share</strong> ở góc trên AI Studio để điện thoại khác quét vào được.
            </p>
          ) : (
            <p className="mt-3 text-xs text-center text-[#516358] leading-relaxed">
              Quét mã bằng camera điện thoại để mở trực tiếp GF Mall và cài ra màn hình chính.
            </p>
          )}
        </div>

        {/* Copy link row */}
        <div className="space-y-2">
          <label htmlFor="gfmall-share-url" className="block text-xs font-semibold text-[#516358]">
            {isAiStudioSharedLink ? 'Đường dẫn chia sẻ cho điện thoại khác' : 'Đường dẫn ứng dụng'}
          </label>
          <div className="flex gap-2">
            <input
              id="gfmall-share-url"
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 h-11 px-3 rounded-xl bg-[#F7F9F7] border border-[#DCE4DC] text-xs font-mono text-[#132219] truncate"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] px-4 rounded-xl bg-[#1B6B3A] text-white text-xs font-semibold hover:bg-[#14532D] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
            </button>
          </div>
        </div>

        <div className="pt-2 border-t border-[#EFF3EF] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <PWAInstallButton variant="full" alwaysShowGuide />
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 rounded-xl border border-[#DCE4DC] text-sm font-semibold text-[#132219] hover:bg-[#F4F7F4]"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
