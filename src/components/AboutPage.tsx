import React from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { AppRoute } from '../types/siteContent';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { FloatingActions } from './FloatingActions';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AboutPageProps {
  onNavigateHomeSection: (sectionId: string) => void;
  onNavigatePage: (page: AppRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateHomeSection,
  onNavigatePage,
}) => {
  const {
    content: { brand, aboutSection },
  } = useSiteContent();

  const whatsappUrl = buildWhatsAppUrl(
    buildGeneralWhatsAppMessage(brand.name),
    brand.whatsappNumber
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        activePage="about"
        onBookNowClick={() => onNavigateHomeSection('contact')}
        onNavigateHomeSection={onNavigateHomeSection}
        onNavigatePage={onNavigatePage}
      />

      {/* Hero / Intro */}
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
              <Building2 className="h-4 w-4" />
              <span>{aboutSection.badge}</span>
            </span>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {aboutSection.headingPrefix}{' '}
              <span className="text-[#0EA5E9]">{aboutSection.headingHighlight}</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {aboutSection.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Management / Director Message */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-[1.75rem] border border-sky-100 bg-slate-50/60 p-5 shadow-sm sm:gap-10 sm:rounded-[2rem] sm:p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-sky-100 bg-white p-2 shadow-xl shadow-sky-900/10">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src={aboutSection.directorImage}
                    alt={aboutSection.directorName}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3.5 py-1 text-xs font-extrabold text-sky-700">
                <ShieldCheck className="h-4 w-4" />
                <span>{aboutSection.directorTitle}</span>
              </span>

              <h2 className="mt-4 text-2xl font-black text-slate-900 sm:text-3xl">
                {aboutSection.directorName}
              </h2>

              <p className="mt-4 text-base leading-loose text-slate-700 sm:text-lg">
                "{aboutSection.directorMessage}"
              </p>

              {/* Address & Quick Contact Strip */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0EA5E9]" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500">فروع الشركة</p>
                    <p className="text-sm font-extrabold text-slate-900">
                      • {brand.address}
                    </p>
                    {brand.secondaryAddress && (
                      <p className="text-sm font-extrabold text-slate-900">
                        • {brand.secondaryAddress}
                      </p>
                    )}
                  </div>
                </div>

                <a
                  href={`tel:${brand.phoneHref}`}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-sky-300"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <div>
                    <p className="text-xs font-bold text-slate-500">الهاتف المباشر</p>
                    <p dir="ltr" className="mt-0.5 text-sm font-black text-slate-900">
                      {brand.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#059669] px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-emerald-600/20 transition-all hover:bg-[#047857]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>تواصل مع الإدارة والحجز عبر واتساب</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigatePage('gallery')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-sky-200 bg-white px-5 py-3.5 text-sm font-extrabold text-sky-700 transition-colors hover:bg-sky-50"
                >
                  <span>مشاهدة معرض الأعمال</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet & Equipment Grid */}
      <section className="bg-slate-50/75 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-extrabold text-sky-600">
              <Truck className="h-4 w-4" />
              <span>جاهزية ميدانية متكاملة</span>
            </span>
            <h2 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
              {aboutSection.fleetTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600">{aboutSection.fleetSubtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aboutSection.fleetPhotos.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/10"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors & Official Company Banner */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
                القطاعات التي تخدمها <span className="text-[#0EA5E9]">{brand.name}</span>
              </h2>
              <p className="mt-3 text-base text-slate-600">
                نغطي جميع الاحتياجات السكنية والتجارية والمؤسسية بكفاءة عالية والتزام
                كامل بالمواعيد:
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {aboutSection.sectors.map((sector) => (
                  <li
                    key={sector}
                    className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-sm font-bold text-slate-800"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#059669]" />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-sky-100 bg-white p-2 shadow-xl shadow-sky-900/10">
                <img
                  src={aboutSection.bannerImage}
                  alt="لوحة خدمات شركة سما بغداد"
                  className="w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer
        onOpenAdmin={() => onNavigatePage('admin')}
        onNavigateHomeSection={onNavigateHomeSection}
        onNavigatePage={onNavigatePage}
      />
      <FloatingActions />
    </div>
  );
};
