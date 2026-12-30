import React from 'react';
import { Phone } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingActions: React.FC = () => {
  const {
    content: { brand },
  } = useSiteContent();

  const whatsappUrl = buildWhatsAppUrl(
    buildGeneralWhatsAppMessage(brand.name),
    brand.whatsappNumber
  );

  return (
    <div
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-50 flex flex-col items-start gap-2.5 sm:bottom-5 sm:left-5 sm:gap-3"
      aria-label="أزرار التواصل السريع"
    >
      {/* Direct Phone Call Button */}
      <a
        href={`tel:${brand.phoneHref}`}
        className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-sky-200 bg-white text-[#0EA5E9] shadow-lg shadow-sky-900/15 transition-all duration-200 hover:scale-110 hover:bg-[#0EA5E9] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:h-13 sm:w-13"
        aria-label={`اتصال هاتفي مباشر على الرقم ${brand.phoneDisplay}`}
        title="اتصال هاتفي مباشر"
      >
        <Phone className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
        <span className="pointer-events-none absolute left-14 hidden whitespace-nowrap rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:block">
          اتصال مباشر
        </span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-[#059669] text-white shadow-xl shadow-emerald-700/35 transition-all duration-200 hover:scale-110 hover:bg-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:h-15 sm:w-15"
        aria-label="تواصل مباشر عبر واتساب"
        title="تواصل عبر واتساب"
      >
        <span
          aria-hidden="true"
          className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-emerald-500"
        />
        <WhatsAppIcon className="relative z-10 h-6 w-6 sm:h-7 sm:w-7" />
        <span className="pointer-events-none absolute left-16 hidden whitespace-nowrap rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:block">
          احجز عبر واتساب
        </span>
      </a>
    </div>
  );
};
