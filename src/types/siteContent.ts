export type AppRoute = 'home' | 'gallery' | 'about' | 'complexes' | 'admin';
export type ActivePage = Exclude<AppRoute, 'admin'>;

export type ServiceIconName = 'sparkles' | 'sofa' | 'home' | 'wind' | 'building' | 'briefcase';
export type TrustIconName = 'steam' | 'leaf' | 'clock';
export type StepIconName = 'message' | 'truck' | 'check';
export type WhyUsIconName = 'cpu' | 'shield' | 'zap' | 'award';

export type GalleryCategory =
  | 'all'
  | 'carpets'
  | 'sofas'
  | 'villas'
  | 'facades'
  | 'before-after'
  | 'fleet';

export interface GalleryPhotoItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  serviceRef?: string;
}

export interface RealProjectComparison {
  id: string;
  title: string;
  area: string;
  beforeImage: string;
  afterImage: string;
  summary: string;
}

export interface TrustBadgeItem {
  id: string;
  label: string;
  icon: TrustIconName;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  badge: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  iconName: ServiceIconName;
}

export interface ComparisonItem {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
}

export interface StepItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: StepIconName;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  iconName: WhyUsIconName;
}

export interface TestimonialItem {
  id: string;
  name: string;
  area: string;
  service: string;
  rating: number;
  comment: string;
  initials: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface ResidentialComplexScope {
  id: string;
  title: string;
  badge: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
}

export interface ResidentialComplexPlan {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
}

export interface ComplexPhotoItem {
  id: string;
  title: string;
  image: string;
}

export interface SiteContent {
  brand: {
    name: string;
    subtitle: string;
    logoMode: 'svg' | 'custom';
    customLogoUrl: string;
    navCtaText: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    address: string;
    secondaryAddress: string;
    workingHours: string;
    workingDays: string;
    coverageSummary: string;
    baghdadAreas: string[];
    preferredTimes: string[];
  };
  navLinks: NavLinkItem[];
  hero: {
    locationBadge: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    subtitle: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    trustBadges: TrustBadgeItem[];
    heroImage: string;
    heroImageAlt: string;
    imageCaption: string;
    ratingBadge: string;
    floatingTitle: string;
    floatingSubtitle: string;
  };
  servicesSection: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    whatsappBtnText: string;
    quickBookBtnText: string;
    items: ServiceItem[];
  };
  beforeAfterSection: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    headingSuffix: string;
    subtitle: string;
    dragHint: string;
    helperText: string;
    items: ComparisonItem[];
  };
  howItWorksSection: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    items: StepItem[];
  };
  whyUsSection: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    items: WhyUsItem[];
    ecoTitle: string;
    ecoDescription: string;
    ecoButtonText: string;
  };
  testimonialsSection: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    headingSuffix: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  bookingSection: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    formTitle: string;
    formSubtitle: string;
    submitButtonText: string;
    contactBadge: string;
    contactTitle: string;
    contactSubtitle: string;
  };
  gallerySection: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    previewButtonText: string;
    items: GalleryPhotoItem[];
    realComparisons: RealProjectComparison[];
  };
  aboutSection: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    directorTitle: string;
    directorName: string;
    directorMessage: string;
    directorImage: string;
    bannerImage: string;
    fleetTitle: string;
    fleetSubtitle: string;
    fleetPhotos: Array<{
      id: string;
      title: string;
      description: string;
      image: string;
    }>;
    sectors: string[];
  };
  residentialComplexesSection: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    heroImage: string;
    heroImageAlt: string;
    scopesTitle: string;
    scopesSubtitle: string;
    scopes: ResidentialComplexScope[];
    plansTitle: string;
    plansSubtitle: string;
    plans: ResidentialComplexPlan[];
    standardsTitle: string;
    standards: string[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButtonText: string;
    featuredProjectBadge: string;
    featuredProjectTitle: string;
    featuredProjectLocation: string;
    featuredProjectSummary: string;
    featuredProjectHighlights: string[];
    projectPhotos: ComplexPhotoItem[];
  };
  footer: {
    description: string;
    whatsappButtonText: string;
    copyrightText: string;
    locationNote: string;
  };
}
