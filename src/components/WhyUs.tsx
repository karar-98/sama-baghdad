import React from 'react';
import { Award, Cpu, Leaf, ShieldCheck, Zap } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { WhyUsIconName } from '../types/siteContent';
import { RevealOnScroll } from './RevealOnScroll';

export const WhyUs: React.FC = () => {
  const {
    content: { whyUsSection },
  } = useSiteContent();

  const renderIcon = (name: WhyUsIconName) => {
    switch (name) {
      case 'cpu':
        return <Cpu className="h-6 w-6" />;
      case 'shield':
        return <ShieldCheck className="h-6 w-6" />;
      case 'zap':
        return <Zap className="h-6 w-6" />;
      case 'award':
        return <Award className="h-6 w-6" />;
    }
  };

  return (
    <section id="why-us" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs font-extrabold text-sky-600 sm:text-sm">
            <ShieldCheck className="h-4 w-4" />
            <span>{whyUsSection.badge}</span>
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            {whyUsSection.headingPrefix}{' '}
            <span className="text-[#0EA5E9]">{whyUsSection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {whyUsSection.subtitle}
          </p>
        </RevealOnScroll>

        {/* Features Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUsSection.items.map((feature, index) => (
            <RevealOnScroll key={feature.id} delayMs={index * 90}>
              <div className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-200 hover:bg-sky-50/25 hover:shadow-xl hover:shadow-sky-900/10">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[#0EA5E9] ring-1 ring-sky-100 transition-colors duration-300 group-hover:bg-[#0EA5E9] group-hover:text-white">
                    {renderIcon(feature.iconName)}
                  </div>
                  {feature.metric && (
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-emerald-700 ring-1 ring-emerald-200/70">
                      {feature.metric}
                    </span>
                  )}
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-slate-900 sm:text-xl">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Eco & Child-Safe Reassurance Strip */}
        <RevealOnScroll delayMs={180} className="mt-10">
          <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-emerald-200/70 bg-gradient-to-l from-emerald-50/80 via-white to-sky-50/80 p-6 sm:flex-row sm:px-8">
            <div className="flex items-center gap-4 text-center sm:text-right">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 sm:flex">
                <Leaf className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                  {whyUsSection.ecoTitle}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {whyUsSection.ecoDescription}
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="shrink-0 rounded-2xl bg-[#0EA5E9] px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-sky-500/20 transition-all hover:bg-[#0284C7]"
            >
              {whyUsSection.ecoButtonText}
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
