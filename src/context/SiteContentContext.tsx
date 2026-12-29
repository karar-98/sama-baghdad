import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_SITE_CONTENT } from '../data/siteData';
import type { NavLinkItem, SiteContent } from '../types/siteContent';

const STORAGE_KEY = 'sama_baghdad_cms_content_v7';

function mergeNavLinks(
  rawLinks: NavLinkItem[] | undefined,
  baseLinks: NavLinkItem[]
): NavLinkItem[] {
  if (!Array.isArray(rawLinks) || rawLinks.length === 0) {
    return baseLinks;
  }
  const merged = [...rawLinks];
  for (const baseLink of baseLinks) {
    const exists = merged.some(
      (item) => item.id === baseLink.id || item.href === baseLink.href
    );
    if (!exists) {
      const baseIndex = baseLinks.indexOf(baseLink);
      const insertAt = Math.min(baseIndex, merged.length);
      merged.splice(insertAt, 0, baseLink);
    }
  }
  return merged;
}

interface SiteContentContextValue {
  content: SiteContent;
  hasUnsavedChanges: boolean;
  lastSavedAt: string | null;
  storageSizeBytes: number;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  saveChanges: () => { ok: boolean; error?: string };
  resetToDefaults: () => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonText: string) => { ok: boolean; error?: string };
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

function deepMergeWithDefaults(raw: Partial<SiteContent> | null | undefined): SiteContent {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_SITE_CONTENT);
  }
  const base = structuredClone(DEFAULT_SITE_CONTENT);

  return {
    brand: { ...base.brand, ...(raw.brand ?? {}) },
    navLinks: mergeNavLinks(raw.navLinks, base.navLinks),
    hero: {
      ...base.hero,
      ...(raw.hero ?? {}),
      trustBadges: Array.isArray(raw.hero?.trustBadges)
        ? raw.hero.trustBadges
        : base.hero.trustBadges,
    },
    servicesSection: {
      ...base.servicesSection,
      ...(raw.servicesSection ?? {}),
      items: Array.isArray(raw.servicesSection?.items)
        ? raw.servicesSection.items
        : base.servicesSection.items,
    },
    beforeAfterSection: {
      ...base.beforeAfterSection,
      ...(raw.beforeAfterSection ?? {}),
      items: Array.isArray(raw.beforeAfterSection?.items)
        ? raw.beforeAfterSection.items
        : base.beforeAfterSection.items,
    },
    howItWorksSection: {
      ...base.howItWorksSection,
      ...(raw.howItWorksSection ?? {}),
      items: Array.isArray(raw.howItWorksSection?.items)
        ? raw.howItWorksSection.items
        : base.howItWorksSection.items,
    },
    whyUsSection: {
      ...base.whyUsSection,
      ...(raw.whyUsSection ?? {}),
      items: Array.isArray(raw.whyUsSection?.items)
        ? raw.whyUsSection.items
        : base.whyUsSection.items,
    },
    testimonialsSection: {
      ...base.testimonialsSection,
      ...(raw.testimonialsSection ?? {}),
      items: Array.isArray(raw.testimonialsSection?.items)
        ? raw.testimonialsSection.items
        : base.testimonialsSection.items,
    },
    bookingSection: { ...base.bookingSection, ...(raw.bookingSection ?? {}) },
    gallerySection: {
      ...base.gallerySection,
      ...(raw.gallerySection ?? {}),
      items: Array.isArray(raw.gallerySection?.items)
        ? raw.gallerySection.items
        : base.gallerySection.items,
      realComparisons: Array.isArray(raw.gallerySection?.realComparisons)
        ? raw.gallerySection.realComparisons
        : base.gallerySection.realComparisons,
    },
    aboutSection: {
      ...base.aboutSection,
      ...(raw.aboutSection ?? {}),
      fleetPhotos: Array.isArray(raw.aboutSection?.fleetPhotos)
        ? raw.aboutSection.fleetPhotos
        : base.aboutSection.fleetPhotos,
      sectors: Array.isArray(raw.aboutSection?.sectors)
        ? raw.aboutSection.sectors
        : base.aboutSection.sectors,
    },
    residentialComplexesSection: {
      ...base.residentialComplexesSection,
      ...(raw.residentialComplexesSection ?? {}),
      scopes: Array.isArray(raw.residentialComplexesSection?.scopes)
        ? raw.residentialComplexesSection.scopes
        : base.residentialComplexesSection.scopes,
      plans: Array.isArray(raw.residentialComplexesSection?.plans)
        ? raw.residentialComplexesSection.plans
        : base.residentialComplexesSection.plans,
      standards: Array.isArray(raw.residentialComplexesSection?.standards)
        ? raw.residentialComplexesSection.standards
        : base.residentialComplexesSection.standards,
      featuredProjectHighlights: Array.isArray(
        raw.residentialComplexesSection?.featuredProjectHighlights
      )
        ? raw.residentialComplexesSection.featuredProjectHighlights
        : base.residentialComplexesSection.featuredProjectHighlights,
      projectPhotos: Array.isArray(raw.residentialComplexesSection?.projectPhotos)
        ? raw.residentialComplexesSection.projectPhotos
        : base.residentialComplexesSection.projectPhotos,
    },
    footer: { ...base.footer, ...(raw.footer ?? {}) },
  };
}

