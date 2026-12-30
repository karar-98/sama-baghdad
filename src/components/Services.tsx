import React from 'react';
import { Briefcase, Building2, CalendarPlus, Check, Home, Sofa, Sparkles, Wind } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { ServiceIconName } from '../types/siteContent';
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { RevealOnScroll } from './RevealOnScroll';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServicesProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForBooking }) => {
  const {
    content: { brand, servicesSection },
  } = useSiteContent();

  const renderServiceIcon = (iconName: ServiceIconName) => {
    switch (iconName) {
      case 'sparkles':
        return <Sparkles className="h-5 w-5" />;
      case 'sofa':
        return <Sofa className="h-5 w-5" />;
      case 'home':
        return <Home className="h-5 w-5" />;
      case 'wind':
        return <Wind className="h-5 w-5" />;
      case 'building':
        return <Building2 className="h-5 w-5" />;
      case 'briefcase':
        return <Briefcase className="h-5 w-5" />;
    }
  };

  return (
    <section id="services" className="bg-slate-50/75 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-extrabold text-sky-600 shadow-xs sm:text-sm">
            <Sparkles className="h-4 w-4" />
            <span>{servicesSection.badge}</span>
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            {servicesSection.headingPrefix}{' '}
            <span className="text-[#0EA5E9]">{servicesSection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {servicesSection.subtitle}
          </p>
        </RevealOnScroll>

        {/* Interactive Services Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {servicesSection.items.map((service, index) => {
            const whatsappHref = buildWhatsAppUrl(
              buildServiceWhatsAppMessage(service.title, brand.name),
              brand.whatsappNumber
            );

            return (
              <RevealOnScroll key={service.id} delayMs={index * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/10">
                  {/* Card Photo Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-50">
                    <img
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-slate-900/5 to-transparent"
                    />

                    {/* Top Floating Badge */}
                    {service.badge && (
                      <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-sky-700 shadow-sm backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span>{service.badge}</span>
                      </div>
                    )}

                    {/* Icon Badge anchored at bottom-right */}
                    <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0EA5E9] text-white shadow-lg shadow-sky-500/30 transition-transform duration-300 group-hover:scale-110">
                      {renderServiceIcon(service.iconName)}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-xl font-extrabold text-slate-900 transition-colors group-hover:text-sky-600 sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>

                    {/* Key Highlights */}
                    {service.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                        {service.highlights.map((item, hIdx) => (
                          <li
                            key={`${service.id}-h-${hIdx}`}
                            className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Card CTA Footer */}
                    <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:mt-7 xl:flex-row">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#059669] px-4 py-3 text-sm font-extrabold text-white shadow-md shadow-emerald-600/15 transition-all duration-200 hover:bg-[#047857] hover:shadow-lg hover:shadow-emerald-600/20 sm:px-5 sm:py-3.5"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{servicesSection.whatsappBtnText}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          onSelectServiceForBooking(service.shortTitle || service.title)
                        }
                        className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-sm font-bold text-sky-700 transition-colors hover:border-sky-300 hover:bg-sky-100 sm:py-3.5"
                        title="اختيار الخدمة في نموذج الحجز السريع"
                      >
                        <CalendarPlus className="h-4 w-4 shrink-0" />
                        <span>{servicesSection.quickBookBtnText}</span>
                      </button>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};
