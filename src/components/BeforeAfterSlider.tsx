import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Sparkles } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { RevealOnScroll } from './RevealOnScroll';

export const BeforeAfterSlider: React.FC = () => {
  const {
    content: { beforeAfterSection },
  } = useSiteContent();

  const items = beforeAfterSection.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeIndex >= items.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, items.length]);

  const activeItem = items[activeIndex] ?? items[0];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;

    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPercent));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(4, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(96, prev + 5));
    }
  };

  const handleSelectTab = (idx: number) => {
    setActiveIndex(idx);
    setSliderPos(50);
  };

  if (!activeItem) return null;

  return (
    <section id="before-after" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs font-extrabold text-sky-600 sm:text-sm">
            <MoveHorizontal className="h-4 w-4" />
            <span>{beforeAfterSection.badge}</span>
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            {beforeAfterSection.headingPrefix}{' '}
            <span className="text-[#0EA5E9]">{beforeAfterSection.headingHighlight}</span>{' '}
            {beforeAfterSection.headingSuffix}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {beforeAfterSection.subtitle}
          </p>
        </RevealOnScroll>

        {/* Category Selector Tabs */}
        <RevealOnScroll delayMs={100} className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-10 sm:gap-2.5">
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(idx)}
                className={`cursor-pointer rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-sm ${
                  isSelected
                    ? 'bg-[#0EA5E9] text-white shadow-md shadow-sky-500/25'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </RevealOnScroll>

        {/* Interactive Comparison Stage */}
        <RevealOnScroll delayMs={150} className="mt-8">
          <div className="overflow-hidden rounded-[2rem] border border-sky-100 bg-slate-50/70 p-3 shadow-xl shadow-sky-950/5 sm:p-5">
            {/* Active Preset Caption */}
            <div className="mb-4 flex flex-col items-start justify-between gap-2 px-1 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                  {activeItem.title}
                </h3>
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  {activeItem.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-sky-700 ring-1 ring-sky-200/80">
                <MoveHorizontal className="h-3.5 w-3.5" />
                <span>{beforeAfterSection.dragHint}</span>
              </span>
            </div>

            <div
              ref={containerRef}
              dir="ltr"
              role="slider"
              tabIndex={0}
              aria-label={`مقارنة قبل وبعد التنظيف: ${activeItem.tabLabel}`}
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(sliderPos)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              className="relative aspect-[4/3] w-full touch-none select-none overflow-hidden rounded-2xl bg-slate-200 shadow-inner focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 sm:aspect-[16/10] lg:aspect-[16/9]"
              style={{ cursor: isDragging ? 'grabbing' : 'ew-resize' }}
            >
              {/* Base Layer: AFTER (Clean) */}
              <img
                src={activeItem.afterImage}
                alt={`${activeItem.title} - ${activeItem.afterLabel}`}
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Clipped Top Layer: BEFORE (Stained/Dusty) */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <img
                  src={activeItem.beforeImage}
                  alt={`${activeItem.title} - ${activeItem.beforeLabel}`}
                  draggable={false}
                  className="pointer-events-none h-full w-full object-cover object-center"
                />
              </div>

              {/* Labels */}
              <div
                dir="rtl"
                className={`pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-md backdrop-blur-md transition-opacity duration-200 sm:left-4 sm:top-4 sm:px-4 sm:py-1.5 sm:text-sm ${
                  sliderPos < 18 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {activeItem.beforeLabel}
              </div>

              <div
                dir="rtl"
                className={`pointer-events-none absolute right-2.5 top-2.5 z-10 inline-flex items-center gap-1 rounded-full bg-[#059669]/90 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-md backdrop-blur-md transition-opacity duration-200 sm:right-4 sm:top-4 sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-sm ${
                  sliderPos > 82 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>{activeItem.afterLabel}</span>
              </div>

              {/* Divider Line & Draggable Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="h-full w-0.5 bg-white shadow-[0_0_12px_rgba(14,165,233,0.9)]" />
                <div
                  className={`absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#0EA5E9] text-white shadow-xl transition-transform duration-150 sm:h-12 sm:w-12 sm:border-4 ${
                    isDragging ? 'scale-110 bg-sky-600' : 'scale-100'
                  }`}
                >
                  <MoveHorizontal className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
              </div>
            </div>

            {/* Quick Preset Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSliderPos(86)}
                  className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700"
                >
                  عرض قبل التنظيف
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPos(50)}
                  className="cursor-pointer rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-bold text-sky-700 transition-colors hover:bg-sky-100"
                >
                  مقارنة المنتصف (50/50)
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPos(14)}
                  className="cursor-pointer rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-100"
                >
                  عرض النتيجة النهائية
                </button>
              </div>

              <p className="text-xs font-medium text-slate-500">
                {beforeAfterSection.helperText}
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
