import { useEffect, useState } from 'react';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';
import { AboutPage } from './components/AboutPage';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { BookingSection } from './components/BookingSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { GalleryPreview } from './components/GalleryPreview';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Navbar } from './components/Navbar';
import { ResidentialComplexesPage } from './components/ResidentialComplexesPage';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { WhyUs } from './components/WhyUs';
import { AdminPage } from './components/admin/AdminPage';
import type { AppRoute } from './types/siteContent';

const PAGE_ROUTES: ReadonlyArray<Exclude<AppRoute, 'home'>> = [
  'admin',
  'gallery',
  'about',
  'complexes',
];

function detectRoute(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash;
  const search = new URLSearchParams(window.location.search);

  if (search.has('admin')) {
    return 'admin';
  }
  for (const r of PAGE_ROUTES) {
    if (path.endsWith(`/${r}`) || hash.startsWith(`#/${r}`)) {
      return r;
    }
  }
  return 'home';
}

function AppShell() {
  const {
    content: { brand, servicesSection },
  } = useSiteContent();

  const [route, setRoute] = useState<AppRoute>(() => detectRoute());
  const [selectedService, setSelectedService] = useState<string>(
    servicesSection.items[0]?.shortTitle ?? servicesSection.items[0]?.title ?? ''
  );
  const [focusTrigger, setFocusTrigger] = useState(0);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(detectRoute());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (route === 'admin') {
      document.title = `صفحة الأدمن | ${brand.name}`;
    } else if (route === 'gallery') {
      document.title = `معرض الأعمال | ${brand.name}`;
    } else if (route === 'about') {
      document.title = `من نحن وأسطولنا | ${brand.name}`;
    } else if (route === 'complexes') {
      document.title = `تنظيف المجمعات السكنية | ${brand.name}`;
    } else {
      document.title = `${brand.name} | خدمات تنظيف الزوالي والكنبات والبيوت — كربلاء المقدسة`;
    }
  }, [route, brand.name]);

  useEffect(() => {
    const options = [
      ...servicesSection.items.map((s) => s.shortTitle || s.title),
      'تنظيف المجمعات السكنية',
      'باقة تنظيف شاملة للمنزل والزوالي والكنبات',
    ];
    if (!options.includes(selectedService) && options.length > 0) {
      setSelectedService(options[0]);
    }
  }, [selectedService, servicesSection.items]);

  const navigateToPage = (targetPage: AppRoute) => {
    if (targetPage === 'home') {
      const currentPath = window.location.pathname.replace(/\/+$/, '');
      if (PAGE_ROUTES.some((r) => currentPath.endsWith(`/${r}`))) {
        window.history.pushState({}, '', '/');
      } else {
        window.location.hash = '';
      }
    } else {
      window.location.hash = `#/${targetPage}`;
    }
    setRoute(targetPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeSection = (sectionId: string) => {
    if (route !== 'home') {
      if (window.location.hash.startsWith('#/')) {
        window.location.hash = '';
      }
      setRoute('home');
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (sectionId === 'contact') {
          setFocusTrigger((prev) => prev + 1);
        }
      }, 90);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (sectionId === 'contact') {
      setFocusTrigger((prev) => prev + 1);
    }
  };

  const scrollToBooking = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    navigateHomeSection('contact');
  };

  if (route === 'admin') {
    return <AdminPage onBackToSite={() => navigateToPage('home')} />;
  }

  if (route === 'gallery') {
    return (
      <GalleryPage
        onNavigateHomeSection={navigateHomeSection}
        onNavigatePage={navigateToPage}
      />
    );
  }

  if (route === 'about') {
    return (
      <AboutPage
        onNavigateHomeSection={navigateHomeSection}
        onNavigatePage={navigateToPage}
      />
    );
  }

  if (route === 'complexes') {
    return (
      <ResidentialComplexesPage
        onNavigateHomeSection={navigateHomeSection}
        onNavigatePage={navigateToPage}
        onBookComplexes={() => scrollToBooking('تنظيف المجمعات السكنية')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        activePage="home"
        onBookNowClick={() => scrollToBooking()}
        onNavigateHomeSection={navigateHomeSection}
        onNavigatePage={navigateToPage}
      />

      <main>
        <Hero />
        <Services onSelectServiceForBooking={(title) => scrollToBooking(title)} />
        <BeforeAfterSlider />
        <GalleryPreview
          onOpenGallery={() => navigateToPage('gallery')}
          onOpenAbout={() => navigateToPage('about')}
        />
        <HowItWorks />
        <WhyUs />
        <Testimonials />
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          focusTrigger={focusTrigger}
        />
      </main>

      <Footer
        onOpenAdmin={() => navigateToPage('admin')}
        onNavigateHomeSection={navigateHomeSection}
        onNavigatePage={navigateToPage}
      />
      <FloatingActions />
    </div>
  );
}

export function App() {
  return (
    <SiteContentProvider>
      <AppShell />
    </SiteContentProvider>
  );
}

export default App;
