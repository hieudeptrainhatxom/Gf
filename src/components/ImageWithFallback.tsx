import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF2EC] via-[#F3F7F4] to-[#E2ECE4] text-[#2F5B3E] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-white/80 border border-[#D4E2D7] flex items-center justify-center mb-2.5">
          <Sprout className="w-6 h-6 text-[#1B6B3A]" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium text-[#132219] line-clamp-2 max-w-[200px]">
          {fallbackTitle || alt}
        </span>
        <span className="text-xs text-[#516358] mt-1">GF Mall · Nông sản xanh</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
