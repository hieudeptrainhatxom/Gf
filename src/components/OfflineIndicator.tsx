import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-[72px] md:bottom-4 left-3 md:left-4 z-40 inline-flex items-center gap-2 rounded-xl bg-[#92400E] px-3.5 py-2 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>Đang ngoại tuyến — Hiển thị dữ liệu đã lưu</span>
    </div>
  );
};
