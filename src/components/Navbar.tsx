import React, { useEffect, useState } from 'react';
import { CalendarCheck2, Menu, Phone, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import type { ActivePage, AppRoute, NavLinkItem } from '../types/siteContent';
import { resolvePageFromHref } from '../utils/navigation';
import { Logo } from './Logo';

export type { ActivePage };

interface NavbarProps {
  activePage?: ActivePage;
  onBookNowClick: () => void;
  onNavigateHomeSection: (sectionId: string) => void;
  onNavigatePage: (page: AppRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage = 'home',
  onBookNowClick,
  onNavigateHomeSection,
  onNavigatePage,
}) => {
  const {
    content: { brand, navLinks },
  } = useSiteContent();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
      if (activePage !== 'home') return;

      const scrollPos = window.scrollY + 140;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        if (navLinks[i].href.startsWith('#/')) continue;
        const section = document.getElementById(navLinks[i].id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage, navLinks]);

  const isLinkActive = (link: NavLinkItem) => {
    const targetPage = resolvePageFromHref(link.href);
    if (targetPage) return activePage === targetPage;
    if (activePage !== 'home') return false;
    return activeSection === link.id;
  };

  const handleNavClick = (e: React.MouseEvent, link: NavLinkItem) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetPage = resolvePageFromHref(link.href);
    if (targetPage) {
      onNavigatePage(targetPage);
      return;
    }

    const sectionId = link.href.replace(/^#/, '') || link.id;
    if (activePage === 'home') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      onNavigateHomeSection(sectionId);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-sky-100/90 bg-white/95 shadow-sm shadow-sky-950/5 backdrop-blur-md'
          : 'border-b border-slate-100 bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePage('home');
          }}
          className="group min-w-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 xl:shrink-0"
          aria-label={`الانتقال إلى الصفحة الرئيسية لشركة ${brand.name}`}
        >
          <Logo variant="light" />
        </a>

        {/* Desktop Nav Links (shown from xl to prevent crowding on tablets) */}
        <nav className="hidden items-center gap-0.5 xl:flex xl:gap-1" aria-label="التنقل الرئيسي">
          {navLinks.map((link) => {
            const isActive = isLinkActive(link);
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`relative whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-bold transition-colors duration-200 xl:px-3 xl:text-[13px] 2xl:text-sm ${
                  isActive
                    ? 'bg-sky-50 text-sky-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-sky-600'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-sky-500 xl:inset-x-3" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <a
            href={`tel:${brand.phoneHref}`}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-bold text-slate-700 transition-all hover:border-sky-200 hover:bg-sky-50/70 hover:text-sky-700"
          >
            <Phone className="h-4 w-4 shrink-0 text-sky-500" />
            <span dir="ltr">{brand.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onBookNowClick}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-[#059669] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] hover:shadow-lg hover:shadow-emerald-600/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 xl:px-5"
          >
            <CalendarCheck2 className="h-4 w-4 shrink-0" />
            <span>{brand.navCtaText}</span>
          </button>
        </div>

        {/* Mobile & Tablet Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:hidden">
          <a
            href={`tel:${brand.phoneHref}`}
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 sm:inline-flex md:text-sm"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-sky-500 md:h-4 md:w-4" />
            <span dir="ltr">{brand.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onBookNowClick}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#059669] px-2.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#047857] sm:px-3.5 sm:text-sm"
          >
            <CalendarCheck2 className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span>{brand.navCtaText}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-600 sm:h-10 sm:w-10"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Drawer */}
      <div
        className={`border-t border-sky-100 bg-white transition-all duration-300 xl:hidden ${
          mobileMenuOpen
            ? 'max-h-[calc(100dvh-4.25rem)] overflow-y-auto opacity-100'
            : 'max-h-0 overflow-hidden border-t-0 opacity-0'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="قائمة الجوال">
          {navLinks.map((link) => {
            const isActive = isLinkActive(link);
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`rounded-xl px-4 py-3 text-base font-bold transition-colors ${
                  isActive
                    ? 'bg-sky-50 text-sky-600'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-sky-600'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-3 sm:grid-cols-2">
            <a
              href={`tel:${brand.phoneHref}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-sm font-bold text-sky-700"
            >
              <Phone className="h-4 w-4" />
              <span dir="ltr">{brand.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookNowClick();
              }}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#059669] px-4 py-3 text-sm font-bold text-white shadow-sm"
            >
              <CalendarCheck2 className="h-4 w-4" />
              <span>{brand.navCtaText}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
