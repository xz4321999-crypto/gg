import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  ClipboardList,
  Flame,
  Headphones,
  Home,
  Keyboard,
  Layers,
  LayoutGrid,
  Menu,
  Mic,
  MonitorCog,
  Mouse,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Speaker,
  Square,
  Truck,
  X,
} from 'lucide-react';
import { PRODUCTS, STORE_ASSETS } from '../data/catalog';
import { PageId } from '../types';
import {
  getProductSevenGroupId,
  SEVEN_PRODUCT_GROUPS,
  SevenGroupId,
} from '../utils/productTypes';
import { StoreImage } from './ProductVisual';
import { RgbLightStrip } from './RgbLightStrip';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  selectedBestsellerGroup: 'ALL' | SevenGroupId;
  onSelectBestsellerGroup: (group: 'ALL' | SevenGroupId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const GROUP_ICONS: Record<SevenGroupId, typeof Mouse> = {
  mice: Mouse,
  mousepads: Square,
  'keyboards-caps': Keyboard,
  headsets: Headphones,
  speakers: Speaker,
  mics: Mic,
  'desk-cables': MonitorCog,
};

const SEVEN_GROUP_COUNTS: Record<SevenGroupId, number> = (() => {
  const counts: Record<SevenGroupId, number> = {
    mice: 0,
    mousepads: 0,
    'keyboards-caps': 0,
    headsets: 0,
    speakers: 0,
    mics: 0,
    'desk-cables': 0,
  };
  for (const product of PRODUCTS) {
    counts[getProductSevenGroupId(product)] += 1;
  }
  return counts;
})();

const NAV_ITEMS: {
  id: PageId;
  label: string;
  icon: typeof Home;
  hot?: boolean;
  isDropdown?: boolean;
}[] = [
  { id: PageId.Home, label: 'หน้าแรก', icon: Home },
  { id: PageId.Catalog, label: 'สินค้าทั้งหมด', icon: LayoutGrid },
  {
    id: PageId.Bestsellers,
    label: 'สินค้าขายดีทั้งหมด',
    icon: Flame,
    hot: true,
    isDropdown: true,
  },
  { id: PageId.CategoriesBrands, label: 'หมวดหมู่ & ยี่ห้อ', icon: Layers },
  { id: PageId.Promotions, label: 'โปรโมชั่นมาแรง', icon: Sparkles },
  { id: PageId.Checkout, label: 'คำสั่งซื้อ', icon: ClipboardList },
  { id: PageId.Contact, label: 'ติดต่อเรา', icon: PhoneCall },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  selectedBestsellerGroup,
  onSelectBestsellerGroup,
  cartCount,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileBestsellersOpen, setMobileBestsellersOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      clearCloseTimer();
    };
  }, []);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChooseGroup = (group: 'ALL' | SevenGroupId) => {
    onSelectBestsellerGroup(group);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const handleDropdownMouseEnter = () => {
    clearCloseTimer();
    if (!dropdownOpen) {
      hoverOpenedAtRef.current = Date.now();
      setDropdownOpen(true);
    }
  };

  const handleDropdownMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  const handleDropdownButtonClick = () => {
    if (dropdownOpen && Date.now() - hoverOpenedAtRef.current < 300) {
      return;
    }
    setDropdownOpen((prev) => !prev);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#081323]/95 backdrop-blur-md">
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
      <div className="relative z-20 mx-auto flex h-20 max-w-7xl items-center justify-between gap-2.5 px-4 sm:px-6 lg:px-6 xl:gap-3 xl:px-8">
        {/* Zone 1: Brand Lockup with Subtitle & Glow */}
        <button
          type="button"
          onClick={() => handleSelectPage(PageId.Home)}
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B45A] xl:gap-3"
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
              className="relative h-11 w-11 shrink-0 rounded-lg border-2 border-[#D6B45A] object-cover shadow-[0_0_16px_rgba(214,180,90,0.3)] transition-transform duration-200 group-hover:scale-105 xl:h-12 xl:w-12"
            />
          </div>
          <div>
            <span className="block font-display text-base font-extrabold tracking-wide text-[#D6B45A] transition-colors group-hover:text-white sm:text-lg xl:text-xl">
              GEAR PRO <span className="text-white">STORE</span>
            </span>
            <span className="hidden text-[9px] font-semibold tracking-[0.14em] text-[#00E5FF] uppercase sm:block xl:text-[10px]">
              Esports &amp; Desk Peripherals
            </span>
          </div>
        </button>

        {/* Zone 2: Framed Nav Rail with Dropdown Menu & Sliding Active Indicator */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden items-center gap-0.5 rounded-xl border border-[#D6B45A]/30 bg-[#0B192C]/85 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:flex xl:gap-1 xl:p-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            if (item.isDropdown) {
              return (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={handleDropdownMouseEnter}
                  onMouseLeave={handleDropdownMouseLeave}
                >
                  <button
                    type="button"
                    onClick={handleDropdownButtonClick}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] xl:gap-1.5 xl:px-3 xl:text-[13px] ${
                      isActive || dropdownOpen
                        ? 'text-white'
                        : 'text-[#CBD5E1] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg border border-[#FF6B35]/80 bg-gradient-to-r from-[#2A1018] via-[#3A1620] to-[#152A42] shadow-[0_0_16px_rgba(255,87,34,0.3)]"
                      />
                    )}

                    <Icon
                      className="relative z-10 h-3.5 w-3.5 shrink-0 fill-[#FF5722]/80 text-[#FFD54F]"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{item.label}</span>
                    <ChevronDown
                      className={`relative z-10 h-3.5 w-3.5 shrink-0 text-[#FFD54F] transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />

                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute right-2.5 bottom-0 left-2.5 z-10 h-[2px] rounded-full bg-gradient-to-r from-[#FF5722] via-[#FFD54F] to-[#00E5FF]"
                      />
                    )}
                  </button>

                  {/* 7-Category Dropdown Panel */}
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="menu"
                        aria-label="สินค้าขายดีทั้งหมด 7 ประเภท"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        className="absolute top-full left-0 z-50 mt-2.5 w-[355px] overflow-hidden rounded-xl border border-[#FF6B35]/70 bg-[#0B192C]/98 shadow-[0_18px_48px_rgba(0,0,0,0.65),0_0_24px_rgba(255,87,34,0.22)] backdrop-blur-xl"
                      >
                        {/* Top Flame Header */}
                        <div className="border-b border-white/10 bg-gradient-to-r from-[#2A0E16] via-[#152A42] to-[#0B192C] px-4 py-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#FFD54F]">
                              <Flame className="h-3.5 w-3.5 fill-[#FF5722] text-[#FFD54F]" />
                              <span>สินค้าขายดีทั้งหมด · 7 ประเภท</span>
                            </span>
                            <span className="font-mono-num rounded bg-[#FF5722]/20 px-2 py-0.5 text-[10px] font-bold text-[#FF9800]">
                              {PRODUCTS.length} รุ่นแท้
                            </span>
                          </div>
                        </div>

                        <div className="p-2">
                          {/* View All 7 Categories */}
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => handleChooseGroup('ALL')}
                            className={`mb-1.5 flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left transition-colors ${
                              isActive && selectedBestsellerGroup === 'ALL'
                                ? 'border-[#FF5722]/80 bg-gradient-to-r from-[#7F1D1D]/70 to-[#9A3412]/50 text-white'
                                : 'border-white/10 bg-[#152A42]/70 text-white hover:border-[#D6B45A] hover:bg-[#152A42]'
                            }`}
                          >
                            <span className="inline-flex items-center gap-2.5">
                              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#FFD54F]/50 bg-[#0B192C] text-[#FFD54F]">
                                <Layers className="h-3.5 w-3.5" />
                              </span>
                              <span>
                                <span className="block text-xs font-bold">ดูสินค้าขายดีทั้งหมด 7 ประเภท</span>
                                <span className="block text-[10px] text-[#CBD5E1]">
                                  รวมทุกหมวดหมู่สินค้าในร้านหน้าเดียว
                                </span>
                              </span>
                            </span>
                            <span className="font-mono-num text-[11px] font-bold text-[#FFD54F]">
                              {PRODUCTS.length}
                            </span>
                          </button>

                          {/* 7 Specific Categories */}
                          <div className="space-y-0.5">
                            {SEVEN_PRODUCT_GROUPS.map((group) => {
                              const GroupIcon = GROUP_ICONS[group.id];
                              const count = SEVEN_GROUP_COUNTS[group.id];
                              const isSelected =
                                isActive && selectedBestsellerGroup === group.id;

                              return (
                                <button
                                  key={group.id}
                                  type="button"
                                  role="menuitem"
                                  onClick={() => handleChooseGroup(group.id)}
                                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left transition-colors ${
                                    isSelected
                                      ? 'border border-[#00E5FF]/60 bg-[#152A42] text-white'
                                      : 'border border-transparent text-[#CBD5E1] hover:border-white/10 hover:bg-[#152A42]/80 hover:text-white'
                                  }`}
                                >
                                  <span className="flex min-w-0 items-center gap-2.5">
                                    <span
                                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/15 bg-[#081323]"
                                      style={{ color: group.accent }}
                                    >
                                      <GroupIcon className="h-3.5 w-3.5" />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block truncate text-xs font-bold text-white">
                                        {group.labelTh}
                                      </span>
                                      <span className="block truncate text-[10px] text-[#94A3B8]">
                                        {group.labelEn}
                                      </span>
                                    </span>
                                  </span>
                                  <span className="font-mono-num ml-2 shrink-0 rounded border border-white/10 bg-[#081323] px-2 py-0.5 text-[11px] font-semibold text-[#D6B45A]">
                                    {count} รุ่น
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] xl:gap-1.5 xl:px-3 xl:text-[13px] ${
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
        <div className="flex shrink-0 items-center gap-2.5 xl:gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="group relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 overflow-hidden rounded-xl border border-[#D6B45A] bg-gradient-to-r from-[#152A42] to-[#1B3452] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap shadow-[0_0_14px_rgba(214,180,90,0.18)] transition-all duration-200 hover:border-[#00E5FF] hover:shadow-[0_0_22px_rgba(0,229,255,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] xl:min-h-[42px] xl:gap-2.5 xl:px-4 xl:text-sm"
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
          className="relative z-20 border-t border-[#D6B45A]/30 bg-[#0B192C] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;

              if (item.isDropdown) {
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-lg border border-[#FF6B35]/35 bg-[#101F35]"
                  >
                    <button
                      type="button"
                      onClick={() => setMobileBestsellersOpen((prev) => !prev)}
                      aria-expanded={mobileBestsellersOpen}
                      className={`flex min-h-[44px] w-full items-center justify-between px-3.5 text-sm font-semibold transition-colors ${
                        isActive ? 'text-[#FFD54F]' : 'text-white'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-[#FF6B35]" />
                        <span>{item.label}</span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#FFD54F] transition-transform duration-200 ${
                          mobileBestsellersOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {mobileBestsellersOpen && (
                      <div className="space-y-1 border-t border-white/10 bg-[#081323] p-2">
                        <button
                          type="button"
                          onClick={() => handleChooseGroup('ALL')}
                          className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-xs font-bold ${
                            isActive && selectedBestsellerGroup === 'ALL'
                              ? 'bg-[#7F1D1D]/70 text-[#FFD54F]'
                              : 'text-white hover:bg-[#152A42]'
                          }`}
                        >
                          <span>ทั้งหมด 7 ประเภท</span>
                          <span className="font-mono-num text-[#FFD54F]">
                            {PRODUCTS.length} รุ่น
                          </span>
                        </button>
                        {SEVEN_PRODUCT_GROUPS.map((group) => {
                          const GroupIcon = GROUP_ICONS[group.id];
                          const isSelected =
                            isActive && selectedBestsellerGroup === group.id;
                          return (
                            <button
                              key={group.id}
                              type="button"
                              onClick={() => handleChooseGroup(group.id)}
                              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-xs font-medium ${
                                isSelected
                                  ? 'bg-[#152A42] text-[#00E5FF]'
                                  : 'text-[#CBD5E1] hover:bg-[#152A42] hover:text-white'
                              }`}
                            >
                              <span className="inline-flex items-center gap-2">
                                <GroupIcon
                                  className="h-3.5 w-3.5"
                                  style={{ color: group.accent }}
                                />
                                <span>{group.labelTh}</span>
                              </span>
                              <span className="font-mono-num text-[11px] text-[#D6B45A]">
                                {SEVEN_GROUP_COUNTS[group.id]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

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
