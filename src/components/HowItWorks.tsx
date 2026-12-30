import React from 'react';
import { CheckCircle2, MessageSquareText, Truck } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { StepIconName } from '../types/siteContent';
import { RevealOnScroll } from './RevealOnScroll';

export const HowItWorks: React.FC = () => {
  const {
    content: { howItWorksSection },
  } = useSiteContent();

  const renderIcon = (name: StepIconName) => {
    switch (name) {
      case 'message':
        return <MessageSquareText className="h-7 w-7" />;
      case 'truck':
        return <Truck className="h-7 w-7" />;
      case 'check':
        return <CheckCircle2 className="h-7 w-7" />;
    }
  };

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-gradient-to-b from-sky-50/75 via-sky-50/40 to-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-extrabold text-sky-600 shadow-xs sm:text-sm">
            <span>{howItWorksSection.badge}</span>
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            {howItWorksSection.headingPrefix}{' '}
            <span className="text-[#0EA5E9]">{howItWorksSection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {howItWorksSection.subtitle}
          </p>
        </RevealOnScroll>

        {/* Steps Grid */}
        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-14 hidden border-t-2 border-dashed border-sky-200 md:block"
          />

          {howItWorksSection.items.map((step, index) => (
            <RevealOnScroll key={step.id} delayMs={index * 110}>
              <div className="group relative flex h-full flex-col items-center rounded-3xl border border-sky-100/90 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/10 lg:p-7">
                <span className="mb-3 rounded-full bg-sky-50 px-3 py-1 text-xs font-black tracking-wider text-sky-600 ring-1 ring-sky-100 lg:absolute lg:left-6 lg:top-6 lg:mb-0">
                  خطوة {step.number}
                </span>

                <div className="relative z-10 mt-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] text-white shadow-lg shadow-sky-500/25 transition-transform duration-300 group-hover:scale-105">
                  {renderIcon(step.iconName)}
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {step.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
