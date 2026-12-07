import React, { useEffect, useRef, useState } from 'react';
import {
  Hand,
  Pause,
  Play,
  Rotate3d,
  RotateCcw,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Product } from '../types';
import { formatThb } from '../utils/promotions';
import { ProductVisual } from './ProductVisual';

interface Product360ViewerProps {
  product: Product;
  compact?: boolean;
  onComplete360?: () => void;
}

const ANGLE_PRESETS: { label: string; angle: number }[] = [
  { label: 'ด้านหน้า 0°', angle: 0 },
  { label: 'เฉียงขวา 45°', angle: 45 },
  { label: 'ด้านข้าง 90°', angle: 90 },
  { label: 'สเปกหลัง 180°', angle: 180 },
  { label: 'เฉียงซ้าย 315°', angle: 315 },
];

export const Product360Viewer: React.FC<Product360ViewerProps> = ({
  product,
  compact = false,
  onComplete360,
}) => {
  const [rawYaw, setRawYaw] = useState(0);
  const [pitch, setPitch] = useState(-4);
  const [zoom, setZoom] = useState(1);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const hasTriggeredCompleteRef = useRef(false);
  const onComplete360Ref = useRef(onComplete360);
  onComplete360Ref.current = onComplete360;

  // Reset rotation smoothly when switching to another product
  useEffect(() => {
    setRawYaw(0);
    setPitch(-4);
    setZoom(1);
    hasTriggeredCompleteRef.current = false;
  }, [product.id]);

  // Smooth 360-degree auto-rotation loop
  useEffect(() => {
    if (!autoRotate || isDragging) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTimeRef.current !== null) {
        const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
        setRawYaw((prev) => prev + dt * 45);
      }
      lastTimeRef.current = now;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      lastTimeRef.current = null;
    };
  }, [autoRotate, isDragging]);

  // Advance immediately to next product when full 360° rotation completes
  useEffect(() => {
    if (
      onComplete360Ref.current &&
      autoRotate &&
      !isDragging &&
      rawYaw >= 360 &&
      !hasTriggeredCompleteRef.current
    ) {
      hasTriggeredCompleteRef.current = true;
      onComplete360Ref.current();
    }
  }, [rawYaw, autoRotate, isDragging]);

  const normalizedAngle = ((Math.round(rawYaw) % 360) + 360) % 360;
  const displayAngle =
    onComplete360 && rawYaw >= 0 && rawYaw <= 360
      ? Math.min(360, Math.round(rawYaw))
      : normalizedAngle;
  const sheenOffset = 50 + Math.sin((rawYaw * Math.PI) / 180) * 42;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setAutoRotate(false);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      yaw: rawYaw,
      pitch,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setRawYaw(dragStartRef.current.yaw + dx * 0.75);
    setPitch(Math.max(-22, Math.min(22, dragStartRef.current.pitch - dy * 0.25)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
    }
    dragStartRef.current = null;
    setIsDragging(false);
  };

  const handleJumpAngle = (targetAngle: number) => {
    if (onComplete360Ref.current && targetAngle >= 360) {
      if (!hasTriggeredCompleteRef.current) {
        hasTriggeredCompleteRef.current = true;
        onComplete360Ref.current();
      }
      return;
    }
    setAutoRotate(false);
    setRawYaw((prev) => {
      const currentMod = ((prev % 360) + 360) % 360;
      let diff = targetAngle - currentMod;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      return prev + diff;
    });
  };

  const handleResetView = () => {
    setRawYaw(0);
    setPitch(-4);
    setZoom(1);
    setAutoRotate(false);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Interactive 3D 360° Turntable Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-label={`มุมมองสินค้า 360 องศา สำหรับ ${product.name}`}
        className={`relative select-none overflow-hidden rounded-xl border border-[#00E5FF]/45 bg-[radial-gradient(circle_at_50%_38%,#183558_0%,#0B192C_62%,#060E1A_100%)] ${
          compact ? 'h-[280px] sm:h-[310px]' : 'h-[340px] sm:h-[420px]'
        } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{ touchAction: 'none', perspective: '1200px' }}
      >
        {/* Subtle Studio Cyber Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #00E5FF 1px, transparent 1px), linear-gradient(to bottom, #00E5FF 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Top Left 360° Status Badge & Angle Readout */}
        <div className="pointer-events-none absolute top-3 left-3 z-20 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#00E5FF]/60 bg-[#081323]/90 px-2.5 py-1 text-[11px] font-bold text-[#00E5FF]">
            <Rotate3d className="h-3.5 w-3.5" />
            <span>360° VIEW</span>
          </span>
          <span className="font-mono-num rounded-md border border-[#D6B45A]/50 bg-[#081323]/90 px-2 py-1 text-[11px] font-bold text-[#FFD54F]">
            {displayAngle}°
          </span>
        </div>

        {/* Top Right Drag Hint */}
        <div className="pointer-events-none absolute top-3 right-3 z-20 hidden items-center gap-1.5 rounded-md border border-white/15 bg-[#081323]/85 px-2.5 py-1 text-[11px] text-[#CBD5E1] sm:inline-flex">
          <Hand className="h-3.5 w-3.5 text-[#D6B45A]" />
          <span>ลากซ้าย-ขวาเพื่อหมุน 360°</span>
        </div>

        {/* Rotating Circular Turntable Ring Underneath */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-4 left-0 flex items-center justify-center"
        >
          <div
            className="relative h-48 w-48 rounded-full border-2 border-dashed border-[#00E5FF]/35 shadow-[0_0_32px_rgba(0,229,255,0.2)] sm:h-60 sm:w-60"
            style={{
              transform: `rotateX(74deg) rotateZ(${rawYaw}deg)`,
              transition: isDragging ? 'none' : 'transform 80ms linear',
            }}
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
            <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#D6B45A]" />
            <span className="absolute top-1/2 -left-1.5 h-2 w-2 -translate-y-1/2 rounded-full bg-[#D946EF]" />
            <span className="absolute top-1/2 -right-1.5 h-2 w-2 -translate-y-1/2 rounded-full bg-[#D946EF]" />
          </div>
        </div>

        {/* 3D Product Showcase Slab */}
        <div className="relative z-10 flex h-full w-full items-center justify-center p-6 sm:p-10">
          <div
            className={`relative ${
              compact ? 'h-48 w-64 sm:h-52 sm:w-72' : 'h-60 w-80 sm:h-72 sm:w-96'
            }`}
            style={{
              transformStyle: 'preserve-3d',
              transform: `scale(${zoom}) rotateX(${pitch}deg) rotateY(${rawYaw}deg)`,
              transition: isDragging ? 'none' : 'transform 120ms ease-out',
            }}
          >
            {/* Front Studio Visual Face */}
            <div
              className="absolute inset-0 overflow-hidden rounded-xl border-2 border-[#D6B45A]/80 bg-[#0B192C] shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'translateZ(10px)',
              }}
            >
              <ProductVisual
                key={product.id}
                src={product.image}
                alt={product.name}
                category={product.category}
                loading="eager"
                className="pointer-events-none h-full w-full object-cover"
              />
              {/* Dynamic Specular Sheen as angle rotates */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(105deg, transparent ${Math.max(0, sheenOffset - 22)}%, rgba(255,255,255,0.18) ${sheenOffset}%, transparent ${Math.min(100, sheenOffset + 22)}%)`,
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060E1A]/90 via-[#060E1A]/40 to-transparent px-3.5 py-2.5">
                <p className="text-[11px] font-bold text-[#D6B45A]">{product.brand}</p>
                <p className="truncate text-xs font-bold text-white">{product.name}</p>
              </div>
            </div>

            {/* 3D Side Depth Rim Faces (visible near 90° / 270°) */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-[20px] rounded-sm border border-[#00E5FF]/50 bg-gradient-to-b from-[#152A42] via-[#00E5FF]/30 to-[#D6B45A]/30"
              style={{
                transform: 'rotateY(-90deg) translateZ(10px)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 bottom-0 w-[20px] rounded-sm border border-[#00E5FF]/50 bg-gradient-to-b from-[#152A42] via-[#00E5FF]/30 to-[#D6B45A]/30"
              style={{
                transform: 'rotateY(90deg) translateZ(10px)',
              }}
            />

            {/* Back Spec & Authenticity Face (visible around 180°) */}
            <div
              className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border-2 border-[#00E5FF]/80 bg-gradient-to-br from-[#0F233B] via-[#0B192C] to-[#07111E] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg) translateZ(10px)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00E5FF]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>SPECIFICATION BACKPLATE</span>
                  </span>
                  <span className="font-mono-num text-xs font-extrabold text-[#D6B45A]">
                    ฿{formatThb(product.price)}
                  </span>
                </div>
                <p className="mt-2 line-clamp-1 font-display text-sm font-bold text-white">
                  {product.name}
                </p>
                <p className="text-[11px] text-[#D6B45A]">{product.connectivity}</p>
                <ul className="mt-2.5 space-y-1 text-[11px] text-[#CBD5E1]">
                  {product.specs.slice(0, 4).map((spec) => (
                    <li key={spec} className="flex items-start gap-1.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00E5FF]" />
                      <span className="line-clamp-1">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-white/10 pt-2 text-[10px] text-[#CBD5E1]/90">
                <span className="font-semibold text-white">{product.warranty}</span> ·{' '}
                <span>{product.boxContents}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Angle Slider & Playback / Zoom Controls */}
      <div className="rounded-xl border border-white/10 bg-[#081323]/90 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                autoRotate
                  ? 'border-[#00E5FF] bg-[#152A42] text-[#00E5FF]'
                  : 'border-[#D6B45A]/60 bg-[#0B192C] text-white hover:border-[#00E5FF]'
              }`}
            >
              {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoRotate ? 'หยุดหมุนอัตโนมัติ' : 'หมุนอัตโนมัติ 360°'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetView}
              aria-label="รีเซ็ตมุมมอง 360 องศา"
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-[#0B192C] px-2.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#D6B45A] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">รีเซ็ต</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
              aria-label="ซูมออก"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#0B192C] text-[#CBD5E1] transition-colors hover:border-[#00E5FF] hover:text-white"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono-num min-w-[3rem] text-center text-[11px] font-bold text-[#D6B45A]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
              aria-label="ซูมเข้า"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#0B192C] text-[#CBD5E1] transition-colors hover:border-[#00E5FF] hover:text-white"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Continuous 0°-360° Slider */}
        <div className="mt-3 flex items-center gap-3">
          <span className="font-mono-num text-[11px] text-[#94A3B8]">0°</span>
          <input
            type="range"
            min={0}
            max={onComplete360 ? 360 : 359}
            value={displayAngle}
            onChange={(e) => handleJumpAngle(Number(e.target.value))}
            aria-label="ปรับองศาการหมุนสินค้า 0 ถึง 360 องศา"
            style={{
              background: `linear-gradient(to right, #00E5FF 0%, #00E5FF ${
                (displayAngle / (onComplete360 ? 360 : 359)) * 100
              }%, #152A42 ${(displayAngle / (onComplete360 ? 360 : 359)) * 100}%, #152A42 100%)`,
            }}
            className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-[#152A42] accent-[#00E5FF]"
          />
          <span className="font-mono-num text-[11px] text-[#94A3B8]">360°</span>
        </div>

        {/* Quick Angle Presets */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {ANGLE_PRESETS.map((preset) => {
            const isClose =
              Math.abs(displayAngle - preset.angle) < 12 ||
              (preset.angle === 0 && displayAngle > 348);
            return (
              <button
                key={preset.angle}
                type="button"
                onClick={() => handleJumpAngle(preset.angle)}
                className={`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                  isClose
                    ? 'border-[#00E5FF] bg-[#152A42] text-[#00E5FF]'
                    : 'border-white/10 bg-[#0B192C] text-[#CBD5E1] hover:border-[#D6B45A] hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