function loadFromStorage(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_SITE_CONTENT);
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return deepMergeWithDefaults(parsed);
  } catch {
    return structuredClone(DEFAULT_SITE_CONTENT);
  }
}

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [content, setContentState] = useState<SiteContent>(() => loadFromStorage());
  const [savedSnapshot, setSavedSnapshot] = useState<string>(() =>
    JSON.stringify(loadFromStorage())
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const currentSerialized = useMemo(() => JSON.stringify(content), [content]);
  const hasUnsavedChanges = currentSerialized !== savedSnapshot;
  const storageSizeBytes = useMemo(
    () => new Blob([currentSerialized]).size,
    [currentSerialized]
  );

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next = loadFromStorage();
        setContentState(next);
        setSavedSnapshot(JSON.stringify(next));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const saveChanges = useCallback((): { ok: boolean; error?: string } => {
    try {
      const serialized = JSON.stringify(content);
      localStorage.setItem(STORAGE_KEY, serialized);
      setSavedSnapshot(serialized);
      setLastSavedAt(
        new Date().toLocaleTimeString('ar-IQ', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
      return { ok: true };
    } catch {
      return {
        ok: false,
        error:
          'تعذر الحفظ: حجم الصور المرفوعة تجاوز مساحة المتصفح المتاحة. جرب تقليل عدد الصور المرفوعة أو استخدم روابط صور.',
      };
    }
  }, [content]);

  const resetToDefaults = useCallback(() => {
    const fresh = structuredClone(DEFAULT_SITE_CONTENT);
    setContentState(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
      setSavedSnapshot(JSON.stringify(fresh));
      setLastSavedAt(null);
    } catch {
      // ignore
    }
  }, []);

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(content, null, 2);
  }, [content]);

  const importBackupJson = useCallback(
    (jsonText: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(jsonText) as Partial<SiteContent>;
        const merged = deepMergeWithDefaults(parsed);
        const serialized = JSON.stringify(merged);
        localStorage.setItem(STORAGE_KEY, serialized);
        setContentState(merged);
        setSavedSnapshot(serialized);
        setLastSavedAt(
          new Date().toLocaleTimeString('ar-IQ', {
            hour: '2-digit',
            minute: '2-digit',
          })
        );
        return { ok: true };
      } catch {
        return { ok: false, error: 'ملف JSON غير صالح أو تالف.' };
      }
    },
    []
  );

  const value: SiteContentContextValue = {
    content,
    hasUnsavedChanges,
    lastSavedAt,
    storageSizeBytes,
    setContent: setContentState,
    saveChanges,
    resetToDefaults,
    exportBackupJson,
    importBackupJson,
  };

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
};

export function useSiteContent(): SiteContentContextValue {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return ctx;
}
