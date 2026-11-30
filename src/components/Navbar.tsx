import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ClipboardList,
  Flame,
  Home,
  Layers,
  LayoutGrid,
  Menu,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { STORE_ASSETS } from '../data/catalog';
import { PageId } from '../types';
import { StoreImage } from './ProductVisual';
import { RgbLightStrip } from './RgbLightStrip';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: {
  id: PageId;
  label: string;
  icon: typeof Home;
  hot?: boolean;
}[] = [
  { id: PageId.Home, label: 'หน้าแรก', icon: Home },
  { id: PageId.Catalog, label: 'สินค้าทั้งหมด', icon: LayoutGrid },
  { id: PageId.CategoriesBrands, label: 'หมวดหมู่ & ยี่ห้อ', icon: Layers },
  { id: PageId.Promotions, label: 'โปรโมชั่นมาแรง', icon: Flame, hot: true },
  { id: PageId.Checkout, label: 'คำสั่งซื้อ', icon: ClipboardList },
  { id: PageId.Contact, label: 'ติดต่อเรา', icon: PhoneCall },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 overflow-hidden bg-[#081323]/95 backdrop-blur-md">
      {/* Subtle Ambient Header Backlighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-12 left-1/4 h-28 w-72 rounded-full bg-[#00E5FF]/10 blur-3xl" />
        <div className="absolute -top-12 right-1/4 h-28 w-72 rounded-full bg-[#D946EF]/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      {/* Slim Top Store Highlights Bar */}
      <div className="relative z-10 border-b border-white/10 bg-gradient-to-r from-[#060E1A] via-[#10223B] to-[#060E1A] px-4 py-1.5 text-[11px] font-medium text-[#CBD5E1]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 sm:justify-between">
          <span className="inline-flex items-center gap-1.5 text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-[#D6B45A]" />
            <span>สินค้าแท้ 100% ประกันศูนย์ไทยทุกชิ้น</span>
          </span>
          <div className="hidden items-center gap-5 md:flex">
            <span className="inline-flex items-center gap-1.5 text-[#00E5FF]">
              <Sparkles className="h-3.5 w-3.5 text-[#D6B45A]" />
              <span>จับคู่เมาส์ + คีย์บอร์ด ลดทันที 15%</span>
            </span>
            <span aria-hidden="true" className="text-white/25">
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#D946EF]" />
              <span>ส่งฟรีเมื่อช้อปครบ 2,500.- หรือนัดรับฟรีที่วิทยาลัยอาชีวศึกษาเอเซีย</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="relative z-10 mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup with Subtitle & Glow */}
        <button
          type="button"
          onClick={() => handleSelectPage(PageId.Home)}
          className="group flex shrink-0 cursor-pointer items-center gap-3.5 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B45A]"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-xl bg-gradient-to-tr from-[#D6B45A]/35 via-[#00E5FF]/25 to-[#D946EF]/30 opacity-70 blur-sm transition-opacity group-hover:opacity-100"
            />
            <StoreImage
              src={STORE_ASSETS.logo}
              alt="GEAR PRO STORE"
              loading="eager"
              compact
              className="relative h-12 w-12 shrink-0 rounded-lg border-2 border-[#D6B45A] object-cover shadow-[0_0_16px_rgba(214,180,90,0.3)] transition-transform duration-200 group-hover:scale-105 sm:h-13 sm:w-13"
            />
          </div>
          <div>
            <span className="block font-display text-lg font-extrabold tracking-wide text-[#D6B45A] transition-colors group-hover:text-white sm:text-xl">
              GEAR PRO <span className="text-white">STORE</span>
            </span>
            <span className="hidden text-[10px] font-semibold tracking-[0.16em] text-[#00E5FF] uppercase sm:block">
              Esports &amp; Desk Peripherals
            </span>
          </div>
        </button>

        {/* Zone 2: Framed Nav Rail with Icons & Sliding Active Indicator */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden items-center gap-1 rounded-xl border border-[#D6B45A]/30 bg-[#0B192C]/85 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] xl:px-4 xl:text-sm ${
                  isActive
                    ? 'text-white'
                    : 'text-[#CBD5E1] hover:bg-white/5 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-[#D6B45A]/75 bg-gradient-to-r from-[#152A42] via-[#1C3858] to-[#152A42] shadow-[0_0_16px_rgba(0,229,255,0.2)]"
                  />
                )}

                <Icon
                  className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
                    item.hot
                      ? 'text-[#FF6B35]'
                      : isActive
                        ? 'text-[#00E5FF]'
                        : 'text-[#D6B45A]/80'
                  }`}
                  aria-hidden="true"
                />
                <span className="relative z-10">{item.label}</span>

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 bottom-0 left-2.5 z-10 h-[2px] rounded-full bg-gradient-to-r from-[#D6B45A] via-[#00E5FF] to-[#D946EF]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Cart CTA with Animated Counter */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="group relative inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl border border-[#D6B45A] bg-gradient-to-r from-[#152A42] to-[#1B3452] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shadow-[0_0_14px_rgba(214,180,90,0.18)] transition-all duration-200 hover:border-[#00E5FF] hover:shadow-[0_0_22px_rgba(0,229,255,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
          >
            <ShoppingBag
              className="h-4 w-4 text-[#D6B45A] transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <span>ตะกร้าสินค้า</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.25 }}
              className={`font-mono-num inline-flex min-w-[24px] items-center justify-center rounded-md px-1.5 py-0.5 text-xs font-extrabold ${
                cartCount > 0
                  ? 'bg-gradient-to-r from-[#D6B45A] to-[#FFE082] text-[#0B192C]'
                  : 'bg-[#0B192C] text-[#D6B45A]'
              }`}
            >
              {cartCount}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#D6B45A]/40 bg-[#152A42] text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="เมนูมือถือ"
          className="relative z-10 border-t border-[#D6B45A]/30 bg-[#0B192C] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border border-[#D6B45A]/60 bg-[#152A42] text-[#D6B45A]'
                      : 'text-[#CBD5E1] hover:bg-[#152A42]/60 hover:text-white'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 ${
                        item.hot ? 'text-[#FF6B35]' : 'text-[#00E5FF]'
                      }`}
                    />
                    <span>{item.label}</span>
                  </span>
                  {isActive && <span className="text-xs text-[#00E5FF]">กำลังดู</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
      <RgbLightStrip variant="edge" className="relative z-10" />
    </header>
  );
};
