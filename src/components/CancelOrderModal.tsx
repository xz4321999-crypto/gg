import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, RotateCcw, X, XCircle } from 'lucide-react';
import { formatThb } from '../utils/promotions';

export interface CancelOrderModalProps {
  isOpen: boolean;
  mode: 'draft' | 'confirmed';
  orderId?: string;
  itemCount: number;
  totalAmount: number;
  onClose: () => void;
  onConfirmCancel: (options: { reason: string; restoreToCart: boolean }) => void;
}

const CANCEL_REASONS = [
  'ต้องการเปลี่ยนรุ่นสินค้า / แก้ไขรายการในออเดอร์',
  'ต้องการแก้ไขที่อยู่จัดส่ง หรือเปลี่ยนวิธีรับสินค้า',
  'เปลี่ยนช่องทางชำระเงิน',
  'เปลี่ยนใจ ยังไม่สะดวกสั่งซื้อในตอนนี้',
];

export const CancelOrderModal: React.FC<CancelOrderModalProps> = ({
  isOpen,
  mode,
  orderId,
  itemCount,
  totalAmount,
  onClose,
  onConfirmCancel,
}) => {
  const [selectedReason, setSelectedReason] = useState(CANCEL_REASONS[0]);
  const [customNote, setCustomNote] = useState('');
  const [restoreToCart, setRestoreToCart] = useState(mode === 'confirmed');

  useEffect(() => {
    if (!isOpen) return;
    setSelectedReason(CANCEL_REASONS[0]);
    setCustomNote('');
    setRestoreToCart(mode === 'confirmed');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, mode, onClose]);

  const handleConfirm = () => {
    const finalReason = customNote.trim()
      ? `${selectedReason} (${customNote.trim()})`
      : selectedReason;
    onConfirmCancel({
      reason: finalReason,
      restoreToCart: mode === 'confirmed' ? restoreToCart : false,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-order-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060E1A]/85 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative w-full max-w-lg overflow-hidden rounded-xl border border-[#EF4444]/80 bg-[#152A42] shadow-[0_24px_60px_rgba(0,0,0,0.75),0_0_28px_rgba(239,68,68,0.28)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Crimson Alert Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#DC2626] via-[#FF5722] to-[#F59E0B]" />

            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่างยกเลิกออเดอร์"
              className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#0B192C]/90 text-[#CBD5E1] transition-colors hover:border-[#00E5FF] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 sm:p-7">
              <div className="flex items-start gap-3.5 pr-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EF4444]/70 bg-[#450A0A]/70 text-[#F87171]">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#F87171] uppercase">
                    CANCEL ORDER CONFIRMATION
                  </p>
                  <h2
                    id="cancel-order-modal-title"
                    className="mt-0.5 font-display text-xl font-extrabold text-white"
                  >
                    {mode === 'confirmed' && orderId
                      ? `ยืนยันยกเลิกออเดอร์ #${orderId}`
                      : 'ยืนยันยกเลิกคำสั่งซื้อนี้'}
                  </h2>
                </div>
              </div>

              {/* Order Summary Box */}
              <div className="mt-5 flex items-center justify-between rounded-lg border border-[#D6B45A]/35 bg-[#0B192C] px-4 py-3 text-sm">
                <div>
                  <p className="text-xs text-[#CBD5E1]">
                    จำนวนสินค้าทั้งหมด{' '}
                    <strong className="font-mono-num text-white">{itemCount} ชิ้น</strong>
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                    {mode === 'confirmed'
                      ? 'หากยืนยัน ระบบจะเปลี่ยนสถานะคำสั่งซื้อนี้เป็นยกเลิกทันที'
                      : 'หากยืนยัน สินค้าทั้งหมดในรายการสั่งซื้อและข้อมูลที่กรอกจะถูกล้างออก'}
                  </p>
                </div>
                <span className="font-mono-num shrink-0 text-base font-extrabold text-[#FFD54F]">
                  ฿{formatThb(totalAmount)}
                </span>
              </div>

              {/* Reason Selection */}
              <div className="mt-5">
                <label className="block text-xs font-bold text-[#D6B45A]">
                  เลือกเหตุผลในการยกเลิกออเดอร์
                </label>
                <div className="mt-2.5 space-y-2">
                  {CANCEL_REASONS.map((reason) => {
                    const isSelected = selectedReason === reason;
                    return (
                      <label
                        key={reason}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs transition-colors ${
                          isSelected
                            ? 'border-[#EF4444]/80 bg-[#0B192C] text-white'
                            : 'border-white/10 bg-[#0B192C]/55 text-[#CBD5E1] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="cancel-reason"
                          checked={isSelected}
                          onChange={() => setSelectedReason(reason)}
                          className="h-3.5 w-3.5 accent-[#EF4444]"
                        />
                        <span>{reason}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Optional Custom Note */}
              <div className="mt-4">
                <label htmlFor="cancel-note" className="block text-xs font-medium text-[#CBD5E1]">
                  หมายเหตุเพิ่มเติม (ถ้ามี)
                </label>
                <input
                  id="cancel-note"
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="ระบุรายละเอียดเพิ่มเติม..."
                  className="mt-1.5 h-10 w-full rounded-lg border border-white/15 bg-[#0B192C] px-3 text-xs text-white placeholder-[#64748B] focus:border-[#00E5FF] focus:outline-none"
                />
              </div>

              {/* Restore to Cart Option for Confirmed Orders */}
              {mode === 'confirmed' && (
                <label className="mt-4 flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#00E5FF]/35 bg-[#0B192C]/80 px-3.5 py-2.5 text-xs text-white">
                  <input
                    type="checkbox"
                    checked={restoreToCart}
                    onChange={(e) => setRestoreToCart(e.target.checked)}
                    className="h-4 w-4 accent-[#00E5FF]"
                  />
                  <RotateCcw className="h-3.5 w-3.5 shrink-0 text-[#00E5FF]" />
                  <span>นำสินค้าในออเดอร์นี้กลับใส่ตะกร้าไว้ด้วย (เพื่อแก้ไขหรือสั่งซื้อใหม่)</span>
                </label>
              )}

              {/* Modal Action Buttons */}
              <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg border border-[#D6B45A]/50 bg-[#0B192C] px-5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
                >
                  เก็บออเดอร์ไว้
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#FCA5A5]/60 bg-gradient-to-r from-[#DC2626] to-[#B91C1C] px-5 py-2 text-xs font-bold text-white shadow-[0_0_16px_rgba(220,38,38,0.4)] transition-all hover:brightness-110"
                >
                  <XCircle className="h-4 w-4" />
                  <span>ยืนยันยกเลิกออเดอร์</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
