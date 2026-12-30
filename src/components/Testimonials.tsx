import React, { useMemo, useState } from 'react';
import { MapPin, Quote, Star } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { RevealOnScroll } from './RevealOnScroll';

export const Testimonials: React.FC = () => {
  const {
    content: { testimonialsSection, servicesSection },
  } = useSiteContent();

  const [filterService, setFilterService] = useState<string>('الكل');

  const filterOptions = useMemo(() => {
    const fromServices = servicesSection.items.map((s) => s.title);
    const fromReviews = testimonialsSection.items.map((t) => t.service);
    const unique = Array.from(new Set([...fromServices, ...fromReviews])).filter(Boolean);
    return ['الكل', ...unique];
  }, [servicesSection.items, testimonialsSection.items]);

  const visibleReviews =
    filterService === 'الكل'
      ? testimonialsSection.items
      : testimonialsSection.items.filter((item) => item.service === filterService);

  return (
    <section id="testimonials" className="bg-slate-50/80 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50/90 px-4 py-1.5 text-xs font-extrabold text-amber-700 sm:text-sm">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span>{testimonialsSection.badge}</span>
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            {testimonialsSection.headingPrefix}{' '}
            <span className="text-[#0EA5E9]">{testimonialsSection.headingHighlight}</span>{' '}
            {testimonialsSection.headingSuffix}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {testimonialsSection.subtitle}
          </p>
        </RevealOnScroll>

        {/* Interactive Filter Chips */}
        <RevealOnScroll delayMs={90} className="mt-9 flex flex-wrap justify-center gap-2">
          {filterOptions.map((option) => {
            const active = filterService === option;
            const shortLabel =
              option === 'الكل'
                ? 'جميع الآراء'
                : option
                    .replace('غسل وتنظيف ', '')
                    .replace('تنظيف وتعقيم ', '')
                    .replace('تنظيف ', '')
                    .replace(' بالبخار', '');

            return (
              <button
                key={option}
                type="button"
                onClick={() => setFilterService(option)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? 'bg-[#0EA5E9] text-white shadow-sm shadow-sky-500/25'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:text-sky-700'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </RevealOnScroll>

        {/* Reviews Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review, index) => (
            <RevealOnScroll key={review.id} delayMs={index * 70}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg hover:shadow-sky-900/5">
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`تقييم ${review.rating} من 5 نجوم`}
                    >
                      {Array.from({ length: Math.min(5, Math.max(1, review.rating)) }).map(
                        (_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-amber-400 text-amber-400"
                          />
                        )
                      )}
                    </div>
                    <Quote className="h-6 w-6 text-sky-100" aria-hidden="true" />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    "{review.comment}"
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 text-sm font-black text-white shadow-sm">
                      {review.initials || review.name.slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        {review.name}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-sky-500" />
                        <span>{review.area}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
