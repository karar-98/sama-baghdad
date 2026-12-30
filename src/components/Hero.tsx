import React from 'react';
import { ArrowDownLeft, Clock, Leaf, ShieldCheck, Sparkles, Star, Wind } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { TrustIconName } from '../types/siteContent';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Hero: React.FC = () => {
  const {
    content: { brand, hero },
  } = useSiteContent();

  const whatsappUrl = buildWhatsAppUrl(
    buildGeneralWhatsAppMessage(brand.name),
    brand.whatsappNumber
  );

  const renderTrustIcon = (icon: TrustIconName) => {
    switch (icon) {
      case 'steam':
        return <Wind className="h-4 w-4 text-sky-500" />;
      case 'leaf':
        return <Leaf className="h-4 w-4 text-emerald-600" />;
      case 'clock':
        return <Clock className="h-4 w-4 text-sky-500" />;
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16"
    >
      {/* Subtle Clean Background Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(14,165,233,0.09),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(16,185,129,0.05),_transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-10 h-72 w-72 rounded-full bg-sky-100/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Right Column: Copy & CTAs (RTL First) */}
          <div className="lg:col-span-6">
            {/* Location & Availability Pill */}
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-2xl border border-sky-200/80 bg-sky-50/90 px-3.5 py-1.5 text-[11px] font-bold leading-snug text-sky-700 shadow-xs sm:mb-6 sm:gap-2.5 sm:rounded-full sm:px-4 sm:text-sm">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-500" />
              </span>
              <span className="min-w-0">{hero.locationBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[1.75rem] font-black leading-[1.32] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] xl:text-5xl">
              {hero.headlinePrefix}{' '}
              <span className="relative inline-block text-[#0EA5E9]">
                {hero.headlineHighlight}
                <svg
                  className="absolute -bottom-1.5 right-0 h-2.5 w-full text-sky-300/70"
                  viewBox="0 0 220 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C58 2.5 162 2.5 217 8.5"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              {hero.headlineSuffix}
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#059669] px-7 py-4 text-base font-extrabold text-white shadow-lg shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] hover:shadow-xl hover:shadow-emerald-600/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{hero.primaryCtaText}</span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-sky-200 bg-white px-7 py-3.5 text-base font-bold text-sky-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                <span>{hero.secondaryCtaText}</span>
                <ArrowDownLeft className="h-4 w-4" />
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {hero.trustBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/95 px-3.5 py-2 text-xs font-bold text-slate-700 shadow-xs sm:text-sm"
                >
                  {renderTrustIcon(badge.icon)}
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Left Column: High-Impact Clean Photography Card */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-sky-200/50 via-sky-50 to-emerald-100/50 blur-xl"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-sky-100 bg-white p-2.5 shadow-2xl shadow-sky-900/10">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.5rem] bg-sky-50">
                  <img
                    src={hero.heroImage}
                    alt={hero.heroImageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent"
                  />

                  <div className="absolute bottom-2.5 right-2.5 left-2.5 flex flex-wrap items-center justify-between gap-1.5 sm:bottom-4 sm:right-4 sm:left-4 sm:gap-2">
                    <div className="inline-flex max-w-full items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-800 shadow-md backdrop-blur-md sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-500 sm:h-4 sm:w-4" />
                      <span className="truncate">{hero.imageCaption}</span>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-slate-900/80 px-2.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-md sm:px-3 sm:py-2 sm:text-xs">
                      <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400 sm:h-3.5 sm:w-3.5" />
                      <span>{hero.ratingBadge}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="animate-float-slow absolute -top-4 right-4 hidden rounded-2xl border border-sky-100 bg-white/95 px-4 py-3 shadow-lg shadow-sky-900/10 backdrop-blur-md sm:flex sm:items-center sm:gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">{hero.floatingTitle}</p>
                  <p className="text-[11px] font-medium text-slate-500">{hero.floatingSubtitle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
