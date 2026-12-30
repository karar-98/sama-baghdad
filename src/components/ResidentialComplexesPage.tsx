import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Expand,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { AppRoute } from '../types/siteContent';
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { FloatingActions } from './FloatingActions';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ResidentialComplexesPageProps {
  onNavigateHomeSection: (sectionId: string) => void;
  onNavigatePage: (page: AppRoute) => void;
  onBookComplexes: () => void;
}

export const ResidentialComplexesPage: React.FC<ResidentialComplexesPageProps> = ({
  onNavigateHomeSection,
  onNavigatePage,
  onBookComplexes,
}) => {
  const {
    content: { brand, residentialComplexesSection },
  } = useSiteContent();

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const projectPhotos = residentialComplexesSection.projectPhotos ?? [];
  const activePhoto =
    lightboxIndex !== null ? projectPhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null || projectPhotos.length === 0) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + projectPhotos.length) % projectPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % projectPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, projectPhotos.length]);

  const whatsappUrl = buildWhatsAppUrl(
    buildServiceWhatsAppMessage('تنظيف المجمعات السكنية', brand.name),
    brand.whatsappNumber
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        activePage="complexes"
        onBookNowClick={onBookComplexes}
        onNavigateHomeSection={onNavigateHomeSection}
        onNavigatePage={onNavigatePage}
      />

      {/* Hero / Intro */}
      <section className="relative overflow-hidden border-b border-sky-100 bg-gradient-to-b from-sky-50/85 via-white to-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigatePage('home')}
            className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 py-2 text-xs font-extrabold text-sky-700 shadow-xs transition-colors hover:bg-sky-50"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للصفحة الرئيسية</span>
          </button>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-extrabold text-sky-600 shadow-xs sm:text-sm">
                <Building2 className="h-4 w-4" />
                <span>{residentialComplexesSection.badge}</span>
              </span>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                {residentialComplexesSection.headingPrefix}{' '}
                <span className="text-[#0EA5E9]">
                  {residentialComplexesSection.headingHighlight}
                </span>
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {residentialComplexesSection.subtitle}
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#059669] px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{residentialComplexesSection.ctaButtonText}</span>
                </a>

                <button
                  type="button"
                  onClick={onBookComplexes}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-white px-5 py-3.5 text-sm font-extrabold text-sky-700 shadow-xs transition-colors hover:bg-sky-50"
                >
                  <CalendarCheck2 className="h-4 w-4 shrink-0" />
                  <span>حجز معاينة سريعة</span>
                </button>

                <a
                  href={`tel:${brand.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-extrabold text-slate-700 transition-colors hover:border-sky-200 hover:bg-sky-50/70"
                >
                  <Phone className="h-4 w-4 shrink-0 text-sky-500" />
                  <span dir="ltr">{brand.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] border border-sky-100 bg-white p-2.5 shadow-xl shadow-sky-900/10">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl bg-slate-100">
                  <img
                    src={residentialComplexesSection.heroImage}
                    alt={residentialComplexesSection.heroImageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800 sm:text-sm">
                    <Sparkles className="h-4 w-4 text-[#0EA5E9]" />
                    <span>أسطول ومكائن مخصصة للمجمعات</span>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-extrabold text-emerald-700">
                    معاينة مجانية
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Complex Project: Monjez Residential Complex */}
      {projectPhotos.length > 0 && (
        <section
          id="monjez-project"
          className="border-b border-sky-100 bg-slate-50/75 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-extrabold text-emerald-700">
                    <Camera className="h-4 w-4" />
                    <span>{residentialComplexesSection.featuredProjectBadge}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-extrabold text-sky-700">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{residentialComplexesSection.featuredProjectLocation}</span>
                  </span>
                </div>

                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                  {residentialComplexesSection.featuredProjectTitle}
                </h2>

                <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                  {residentialComplexesSection.featuredProjectSummary}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  buildServiceWhatsAppMessage(
                    residentialComplexesSection.featuredProjectTitle,
                    brand.name
                  ),
                  brand.whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#059669] px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#047857]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>اطلب تنظيف منزلك في المجمع</span>
              </a>
            </div>

            {residentialComplexesSection.featuredProjectHighlights.length > 0 && (
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {residentialComplexesSection.featuredProjectHighlights.map((item, idx) => (
                  <div
                    key={`m-hl-${idx}`}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white p-4 text-xs font-bold leading-relaxed text-slate-700 shadow-2xs sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5E9]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            {/* 14-Photo Responsive Grid */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projectPhotos.map((photo, idx) => (
                <article
                  key={photo.id}
                  className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/10"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-slate-100 text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    <img
                      src={photo.image}
                      alt={`${residentialComplexesSection.featuredProjectTitle} - ${photo.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"
                    />
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-sky-700 shadow-xs backdrop-blur-md">
                      صورة {idx + 1} من {projectPhotos.length}
                    </span>
                    <span className="absolute bottom-3.5 left-3.5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/75 text-white backdrop-blur-md transition-transform group-hover:scale-110">
                      <Expand className="h-4 w-4" />
                    </span>
                    <div className="absolute bottom-3.5 right-3.5 left-14 text-right">
                      <p className="line-clamp-2 text-xs font-extrabold text-white sm:text-sm">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Scopes Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50/70 px-4 py-1.5 text-xs font-extrabold text-sky-700">
              <ClipboardCheck className="h-4 w-4" />
              <span>تفاصيل الخدمة الميدانية</span>
            </span>
            <h2 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
              {residentialComplexesSection.scopesTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              {residentialComplexesSection.scopesSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {residentialComplexesSection.scopes.map((scope) => (
              <article
                key={scope.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/10"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={scope.image}
                    alt={scope.imageAlt || scope.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent"
                  />
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-sky-700 shadow-sm backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{scope.badge}</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-extrabold text-slate-900 transition-colors group-hover:text-sky-600">
                    {scope.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {scope.description}
                  </p>

                  {scope.features.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                      {scope.features.map((feat, idx) => (
                        <li
                          key={`${scope.id}-f-${idx}`}
                          className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 pt-2">
                    <a
                      href={buildWhatsAppUrl(
                        buildServiceWhatsAppMessage(
                          `تنظيف المجمعات السكنية — ${scope.title}`,
                          brand.name
                        ),
                        brand.whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-50 px-5 py-3 text-sm font-extrabold text-emerald-700 transition-colors hover:bg-emerald-100"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>استفسر عن هذه الخدمة عبر واتساب</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contract Plans */}
      <section className="border-y border-slate-100 bg-slate-50/75 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-extrabold text-sky-600">
              <ShieldCheck className="h-4 w-4" />
              <span>مرونة التعاقد والإنجاز</span>
            </span>
            <h2 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
              {residentialComplexesSection.plansTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              {residentialComplexesSection.plansSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {residentialComplexesSection.plans.map((plan) => (
              <article
                key={plan.id}
                className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/10 sm:p-7"
              >
                <span className="inline-flex w-fit items-center rounded-full bg-sky-50 px-3.5 py-1 text-xs font-extrabold text-sky-700">
                  {plan.tag}
                </span>
                <h3 className="mt-4 text-xl font-black text-slate-900">{plan.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {plan.description}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
                  {plan.highlights.map((item, idx) => (
                    <li
                      key={`${plan.id}-h-${idx}`}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={onBookComplexes}
                  className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-sm font-extrabold text-sky-700 transition-colors hover:bg-sky-100"
                >
                  <CalendarCheck2 className="h-4 w-4" />
                  <span>اطلب هذا النظام لمجمعك</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Standards & Final CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-50/70 via-white to-emerald-50/40 p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
                {residentialComplexesSection.standardsTitle}
              </h2>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {residentialComplexesSection.standards.map((item, idx) => (
                  <li
                    key={`std-${idx}`}
                    className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white p-3.5 text-sm font-bold text-slate-800 shadow-2xs"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-sky-200/80 bg-white p-6 shadow-lg shadow-sky-900/5 sm:p-8 lg:col-span-5">
              <h3 className="text-xl font-black text-slate-900 sm:text-2xl">
                {residentialComplexesSection.ctaTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {residentialComplexesSection.ctaSubtitle}
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#059669] px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-emerald-600/20 transition-all hover:bg-[#047857]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{residentialComplexesSection.ctaButtonText}</span>
                </a>

                <button
                  type="button"
                  onClick={onBookComplexes}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-sky-50/70 px-6 py-3.5 text-sm font-extrabold text-sky-700 transition-colors hover:bg-sky-100"
                >
                  <CalendarCheck2 className="h-4 w-4" />
                  <span>تعبئة نموذج الحجز السريع</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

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
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-3 sm:px-5 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="truncate rounded-full bg-sky-500/20 px-3 py-1 text-xs font-extrabold text-sky-300">
                  {residentialComplexesSection.featuredProjectTitle}
                </span>
                <span className="shrink-0 text-xs font-bold text-slate-400">
                  {lightboxIndex + 1} / {projectPhotos.length}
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

            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-slate-950 p-2 sm:p-4">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[55dvh] w-auto max-w-full rounded-xl object-contain sm:max-h-[65dvh] sm:rounded-2xl"
              />

              {projectPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + projectPhotos.length) % projectPhotos.length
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
                      setLightboxIndex((lightboxIndex + 1) % projectPhotos.length)
                    }
                    aria-label="الصورة التالية"
                    className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-900/80 text-white ring-1 ring-white/20 hover:bg-sky-600 sm:left-3 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-extrabold text-white sm:text-lg">
                  {activePhoto.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-300">
                  {residentialComplexesSection.featuredProjectLocation}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  buildServiceWhatsAppMessage(
                    residentialComplexesSection.featuredProjectTitle,
                    brand.name
                  ),
                  brand.whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#047857] sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>احجز تنظيف لبيتك في المجمع</span>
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
