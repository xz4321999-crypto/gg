import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Flame,
  Package,
  Pause,
  Play,
  ShoppingCart,
} from 'lucide-react';
import { BESTSELLERS, PRODUCTS } from '../data/catalog';
import { Product } from '../types';
import { formatThb } from '../utils/promotions';
import { ProductVisual } from './ProductVisual';

interface BestsellersSectionProps {
  addedMap: Record<string, boolean>;
  onQuickAdd: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const BestsellersSection: React.FC<BestsellersSectionProps> = ({
  addedMap,
  onQuickAdd,
  onSelectProduct,
}) => {
  const entries = BESTSELLERS.map((bestseller) => ({
    bestseller,
    product: PRODUCTS.find((p) => p.id === bestseller.productId),
  })).filter(
    (item): item is { bestseller: (typeof BESTSELLERS)[number]; product: Product } =>
      Boolean(item.product)
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || entries.length <= 1) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % entries.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, entries.length, activeIndex]);

  if (entries.length === 0) return null;

  const activeEntry = entries[activeIndex];
  const { bestseller, product } = activeEntry;
  const isAdded = !!addedMap[product.id];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + entries.length) % entries.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % entries.length);
  };

  const handleSelectTab = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <section
      className="relative overflow-hidden border-b border-[#EF4444]/35 bg-[#0B192C] py-12"
      aria-label="สินค้าขายดี 5 อันดับยอดนิยม"
    >
      {/* Subtle ambient red-orange backlight behind bestseller section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-12 left-1/4 h-72 w-72 rounded-full bg-[#EF4444]/10 blur-[120px]" />
        <div className="absolute right-1/4 bottom-8 h-72 w-72 rounded-full bg-[#FF8A00]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Carousel Controls */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-1.5">
              <motion.span
                animate={{ scale: [1, 1.2, 1], rotate: [-4, 4, -4] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex text-[#FF5722]"
              >
                <Flame className="h-4 w-4 fill-[#FF5722] text-[#FFD54F]" />
              </motion.span>
              <p className="font-display text-xs font-extrabold tracking-[0.16em] text-[#FF6B35] uppercase">
                FEATURED BESTSELLERS · สินค้าขายดีประจำร้าน
              </p>
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
              สินค้าขายดี{' '}
              <span className="bg-gradient-to-r from-[#FF5722] via-[#FF9800] to-[#FFD54F] bg-clip-text text-transparent">
                5 อันดับยอดนิยม
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="mr-1 inline-flex items-center gap-2 rounded-lg border-2 border-[#FF4500] bg-gradient-to-r from-[#7F1D1D] via-[#B91C1C]/85 to-[#152A42] px-3.5 py-1 shadow-[0_0_18px_rgba(255,69,0,0.4)]">
              <Flame className="h-4 w-4 fill-[#FF9800] text-[#FFD54F]" />
              <span className="font-mono-num text-sm font-extrabold text-white">
                อันดับ {activeIndex + 1} / <span className="text-[#FFD54F]">{entries.length}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'หยุดเลื่อนอัตโนมัติ' : 'เปิดเลื่อนอัตโนมัติ'}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#EF4444]/60 bg-[#152A42] px-3 text-xs font-medium text-white transition-colors hover:border-[#FFD54F]"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#FF6B35]" />
                  <span>Auto</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#00E5FF]" />
                  <span>Paused</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="ดูสินค้าขายดีอันดับก่อนหน้า"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#EF4444]/60 bg-[#152A42] text-white transition-colors hover:border-[#FFD54F] hover:text-[#FFD54F]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="ดูสินค้าขายดีอันดับถัดไป"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#EF4444]/60 bg-[#152A42] text-white transition-colors hover:border-[#FFD54F] hover:text-[#FFD54F]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 5 Bestseller Quick-Selector Tabs */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {entries.map(({ bestseller: itemBestseller, product: itemProduct }, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={itemProduct.id}
                type="button"
                onClick={() => handleSelectTab(idx)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-lg border p-2 text-left transition-all duration-150 ${
                  isActive
                    ? 'border-[#FF5722] bg-gradient-to-r from-[#2A0E16] via-[#1D263E] to-[#152A42] ring-1 ring-[#FFD54F] shadow-[0_0_18px_rgba(255,87,34,0.35)]'
                    : 'border-white/15 bg-[#152A42]/50 opacity-75 hover:border-[#FF5722]/60 hover:opacity-100'
                }`}
              >
                <div className="h-11 w-14 shrink-0 overflow-hidden rounded border border-white/10 bg-[#0B192C]">
                  <ProductVisual
                    src={itemProduct.image}
                    alt={itemProduct.name}
                    category={itemProduct.category}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p
                    className={`font-mono-num text-[11px] font-extrabold ${
                      isActive ? 'text-[#FFD54F]' : 'text-[#D6B45A]'
                    }`}
                  >
                    อันดับ #{itemBestseller.rank}
                  </p>
                  <p className="truncate text-xs font-semibold text-white">{itemProduct.name}</p>
                </div>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#DC2626] via-[#FF5722] to-[#FFD54F]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Auto-Sliding 5-Product Showcase with Running Red-Flame Border */}
        <div
          className="relative mt-6"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Ambient fire aura glow behind the frame */}
          <div
            aria-hidden="true"
            className="flame-border-aura pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#DC2626] via-[#FF5722] to-[#FF9800]"
          />

          {/* Rotating red/orange flame border chase */}
          <div className="relative overflow-hidden rounded-xl p-[3px] shadow-[0_0_32px_rgba(239,68,68,0.45)]">
            <div aria-hidden="true" className="flame-border-runner pointer-events-none" />

            <div className="relative z-10 overflow-hidden rounded-[10px] bg-[#152A42]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, x: direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -24 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full p-5 sm:p-7"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Content Block 1: Prominent Product Visual with On-Image Rotate Buttons, Rank, Price & Actions */}
                    <div className="flex flex-col justify-between gap-4 lg:col-span-4 lg:border-r lg:border-white/10 lg:pr-6">
                      <div>
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#FF5722]/70 bg-[#0B192C] shadow-[0_0_18px_rgba(255,87,34,0.2)]">
                      <ProductVisual
                        src={product.image}
                        alt={product.name}
                        category={product.category}
                        loading="eager"
                        className="h-full w-full object-cover"
                      />

                      {/* Direct Left/Right Rotate Buttons on Image */}
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="เลื่อนรูปสินค้าก่อนหน้า"
                        className="absolute top-1/2 left-2.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-[#D6B45A]/80 bg-[#0B192C]/85 text-white backdrop-blur-sm transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="เลื่อนรูปสินค้าถัดไป"
                        className="absolute top-1/2 right-2.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-[#D6B45A]/80 bg-[#0B192C]/85 text-white backdrop-blur-sm transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center gap-2 text-xs text-[#FF8A00]">
                        <Flame className="h-3.5 w-3.5 fill-[#FF5722] text-[#FFD54F]" />
                        <span className="font-mono-num font-extrabold">
                          อันดับ #{bestseller.rank}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#CBD5E1]">{product.brand}</span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold leading-snug text-white">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#00E5FF]">
                        {bestseller.taglineTh}
                      </p>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1]">
                      {bestseller.block1Highlight}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                    <span className="font-mono-num text-2xl font-extrabold text-[#FFD54F]">
                      ฿{formatThb(product.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 bg-[#0B192C] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#FF8A00] hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>ดูสเปก</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#FFD54F]/70 bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#F97316] px-4 py-1.5 text-xs font-bold text-white shadow-[0_0_16px_rgba(239,68,68,0.4)] hover:brightness-110"
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>เพิ่มแล้ว</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="h-3.5 w-3.5" />
                            <span>ใส่ตะกร้า</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Content Block 2: Core Technical Specifications */}
                <div className="flex flex-col justify-between lg:col-span-4 lg:border-r lg:border-white/10 lg:pr-6">
                  <div>
                    <p className="text-xs font-semibold text-[#D6B45A]">
                      02. สเปกเทคนิคสำคัญ (Core Specifications)
                    </p>
                    <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                      {bestseller.block2Specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B192C]/75 px-3.5 py-3"
                        >
                          <dt className="text-xs text-[#CBD5E1]">{spec.label}</dt>
                          <dd className="font-mono-num text-right text-xs font-semibold text-white">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="mt-4 rounded-lg border border-white/10 bg-[#0B192C]/50 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
                    การเชื่อมต่อ:{' '}
                    <span className="font-medium text-white">{product.connectivity}</span>
                  </div>
                </div>

                {/* Content Block 3: Real-World Use Case & Box Contents */}
                <div className="flex flex-col justify-between lg:col-span-4">
                  <div>
                    <p className="text-xs font-semibold text-[#D6B45A]">
                      03. การใช้งานจริงและอุปกรณ์ในกล่อง
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white">
                      {bestseller.block3UseCase}
                    </p>
                    <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-white/10 bg-[#0B192C]/65 px-3.5 py-3 text-xs leading-relaxed text-[#CBD5E1]">
                      <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                      <span>{bestseller.block3BoxIncluded}</span>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-white/10 pt-3 text-xs font-medium text-[#FFD54F]">
                    {product.warranty} · พร้อมจัดส่งทั่วไทยหรือรับฟรีที่โรงเรียน
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
