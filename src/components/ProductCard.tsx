import React from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../data/constants';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, addToCart } = useStore();
  const isOutOfStock = product.stock <= 0;
  const primaryImg = product.images[0];

  const handleOpenDetail = () => {
    navigate('product', { productId: product.id });
  };

  return (
    <article className="group bg-white border border-[#DCE4DC] rounded-xl sm:rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#B8CBB9]">
      <button
        type="button"
        onClick={handleOpenDetail}
        className="relative aspect-[4/3] w-full bg-[#EFF3EF] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
        aria-label={`Xem chi tiết ${product.name}`}
      >
        <ImageWithFallback
          src={primaryImg?.url || ''}
          alt={primaryImg?.alt || product.name}
          fallbackTitle={product.name}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-[#132219]/45 flex items-center justify-center">
            <span className="px-2.5 py-1 bg-white text-[#132219] text-[11px] sm:text-xs font-semibold rounded-md">
              Tạm hết hàng
            </span>
          </div>
        )}
      </button>

      <div className="p-2.5 sm:p-4 flex flex-col flex-1">
        {/* Quiet unboxed metadata line */}
        <div className="flex items-center justify-between gap-1.5 text-[11px] sm:text-xs text-[#516358]">
          <span className="truncate">{product.origin}</span>
          <span className="inline-flex items-center gap-0.5 shrink-0 tabular-nums text-[#132219] font-medium">
            <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#B45309] text-[#B45309]" aria-hidden="true" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleOpenDetail}
          className="mt-1 sm:mt-1.5 text-left font-display text-[14px] sm:text-[16px] font-semibold text-[#132219] leading-snug line-clamp-2 min-h-[2.6em] hover:text-[#1B6B3A] transition-colors"
        >
          {product.name}
        </button>

        <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-[#516358] truncate">
          {product.unit}
          <span className="hidden sm:inline"> · {product.supplierName}</span>
        </p>

        <div className="mt-auto pt-2.5 sm:pt-4">
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <span className="text-[15px] sm:text-[17px] font-bold text-[#1B6B3A] tabular-nums">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[11px] sm:text-xs text-[#738479] line-through tabular-nums">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>
          <p className="hidden sm:block text-[11px] text-[#516358] mt-0.5">
            {isOutOfStock ? 'Đợi đợt thu hoạch mới' : `Còn ${product.stock} phần`}
          </p>
        </div>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={() => addToCart(product.id, 1, false)}
          className={`mt-2.5 sm:mt-3 w-full min-h-[44px] px-2.5 sm:px-4 py-2.5 rounded-lg sm:rounded-xl text-[13px] sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap ${
            isOutOfStock
              ? 'bg-[#EFF3EF] text-[#7A8B80] cursor-not-allowed'
              : 'bg-[#1B6B3A] text-white hover:bg-[#14532D] active:scale-[0.98]'
          }`}
        >
          <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="sm:hidden">{isOutOfStock ? 'Hết hàng' : 'Thêm giỏ'}</span>
          <span className="hidden sm:inline">{isOutOfStock ? 'Tạm hết hàng' : 'Thêm vào giỏ'}</span>
        </button>
      </div>
    </article>
  );
};
