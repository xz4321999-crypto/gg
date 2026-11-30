import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { PRODUCTS, STORE_ASSETS, STORE_CONTACT } from '../data/catalog';
import { StoreImage } from './ProductVisual';
import { RgbLightStrip } from './RgbLightStrip';

interface IntroSplashProps {
  onEnter: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const onEnterRef = useRef(onEnter);

  useEffect(() => {
    onEnterRef.current = onEnter;
  }, [onEnter]);

  useEffect(() => {
    const start = performance.now();
    const duration = 1500;
    let rafId = 0;
    let autoEnterTimer: number | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth easeOutCubic curve
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setIsReady(true);
        autoEnterTimer = window.setTimeout(() => {
          onEnterRef.current();
        }, 450);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (autoEnterTimer !== undefined) {
        window.clearTimeout(autoEnterTimer);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === 'Escape' || event.key === ' ') {
        event.preventDefault();
        onEnterRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="หน้าต่างต้อนรับเข้าสู่ GEAR PRO STORE"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#060E1A] text-white"
    >
      {/* Top animated RGB edge bar */}
      <RgbLightStrip variant="edge" className="relative z-20" />

      {/* Ambient gaming backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00E5FF]/10 blur-[130px]" />
        <div className="absolute left-1/3 top-1/3 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D6B45A]/10 blur-[110px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[340px] w-[340px] rounded-full bg-[#D946EF]/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Top quick-skip control */}
      <div className="relative z-20 flex items-center justify-end px-5 pt-4 sm:px-8 sm:pt-6">
        <button
          type="button"
          onClick={() => onEnterRef.current()}
          className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#D6B45A]/60 hover:bg-white/10 hover:text-white"
        >
          ข้ามอินโทร
        </button>
      </div>

      {/* Center hero logo & brand reveal */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-8 text-center">
        {/* Emblem with animated glow */}
        <motion.div
          initial={{ scale: 0.72, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-7 flex items-center justify-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.09, 1],
              opacity: [0.45, 0.85, 0.45],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#D6B45A]/45 via-[#00E5FF]/30 to-[#D946EF]/40 blur-2xl"
          />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute -inset-2 rounded-[22px] border border-dashed border-[#00E5FF]/35"
          />

          <div className="relative rounded-2xl border-2 border-[#D6B45A] bg-[#0B192C] p-1.5 shadow-[0_0_45px_rgba(214,180,90,0.35)]">
            <StoreImage
              src={STORE_ASSETS.logo}
              alt={`${STORE_CONTACT.storeName} Logo`}
              loading="eager"
              compact
              className="h-28 w-28 rounded-xl object-cover sm:h-32 sm:w-32"
            />
          </div>
        </motion.div>

        {/* Brand Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: 'easeOut' }}
          className="space-y-2.5"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#00E5FF] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#D6B45A]" />
            <span>Official Flagship Showcase</span>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-wider text-white sm:text-5xl">
            GEAR{' '}
            <span className="bg-gradient-to-r from-[#D6B45A] via-[#FFE596] to-[#00E5FF] bg-clip-text text-transparent">
              PRO
            </span>{' '}
            STORE
          </h1>

          <p className="text-sm font-medium text-[#CBD5E1] sm:text-base">
            ศูนย์รวมอุปกรณ์คอมพิวเตอร์และเกมมิ่งเกียร์ของแท้
          </p>
        </motion.div>

        {/* Animated RGB strip accent */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.4 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="my-6 w-full max-w-sm overflow-hidden rounded-full shadow-[0_0_18px_rgba(0,229,255,0.22)]"
        >
          <RgbLightStrip variant="edge" />
        </motion.div>

        {/* Store authenticity highlights */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mb-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#CBD5E1] sm:text-sm"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-white">
            <ShieldCheck className="h-4 w-4 text-[#D6B45A]" />
            สินค้าแท้ {PRODUCTS.length} รุ่น
          </span>
          <span className="text-white/30">•</span>
          <span>ประกันศูนย์ไทย</span>
          <span className="text-white/30">•</span>
          <span>วิทยาลัยอาชีวศึกษาเอเซีย</span>
        </motion.div>

        {/* Smooth auto-loading progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42 }}
          className="w-full max-w-xs space-y-2"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#CBD5E1]">
            <span>
              {isReady ? 'กำลังพาเข้าสู่หน้าร้าน...' : 'กำลังเตรียมข้อมูลสินค้า...'}
            </span>
            <span className="font-mono-num text-[#D6B45A]">{progress}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#152A42]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#D6B45A] via-[#00E5FF] to-[#D946EF] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom animated RGB edge bar */}
      <RgbLightStrip variant="edge" className="relative z-20" />
    </motion.div>
  );
};
