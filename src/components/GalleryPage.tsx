import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Sparkles,
  X,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { AppRoute, GalleryCategory, GalleryPhotoItem } from '../types/siteContent';
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { Footer } from './Footer';
import { FloatingActions } from './FloatingActions';
import { Navbar } from './Navbar';
import { WhatsAppIcon } from './WhatsAppIcon';

interface GalleryPageProps {
  onNavigateHomeSection: (sectionId: string) => void;
  onNavigatePage: (page: AppRoute) => void;
}

const CATEGORY_LABELS: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'جميع الأعمال' },
  { id: 'carpets', label: 'الزوالي والسجاد' },
  { id: 'sofas', label: 'الكنبات والمجالس' },
  { id: 'villas', label: 'البيوت والفلل والدرج' },
  { id: 'facades', label: 'الواجهات الزجاجية والمباني' },
  { id: 'before-after', label: 'قبل وبعد حقيقية' },
  { id: 'fleet', label: 'الأسطول والكادر' },
];

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onNavigateHomeSection,
  onNavigatePage,
}) => {
  const {
    content: { brand, gallerySection },
  } = useSiteContent();

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return gallerySection.items;
    return gallerySection.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, gallerySection.items]);

  const activePhoto: GalleryPhotoItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [filteredItems.length, lightboxIndex]);

  const getCategoryLabel = (cat: Exclude<GalleryCategory, 'all'>) =>
    CATEGORY_LABELS.find((c) => c.id === cat)?.label ?? '';

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        activePage="gallery"
        onBookNowClick={() => onNavigateHomeSection('contact')}
        onNavigateHomeSection={onNavigateHomeSection}
        onNavigatePage={onNavigatePage}
      />

      {/* Page Banner */}
      <section className="relative overflow-hidden border-b border-sky-100 bg-gradient-to-b from-sky-50/80 to-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigatePage('home')}
            className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 py-2 text-xs font-extrabold text-sky-700 shadow-xs transition-colors hover:bg-sky-50"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للصفحة الرئيسية</span>
          </button>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-extrabold text-sky-600 shadow-xs sm:text-sm">
              <Camera className="h-4 w-4" />
              <span>{gallerySection.badge}</span>
            </span>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {gallerySection.headingPrefix}{' '}
              <span className="text-[#0EA5E9]">{gallerySection.headingHighlight}</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {gallerySection.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 flex flex-wrap gap-1.5 sm:mt-8 sm:gap-2">
            {CATEGORY_LABELS.map((cat) => {
              const active = activeCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? gallerySection.items.length
                  : gallerySection.items.filter((i) => i.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition-all sm:gap-2 sm:rounded-2xl sm:px-4 sm:py-2.5 sm:text-sm ${
                    active
                      ? 'bg-[#0EA5E9] text-white shadow-md shadow-sky-500/25'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/10"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-slate-100 text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                  />

                  <span className="absolute right-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-sky-700 shadow-xs backdrop-blur-md">
                    {getCategoryLabel(item.category)}
                  </span>

                  <span className="absolute bottom-3.5 left-3.5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/75 text-white opacity-90 backdrop-blur-md transition-transform group-hover:scale-110">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="cursor-pointer text-xs font-extrabold text-sky-600 hover:text-sky-700"
                    >
                      عرض بالحجم الكامل
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        buildServiceWhatsAppMessage(
                          item.serviceRef || item.title,
                          brand.name
                        ),
                        brand.whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-700 transition-colors hover:bg-emerald-100"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>اطلب خدمة مشابهة</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Real Side-by-Side Before & After Project Pairs */}
      {gallerySection.realComparisons.length > 0 && (
        <section className="border-t border-slate-100 bg-slate-50/75 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-extrabold text-emerald-700">
                <Sparkles className="h-4 w-4" />
                <span>توثيق حقيقي من مواقع العمل</span>
              </span>
              <h2 className="mt-4 text-2xl font-black text-slate-900 sm:text-3xl">
                مشاريع حقيقية <span className="text-[#0EA5E9]">قبل وبعد</span> التنفيذ
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                صور حقيقية توضح حالة الموقع قبل استلامه من كوادرنا والنتيجة النهائية بعد
                التنظيف الشامل والجلي.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {gallerySection.realComparisons.map((comp) => (
                <div
                  key={comp.id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-xs"
                >
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
                      <img
                        src={comp.beforeImage}
                        alt={`${comp.title} - قبل التنظيف`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-extrabold text-white">
                        قبل التنظيف
                      </span>
                    </div>

                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
                      <img
                        src={comp.afterImage}
                        alt={`${comp.title} - بعد سما بغداد`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-[#059669]/90 px-2.5 py-1 text-[11px] font-extrabold text-white">
                        بعد سما بغداد
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 px-1">
                    <span className="text-[11px] font-bold text-sky-600">{comp.area}</span>
                    <h3 className="mt-0.5 text-base font-extrabold text-slate-900">
                      {comp.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {comp.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900 text-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-3 sm:px-5 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="truncate rounded-full bg-sky-500/20 px-3 py-1 text-xs font-extrabold text-sky-300">
                  {getCategoryLabel(activePhoto.category)}
                </span>
                <span className="shrink-0 text-xs font-bold text-slate-400">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="إغلاق المعاينة"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-slate-950 p-2 sm:p-4">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[55dvh] w-auto max-w-full rounded-xl object-contain sm:max-h-[65dvh] sm:rounded-2xl"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="الصورة السابقة"
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-900/80 text-white ring-1 ring-white/20 hover:bg-sky-600 sm:right-3 sm:h-11 sm:w-11"
                  >
                    <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="الصورة التالية"
                    className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-900/80 text-white ring-1 ring-white/20 hover:bg-sky-600 sm:left-3 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Caption + CTA */}
            <div className="flex flex-col justify-between gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-extrabold text-white sm:text-lg">
                  {activePhoto.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-300 sm:text-sm">
                  {activePhoto.description}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  buildServiceWhatsAppMessage(
                    activePhoto.serviceRef || activePhoto.title,
                    brand.name
                  ),
                  brand.whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#047857] sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>اطلب نفس الخدمة عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer
        onOpenAdmin={() => onNavigatePage('admin')}
        onNavigateHomeSection={onNavigateHomeSection}
        onNavigatePage={onNavigatePage}
      />
      <FloatingActions />
    </div>
  );
};
