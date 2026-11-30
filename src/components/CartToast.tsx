import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ShoppingBag, X } from 'lucide-react';
import { Product } from '../types';
import { formatThb } from '../utils/promotions';
import { ProductVisual } from './ProductVisual';

export interface CartToastItem {
  id: string;
  product: Product;
  quantity: number;
}

interface CartToastStackProps {
  toasts: CartToastItem[];
  onDismiss: (id: string) => void;
  onOpenCart: () => void;
}

export const CartToastStack: React.FC<CartToastStackProps> = ({
  toasts,
  onDismiss,
  onOpenCart,
}) => {
  return (
    <div
      aria-live="polite"
      aria-label="การแจ้งเตือนการเพิ่มสินค้าลงตะกร้า"
      className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 48, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 48, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            className="pointer-events-auto relative overflow-hidden rounded-xl border border-[#D6B45A] bg-[#0B192C]/95 shadow-[0_16px_36px_rgba(0,0,0,0.6),0_0_20px_rgba(0,229,255,0.22)] backdrop-blur-md"
          >
            <div className="flex items-start gap-3 p-3.5">
              {/* Product Thumbnail */}
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#D6B45A]/60 bg-[#152A42]">
                <ProductVisual
                  src={toast.product.image}
                  alt={toast.product.name}
                  category={toast.product.category}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Toast Body */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00E5FF]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                    <span>เพิ่มลงตะกร้าแล้ว (+{toast.quantity} ชิ้น)</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onDismiss(toast.id)}
                    aria-label="ปิดการแจ้งเตือน"
                    className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-1 truncate font-display text-sm font-bold text-white">
                  {toast.product.name}
                </p>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="font-mono-num text-xs font-extrabold text-[#D6B45A]">
                    ฿{formatThb(toast.product.price * toast.quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      onDismiss(toast.id);
                      onOpenCart();
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D6B45A]/70 bg-[#152A42] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
                  >
                    <ShoppingBag className="h-3 w-3 text-[#D6B45A]" />
                    <span>ดูตะกร้าสินค้า</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Shrinking 3.5s Progress Bar */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 3.5, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-[3px] w-full bg-gradient-to-r from-[#D6B45A] via-[#00E5FF] to-[#D946EF]"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
