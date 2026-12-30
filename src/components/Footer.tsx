import React from 'react';
import { Clock, MapPin, Phone, Settings2 } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { AppRoute, NavLinkItem } from '../types/siteContent';
import { resolvePageFromHref } from '../utils/navigation';
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onOpenAdmin: () => void;
  onNavigateHomeSection?: (sectionId: string) => void;
  onNavigatePage?: (page: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAdmin,
  onNavigateHomeSection,
  onNavigatePage,
}) => {
  const {
    content: { brand, navLinks, servicesSection, footer },
  } = useSiteContent();

  const handleLinkClick = (e: React.MouseEvent, link: NavLinkItem) => {
    if (!onNavigatePage || !onNavigateHomeSection) return;
    e.preventDefault();
    const targetPage = resolvePageFromHref(link.href);
    if (targetPage) {
      onNavigatePage(targetPage);
      return;
    }
    const sectionId = link.href.replace(/^#/, '') || link.id;
    onNavigateHomeSection(sectionId);
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="dark" />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-extrabold tracking-wide text-white">
              روابط سريعة
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    className="text-sm font-medium text-slate-400 transition-colors hover:text-sky-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-sky-400 transition-colors hover:text-sky-300"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  <span>صفحة الأدمن</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div>
            <h3 className="text-sm font-extrabold tracking-wide text-white">
              خدماتنا
            </h3>
            <ul className="mt-4 space-y-2.5">
              {servicesSection.items.map((service) => (
                <li key={service.id}>
                  <a
                    href={buildWhatsAppUrl(
                      buildServiceWhatsAppMessage(service.title, brand.name),
                      brand.whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {service.shortTitle || service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div>
            <h3 className="text-sm font-extrabold tracking-wide text-white">
              تواصل معنا
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5 text-slate-300">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                <a
                  href={`tel:${brand.phoneHref}`}
                  dir="ltr"
                  className="font-bold hover:text-sky-400"
                >
                  {brand.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{brand.workingHours}</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <div className="space-y-1">
                  <div>{brand.address}</div>
                  {brand.secondaryAddress && <div>{brand.secondaryAddress}</div>}
                </div>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl(
                `السلام عليكم شركة ${brand.name}، أود الاستفسار عن حجز موعد.`,
                brand.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#059669] px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#047857]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{footer.whatsappButtonText}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pb-28 pt-6 text-center text-xs text-slate-500 sm:mt-12 sm:flex-row sm:pb-6 sm:pl-24">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p>
              © {new Date().getFullYear()} {footer.copyrightText}
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-300 transition-colors hover:border-sky-500/50 hover:text-sky-400"
            >
              <Settings2 className="h-3.5 w-3.5" />
              <span>صفحة الأدمن</span>
            </button>
          </div>
          <p>{footer.locationNote}</p>
        </div>
      </div>
    </footer>
  );
};
