import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Building2,
  CalendarCheck,
  Check,
  Download,
  ExternalLink,
  HardDrive,
  Image as ImageIcon,
  Images,
  Layers,
  MessageSquareQuote,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEFAULT_SITE_CONTENT } from '../../data/siteData';
import type {
  ComparisonItem,
  GalleryCategory,
  GalleryPhotoItem,
  ServiceIconName,
  ServiceItem,
  StepIconName,
  TestimonialItem,
  TrustIconName,
  WhyUsIconName,
  WhyUsItem,
} from '../../types/siteContent';
import { formatBytesArabic } from '../../utils/imageUpload';
import { Logo } from '../Logo';
import {
  AdminSectionCard,
  SelectField,
  StringListEditor,
  TextAreaField,
  TextField,
} from './AdminFields';
import { ImageField } from './ImageField';

type AdminTabId =
  | 'brand'
  | 'hero'
  | 'services'
  | 'complexes'
  | 'before-after'
  | 'gallery-about'
  | 'steps-why'
  | 'testimonials'
  | 'booking-backup';

interface AdminPageProps {
  onBackToSite: () => void;
}

const ADMIN_TABS: Array<{
  id: AdminTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'brand', label: 'الهوية والتواصل', icon: Building2 },
  { id: 'hero', label: 'القسم الترحيبي', icon: Sparkles },
  { id: 'services', label: 'الخدمات والصور', icon: Layers },
  { id: 'complexes', label: 'المجمعات السكنية', icon: Building2 },
  { id: 'before-after', label: 'صور قبل وبعد', icon: SlidersHorizontal },
  { id: 'gallery-about', label: 'معرض الأعمال ومن نحن', icon: Images },
  { id: 'steps-why', label: 'الخطوات والمميزات', icon: ShieldCheck },
  { id: 'testimonials', label: 'آراء العملاء', icon: MessageSquareQuote },
  { id: 'booking-backup', label: 'الحجز والنسخ الاحتياطي', icon: CalendarCheck },
];

function moveItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  const [removed] = next.splice(index, 1);
  next.splice(target, 0, removed);
  return next;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onBackToSite }) => {
  const {
    content,
    hasUnsavedChanges,
    lastSavedAt,
    storageSizeBytes,
    setContent,
    saveChanges,
    resetToDefaults,
    exportBackupJson,
    importBackupJson,
  } = useSiteContent();

  const [activeTab, setActiveTab] = useState<AdminTabId>('brand');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((current) => (current?.text === text ? null : current));
    }, 3800);
  };

  const handleSave = () => {
    const result = saveChanges();
    if (result.ok) {
      showToast('success', 'تم حفظ جميع التعديلات وتحديث الموقع بنجاح!');
    } else {
      showToast('error', result.error ?? 'حدث خطأ أثناء الحفظ');
    }
  };

  const handleSaveAndPreview = () => {
    const result = saveChanges();
    if (result.ok) {
      onBackToSite();
    } else {
      showToast('error', result.error ?? 'تعذر الحفظ قبل المعاينة');
    }
  };

  const handleExportJson = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sama-baghdad-content-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('success', 'تم تحميل ملف النسخة الاحتياطية بنجاح.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const res = importBackupJson(text);
      if (res.ok) {
        showToast('success', 'تم استيراد البيانات وتحديث جميع أقسام الموقع!');
      } else {
        showToast('error', res.error ?? 'تعذر استيراد الملف');
      }
    } catch {
      showToast('error', 'فشل في قراءة ملف النسخة الاحتياطية');
    }
  };

  const handleConfirmReset = () => {
    resetToDefaults();
    setConfirmResetOpen(false);
    showToast('success', 'تمت استعادة النصوص والصور الافتراضية الأصلية.');
  };

  const addService = () => {
    const nextService: ServiceItem = {
      id: `service-${Date.now()}`,
      title: 'خدمة تنظيف جديدة',
      shortTitle: 'خدمة تنظيف جديدة',
      badge: 'خدمة متخصصة',
      description: 'اكتب وصف الخدمة والمعدات المستخدمة هنا...',
      highlights: ['جودة عالية ومواد آمنة', 'تنفيذ سريع في بغداد'],
      image: './images/service-carpet.jpg',
      imageAlt: 'صورة الخدمة',
      iconName: 'sparkles',
    };
    setContent((prev) => ({
      ...prev,
      servicesSection: {
        ...prev.servicesSection,
        items: [...prev.servicesSection.items, nextService],
      },
    }));
  };

  const addComparison = () => {
    const nextItem: ComparisonItem = {
      id: `comp-${Date.now()}`,
      tabLabel: 'مقارنة جديدة',
      title: 'الفرق قبل وبعد التنظيف',
      subtitle: 'اسحب المؤشر لمشاهدة النتيجة الفورية',
      beforeImage: './images/before-carpet.jpg',
      afterImage: './images/after-carpet.jpg',
      beforeLabel: 'قبل التنظيف',
      afterLabel: 'بعد سما بغداد',
    };
    setContent((prev) => ({
      ...prev,
      beforeAfterSection: {
        ...prev.beforeAfterSection,
        items: [...prev.beforeAfterSection.items, nextItem],
      },
    }));
  };

  const addWhyFeature = () => {
    const nextFeature: WhyUsItem = {
      id: `why-${Date.now()}`,
      title: 'ميزة جديدة',
      description: 'أضف شرح الميزة التي تقدمها شركة سما بغداد لعملائها.',
      metric: 'جودة مضمونة',
      iconName: 'shield',
    };
    setContent((prev) => ({
      ...prev,
      whyUsSection: {
        ...prev.whyUsSection,
        items: [...prev.whyUsSection.items, nextFeature],
      },
    }));
  };

  const addTestimonial = () => {
    const nextReview: TestimonialItem = {
      id: `rev-${Date.now()}`,
      name: 'عميل جديد',
      area: 'كربلاء — حي الحسين',
      service: content.servicesSection.items[0]?.title ?? 'غسل وتنظيف الزوالي والسجاد',
      rating: 5,
      comment: 'خدمة ممتازة والتزام رائع بالمواعيد، أنصح بالتعامل مع سما بغداد.',
      initials: 'عن',
    };
    setContent((prev) => ({
      ...prev,
      testimonialsSection: {
        ...prev.testimonialsSection,
        items: [nextReview, ...prev.testimonialsSection.items],
      },
    }));
  };

  const storagePercent = Math.min(
    100,
    Math.round((storageSizeBytes / (4.5 * 1024 * 1024)) * 100)
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Sticky Admin Header */}
      <header className="sticky top-0 z-40 border-b border-sky-100 bg-white/95 shadow-xs backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
            >
              <ArrowRight className="h-4 w-4" />
              <span>العودة للموقع</span>
            </button>

            <div className="hidden h-7 w-px bg-slate-200 sm:block" />

            <div className="flex items-center gap-2.5">
              <Logo variant="light" showSubtitle={false} />
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-black text-sky-700">
                صفحة الأدمن
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Save Status Pill */}
            <span
              className={`hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold md:inline-flex ${
                hasUnsavedChanges
                  ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                  : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  hasUnsavedChanges ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
              />
              <span>
                {hasUnsavedChanges
                  ? 'تعديلات بانتظار الحفظ'
                  : lastSavedAt
                  ? `محفوظ (${lastSavedAt})`
                  : 'جميع التغييرات محفوظة'}
              </span>
            </span>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#059669] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm shadow-emerald-600/20 transition-all hover:bg-[#047857] sm:text-sm"
            >
              <Save className="h-4 w-4" />
              <span>حفظ التغييرات</span>
            </button>

            <button
              type="button"
              onClick={handleSaveAndPreview}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0EA5E9] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm shadow-sky-500/20 transition-all hover:bg-[#0284C7] sm:text-sm"
            >
              <ExternalLink className="h-4 w-4" />
              <span>حفظ ومعاينة الموقع</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-5 left-5 z-50 max-w-sm">
          <div
            role="status"
            className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-xl ${
              toast.type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'
            }`}
          >
            <Check className="h-4 w-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      {/* Main Dashboard Layout */}
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-3xl border border-sky-100 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:px-7">
          <div>
            <h1 className="text-2xl font-black text-slate-900">
              صفحة الأدمن — إدارة محتوى وصور الموقع
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              عدّل أي نص، عنوان، صورة، رقم تواصل، خدمة، أو رأي عميل وسيتم تحديث الموقع
              مباشرة بعد الحفظ.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <HardDrive className="h-4 w-4 text-sky-500" />
            <span>حجم البيانات المحفوظة: {formatBytesArabic(storageSizeBytes)}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="أقسام صفحة الأدمن"
              className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {ADMIN_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-right text-sm font-extrabold transition-all ${
                      active
                        ? 'bg-[#0EA5E9] text-white shadow-md shadow-sky-500/20'
                        : 'border border-slate-200/80 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50/70 hover:text-sky-700'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Active Editor Panel */}
          <main className="space-y-6 lg:col-span-9">
            {/* TAB 1: BRAND & CONTACT */}
            {activeTab === 'brand' && (
              <>
                <AdminSectionCard
                  title="الهوية والشعار"
                  description="تحكم باسم الشركة، الشعار، وروابط شريط التنقل العلوي."
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TextField
                      label="اسم الشركة"
                      value={content.brand.name}
                      onChange={(v) =>
                        setContent((p) => ({ ...p, brand: { ...p.brand, name: v } }))
                      }
                    />
                    <TextField
                      label="الوصف المختصر تحت الشعار"
                      value={content.brand.subtitle}
                      onChange={(v) =>
                        setContent((p) => ({ ...p, brand: { ...p.brand, subtitle: v } }))
                      }
                    />
                    <TextField
                      label="نص زر الشريط العلوي (CTA)"
                      value={content.brand.navCtaText}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, navCtaText: v },
                        }))
                      }
                    />
                    <SelectField
                      label="نوع الشعار المعروض"
                      value={content.brand.logoMode}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          brand: {
                            ...p.brand,
                            logoMode: v === 'custom' ? 'custom' : 'svg',
                          },
                        }))
                      }
                      options={[
                        { value: 'svg', label: 'شعار سما بغداد المتجهي النظيف (افتراضي)' },
                        { value: 'custom', label: 'صورة شعار مخصصة (أو لوكو الشركة)' },
                      ]}
                    />
                  </div>

                  {content.brand.logoMode === 'custom' && (
                    <ImageField
                      label="صورة الشعار المخصص"
                      value={content.brand.customLogoUrl}
                      defaultValue={DEFAULT_SITE_CONTENT.brand.customLogoUrl}
                      aspectClass="aspect-square max-w-[180px]"
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, customLogoUrl: v },
                        }))
                      }
                    />
                  )}

                  <div>
                    <h3 className="mb-3 text-sm font-extrabold text-slate-800">
                      مسميات روابط شريط التنقل العلوي
                    </h3>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {content.navLinks.map((link, idx) => (
                        <TextField
                          key={link.id}
                          label={`رابط #${idx + 1}`}
                          value={link.label}
                          onChange={(v) =>
                            setContent((p) => ({
                              ...p,
                              navLinks: p.navLinks.map((item, i) =>
                                i === idx ? { ...item, label: v } : item
                              ),
                            }))
                          }
                        />
                      ))}
                    </div>
                  </div>
                </AdminSectionCard>

                <AdminSectionCard
                  title="معلومات الشركة، العنوان، وأرقام التواصل"
                  description="أي تغيير في العنوان أو رقم الواتساب أو الهاتف ينعكس فوراً على جميع أزرار الحجز والاتصال."
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TextField
                      label="عنوان الموقع الأول (الرئيسي)"
                      value={content.brand.address}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, address: v },
                        }))
                      }
                      placeholder="كربلاء المقدسة — الحولي، مقابل مستشفى الكفيل"
                    />
                    <TextField
                      label="عنوان الموقع الثاني (الفرع)"
                      value={content.brand.secondaryAddress}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, secondaryAddress: v },
                        }))
                      }
                      placeholder="كربلاء المقدسة — حي الحسين، مقابل بن رضا علوان"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="رقم الهاتف المعروض"
                      dir="ltr"
                      value={content.brand.phoneDisplay}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, phoneDisplay: v },
                        }))
                      }
                    />
                    <TextField
                      label="رقم الاتصال المباشر (tel)"
                      dir="ltr"
                      value={content.brand.phoneHref}
                      onChange={(v) =>
                        setContent((p) => ({ ...p, brand: { ...p.brand, phoneHref: v } }))
                      }
                      hint="مثال: +9647718444470"
                    />
                    <TextField
                      label="رقم الواتساب (دون + أو أصفار)"
                      dir="ltr"
                      value={content.brand.whatsappNumber}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, whatsappNumber: v },
                        }))
                      }
                      hint="مثال: 9647718444470"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TextField
                      label="ساعات العمل"
                      value={content.brand.workingHours}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, workingHours: v },
                        }))
                      }
                    />
                    <TextField
                      label="أيام الدوام"
                      value={content.brand.workingDays}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, workingDays: v },
                        }))
                      }
                    />
                  </div>

                  <TextField
                    label="ملخص التغطية الجغرافية"
                    value={content.brand.coverageSummary}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        brand: { ...p.brand, coverageSummary: v },
                      }))
                    }
                  />

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <StringListEditor
                      label="قائمة المناطق والأحياء في نموذج الحجز"
                      items={content.brand.baghdadAreas}
                      addButtonLabel="إضافة منطقة"
                      onChange={(next) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, baghdadAreas: next },
                        }))
                      }
                    />
                    <StringListEditor
                      label="خيارات الأوقات المفضلة"
                      items={content.brand.preferredTimes}
                      addButtonLabel="إضافة وقت"
                      onChange={(next) =>
                        setContent((p) => ({
                          ...p,
                          brand: { ...p.brand, preferredTimes: next },
                        }))
                      }
                    />
                  </div>
                </AdminSectionCard>

                <AdminSectionCard title="نصوص أسفل الصفحة (Footer)">
                  <TextAreaField
                    label="نبذة الشركة في التذييل"
                    value={content.footer.description}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        footer: { ...p.footer, description: v },
                      }))
                    }
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="نص زر الواتساب في التذييل"
                      value={content.footer.whatsappButtonText}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          footer: { ...p.footer, whatsappButtonText: v },
                        }))
                      }
                    />
                    <TextField
                      label="نص حقوق النشر"
                      value={content.footer.copyrightText}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          footer: { ...p.footer, copyrightText: v },
                        }))
                      }
                    />
                    <TextField
                      label="سطر الموقع في التذييل"
                      value={content.footer.locationNote}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          footer: { ...p.footer, locationNote: v },
                        }))
                      }
                    />
                  </div>
                </AdminSectionCard>
              </>
            )}

            {/* TAB 2: HERO */}
            {activeTab === 'hero' && (
              <>
                <AdminSectionCard
                  title="نصوص القسم الترحيبي (Hero)"
                  description="العنوان الرئيسي، الوصف، أزرار الحث على اتخاذ إجراء، وشارات الثقة."
                >
                  <TextField
                    label="شارة الموقع والتوفر أعلى العنوان"
                    value={content.hero.locationBadge}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        hero: { ...p.hero, locationBadge: v },
                      }))
                    }
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="بداية العنوان الرئيسي"
                      value={content.hero.headlinePrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          hero: { ...p.hero, headlinePrefix: v },
                        }))
                      }
                    />
                    <TextField
                      label="الكلمات المميزة بالأزرق السماوي"
                      value={content.hero.headlineHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          hero: { ...p.hero, headlineHighlight: v },
                        }))
                      }
                    />
                    <TextField
                      label="نهاية العنوان الرئيسي"
                      value={content.hero.headlineSuffix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          hero: { ...p.hero, headlineSuffix: v },
                        }))
                      }
                    />
                  </div>

                  <TextAreaField
                    label="النص الفرعي التوضيحي"
                    rows={3}
                    value={content.hero.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({ ...p, hero: { ...p.hero, subtitle: v } }))
                    }
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TextField
                      label="نص الزر الرئيسي (واتساب)"
                      value={content.hero.primaryCtaText}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          hero: { ...p.hero, primaryCtaText: v },
                        }))
                      }
                    />
                    <TextField
                      label="نص الزر الثانوي"
                      value={content.hero.secondaryCtaText}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          hero: { ...p.hero, secondaryCtaText: v },
                        }))
                      }
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-800">
                        شارات الثقة أسفل الأزرار
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setContent((p) => ({
                            ...p,
                            hero: {
                              ...p.hero,
                              trustBadges: [
                                ...p.hero.trustBadges,
                                { id: `tb-${Date.now()}`, label: 'شارة ثقة جديدة', icon: 'steam' },
                              ],
                            },
                          }))
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 ring-1 ring-sky-200 hover:bg-sky-100"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>إضافة شارة</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {content.hero.trustBadges.map((badge, idx) => (
                        <div
                          key={badge.id}
                          className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:grid-cols-12 sm:items-center"
                        >
                          <div className="sm:col-span-7">
                            <input
                              type="text"
                              value={badge.label}
                              onChange={(e) =>
                                setContent((p) => ({
                                  ...p,
                                  hero: {
                                    ...p.hero,
                                    trustBadges: p.hero.trustBadges.map((b, i) =>
                                      i === idx ? { ...b, label: e.target.value } : b
                                    ),
                                  },
                                }))
                              }
                              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-sky-400"
                            />
                          </div>
                          <div className="sm:col-span-4">
                            <select
                              value={badge.icon}
                              onChange={(e) =>
                                setContent((p) => ({
                                  ...p,
                                  hero: {
                                    ...p.hero,
                                    trustBadges: p.hero.trustBadges.map((b, i) =>
                                      i === idx
                                        ? { ...b, icon: e.target.value as TrustIconName }
                                        : b
                                    ),
                                  },
                                }))
                              }
                              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-sky-400"
                            >
                              <option value="steam">أيقونة البخار</option>
                              <option value="leaf">أيقونة الأمان البيئي</option>
                              <option value="clock">أيقونة المواعيد</option>
                            </select>
                          </div>
                          <div className="flex justify-end sm:col-span-1">
                            <button
                              type="button"
                              onClick={() =>
                                setContent((p) => ({
                                  ...p,
                                  hero: {
                                    ...p.hero,
                                    trustBadges: p.hero.trustBadges.filter(
                                      (_, i) => i !== idx
                                    ),
                                  },
                                }))
                              }
                              aria-label="حذف الشارة"
                              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </AdminSectionCard>

                <AdminSectionCard
                  title="صورة القسم الترحيبي والشارات العائمة"
                  description="ارفع صورة جديدة لواجهة الموقع أو عدّل العبارات الظاهرة فوق الصورة."
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <ImageField
                      label="الصورة الرئيسية (Hero Image)"
                      value={content.hero.heroImage}
                      defaultValue={DEFAULT_SITE_CONTENT.hero.heroImage}
                      onChange={(v) =>
                        setContent((p) => ({ ...p, hero: { ...p.hero, heroImage: v } }))
                      }
                    />
                    <div className="space-y-4">
                      <TextField
                        label="وصف الصورة (Alt Text)"
                        value={content.hero.heroImageAlt}
                        onChange={(v) =>
                          setContent((p) => ({
                            ...p,
                            hero: { ...p.hero, heroImageAlt: v },
                          }))
                        }
                      />
                      <TextField
                        label="التسمية أسفل الصورة"
                        value={content.hero.imageCaption}
                        onChange={(v) =>
                          setContent((p) => ({
                            ...p,
                            hero: { ...p.hero, imageCaption: v },
                          }))
                        }
                      />
                      <TextField
                        label="شارة التقييم فوق الصورة"
                        value={content.hero.ratingBadge}
                        onChange={(v) =>
                          setContent((p) => ({
                            ...p,
                            hero: { ...p.hero, ratingBadge: v },
                          }))
                        }
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <TextField
                          label="عنوان البطاقة العائمة"
                          value={content.hero.floatingTitle}
                          onChange={(v) =>
                            setContent((p) => ({
                              ...p,
                              hero: { ...p.hero, floatingTitle: v },
                            }))
                          }
                        />
                        <TextField
                          label="النص الفرعي للبطاقة"
                          value={content.hero.floatingSubtitle}
                          onChange={(v) =>
                            setContent((p) => ({
                              ...p,
                              hero: { ...p.hero, floatingSubtitle: v },
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                </AdminSectionCard>
              </>
            )}

            {/* TAB 3: SERVICES */}
            {activeTab === 'services' && (
              <>
                <AdminSectionCard title="ترويسة قسم الخدمات والأزرار">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="الشارة العلوية"
                      value={content.servicesSection.badge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          servicesSection: { ...p.servicesSection, badge: v },
                        }))
                      }
                    />
                    <TextField
                      label="بداية العنوان"
                      value={content.servicesSection.headingPrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          servicesSection: { ...p.servicesSection, headingPrefix: v },
                        }))
                      }
                    />
                    <TextField
                      label="الكلمات المميزة"
                      value={content.servicesSection.headingHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          servicesSection: {
                            ...p.servicesSection,
                            headingHighlight: v,
                          },
                        }))
                      }
                    />
                  </div>
                  <TextAreaField
                    label="الوصف التوضيحي للقسم"
                    rows={2}
                    value={content.servicesSection.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        servicesSection: { ...p.servicesSection, subtitle: v },
                      }))
                    }
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TextField
                      label="نص زر الواتساب في البطاقات"
                      value={content.servicesSection.whatsappBtnText}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          servicesSection: { ...p.servicesSection, whatsappBtnText: v },
                        }))
                      }
                    />
                    <TextField
                      label="نص زر الحجز السريع"
                      value={content.servicesSection.quickBookBtnText}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          servicesSection: {
                            ...p.servicesSection,
                            quickBookBtnText: v,
                          },
                        }))
                      }
                    />
                  </div>
                </AdminSectionCard>

                <AdminSectionCard
                  title={`بطاقات الخدمات (${content.servicesSection.items.length})`}
                  description="عدّل صورة ووصف ومميزات كل خدمة أو أضف خدمة جديدة."
                  action={
                    <button
                      type="button"
                      onClick={addService}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0EA5E9] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#0284C7]"
                    >
                      <Plus className="h-4 w-4" />
                      <span>إضافة خدمة جديدة</span>
                    </button>
                  }
                >
                  <div className="space-y-6">
                    {content.servicesSection.items.map((service, idx) => {
                      const defaultService = DEFAULT_SITE_CONTENT.servicesSection.items.find(
                        (item) => item.id === service.id
                      );
                      const updateService = (patch: Partial<ServiceItem>) => {
                        setContent((p) => ({
                          ...p,
                          servicesSection: {
                            ...p.servicesSection,
                            items: p.servicesSection.items.map((item, i) =>
                              i === idx ? { ...item, ...patch } : item
                            ),
                          },
                        }));
                      };

                      return (
                        <div
                          key={service.id}
                          className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
                        >
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
                            <span className="text-sm font-black text-sky-700">
                              الخدمة #{idx + 1}: {service.title || 'بدون عنوان'}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() =>
                                  setContent((p) => ({
                                    ...p,
                                    servicesSection: {
                                      ...p.servicesSection,
                                      items: moveItem(p.servicesSection.items, idx, -1),
                                    },
                                  }))
                                }
                                title="تحريك للأعلى"
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-sky-50 disabled:opacity-40"
                              >
                                <ArrowUp className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === content.servicesSection.items.length - 1}
                                onClick={() =>
                                  setContent((p) => ({
                                    ...p,
                                    servicesSection: {
                                      ...p.servicesSection,
                                      items: moveItem(p.servicesSection.items, idx, 1),
                                    },
                                  }))
                                }
                                title="تحريك للأسفل"
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-sky-50 disabled:opacity-40"
                              >
                                <ArrowDown className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                disabled={content.servicesSection.items.length <= 1}
                                onClick={() =>
                                  setContent((p) => ({
                                    ...p,
                                    servicesSection: {
                                      ...p.servicesSection,
                                      items: p.servicesSection.items.filter(
                                        (_, i) => i !== idx
                                      ),
                                    },
                                  }))
                                }
                                title="حذف الخدمة"
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 disabled:opacity-40"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                            <div className="lg:col-span-5">
                              <ImageField
                                label="صورة الخدمة"
                                value={service.image}
                                defaultValue={defaultService?.image}
                                onChange={(v) => updateService({ image: v })}
                              />
                              <div className="mt-3">
                                <TextField
                                  label="وصف الصورة (Alt)"
                                  value={service.imageAlt}
                                  onChange={(v) => updateService({ imageAlt: v })}
                                />
                              </div>
                            </div>

                            <div className="space-y-4 lg:col-span-7">
                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <TextField
                                  label="عنوان الخدمة"
                                  value={service.title}
                                  onChange={(v) => updateService({ title: v })}
                                />
                                <TextField
                                  label="الاسم المختصر (للنموذج والفوتر)"
                                  value={service.shortTitle}
                                  onChange={(v) => updateService({ shortTitle: v })}
                                />
                              </div>

                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <TextField
                                  label="الشارة أعلى الصورة"
                                  value={service.badge}
                                  onChange={(v) => updateService({ badge: v })}
                                />
                                <SelectField
                                  label="أيقونة البطاقة"
                                  value={service.iconName}
                                  onChange={(v) =>
                                    updateService({ iconName: v as ServiceIconName })
                                  }
                                  options={[
                                    { value: 'sparkles', label: 'تنظيف ولمعان (زوالي)' },
                                    { value: 'sofa', label: 'كنب ومفروشات' },
                                    { value: 'home', label: 'منزل / فيلا' },
                                    { value: 'wind', label: 'بخار وهواء (ستائر ومراتب)' },
                                    { value: 'building', label: 'واجهات زجاجية ومباني' },
                                    { value: 'briefcase', label: 'فنادق ومطاعم ومؤسسات' },
                                  ]}
                                />
                              </div>

                              <TextAreaField
                                label="وصف الخدمة"
                                rows={3}
                                value={service.description}
                                onChange={(v) => updateService({ description: v })}
                              />

                              <StringListEditor
                                label="نقاط التميز داخل البطاقة"
                                items={service.highlights}
                                addButtonLabel="إضافة نقطة"
                                onChange={(next) => updateService({ highlights: next })}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </AdminSectionCard>
              </>
            )}

            {/* TAB 4: BEFORE & AFTER */}
            {activeTab === 'before-after' && (
              <>
                <AdminSectionCard title="نصوص قسم المقارنة قبل وبعد">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <TextField
                      label="الشارة العلوية"
                      value={content.beforeAfterSection.badge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          beforeAfterSection: { ...p.beforeAfterSection, badge: v },
                        }))
                      }
                    />
                    <TextField
                      label="بداية العنوان"
                      value={content.beforeAfterSection.headingPrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          beforeAfterSection: {
                            ...p.beforeAfterSection,
                            headingPrefix: v,
                          },
                        }))
                      }
                    />
                    <TextField
                      label="الكلمة المميزة"
                      value={content.beforeAfterSection.headingHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          beforeAfterSection: {
                            ...p.beforeAfterSection,
                            headingHighlight: v,
                          },
                        }))
                      }
                    />
                    <TextField
                      label="نهاية العنوان"
                      value={content.beforeAfterSection.headingSuffix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          beforeAfterSection: {
                            ...p.beforeAfterSection,
                            headingSuffix: v,
                          },
                        }))
                      }
                    />
                  </div>
                  <TextAreaField
                    label="النص التوضيحي"
                    rows={2}
                    value={content.beforeAfterSection.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        beforeAfterSection: { ...p.beforeAfterSection, subtitle: v },
                      }))
                    }
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TextField
                      label="تلميح السحب"
                      value={content.beforeAfterSection.dragHint}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          beforeAfterSection: { ...p.beforeAfterSection, dragHint: v },
                        }))
                      }
                    />
                    <TextField
                      label="ملاحظة أسفل السلايدر"
                      value={content.beforeAfterSection.helperText}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          beforeAfterSection: {
                            ...p.beforeAfterSection,
                            helperText: v,
                          },
                        }))
                      }
                    />
                  </div>
                </AdminSectionCard>

                <AdminSectionCard
                  title={`عناصر المقارنة التفاعلية (${content.beforeAfterSection.items.length})`}
                  description="ارفع صورتي قبل وبعد لكل تبويب أو عدّل التسميات الظاهرة فوق الصور."
                  action={
                    <button
                      type="button"
                      onClick={addComparison}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0EA5E9] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#0284C7]"
                    >
                      <Plus className="h-4 w-4" />
                      <span>إضافة مقارنة جديدة</span>
                    </button>
                  }
                >
                  <div className="space-y-6">
                    {content.beforeAfterSection.items.map((item, idx) => {
                      const def = DEFAULT_SITE_CONTENT.beforeAfterSection.items.find(
                        (d) => d.id === item.id
                      );
                      const updateComp = (patch: Partial<ComparisonItem>) => {
                        setContent((p) => ({
                          ...p,
                          beforeAfterSection: {
                            ...p.beforeAfterSection,
                            items: p.beforeAfterSection.items.map((el, i) =>
                              i === idx ? { ...el, ...patch } : el
                            ),
                          },
                        }));
                      };

                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
                        >
                          <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
                            <span className="flex items-center gap-2 text-sm font-black text-sky-700">
                              <ImageIcon className="h-4 w-4" />
                              <span>
                                المقارنة #{idx + 1}: {item.tabLabel}
                              </span>
                            </span>
                            <button
                              type="button"
                              disabled={content.beforeAfterSection.items.length <= 1}
                              onClick={() =>
                                setContent((p) => ({
                                  ...p,
                                  beforeAfterSection: {
                                    ...p.beforeAfterSection,
                                    items: p.beforeAfterSection.items.filter(
                                      (_, i) => i !== idx
                                    ),
                                  },
                                }))
                              }
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 disabled:opacity-40"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <TextField
                              label="اسم التبويب"
                              value={item.tabLabel}
                              onChange={(v) => updateComp({ tabLabel: v })}
                            />
                            <TextField
                              label="العنوان فوق السلايدر"
                              value={item.title}
                              onChange={(v) => updateComp({ title: v })}
                            />
                            <TextField
                              label="النص الفرعي"
                              value={item.subtitle}
                              onChange={(v) => updateComp({ subtitle: v })}
                            />
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <TextField
                              label="تسمية شارة (قبل)"
                              value={item.beforeLabel}
                              onChange={(v) => updateComp({ beforeLabel: v })}
                            />
                            <TextField
                              label="تسمية شارة (بعد)"
                              value={item.afterLabel}
                              onChange={(v) => updateComp({ afterLabel: v })}
                            />
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                            <ImageField
                              label="صورة قبل التنظيف"
                              value={item.beforeImage}
                              defaultValue={def?.beforeImage}
                              aspectClass="aspect-[16/9]"
                              onChange={(v) => updateComp({ beforeImage: v })}
                            />
                            <ImageField
                              label="صورة بعد التنظيف"
                              value={item.afterImage}
                              defaultValue={def?.afterImage}
                              aspectClass="aspect-[16/9]"
                              onChange={(v) => updateComp({ afterImage: v })}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </AdminSectionCard>
              </>
            )}

            {/* TAB: COMPLEXES */}
            {activeTab === 'complexes' && (
              <>
                <AdminSectionCard
                  title="نصوص وصور قسم المجمعات السكنية"
                  description="تعديل عنوان ووصف صفحة المجمعات السكنية ومشروع مجمع منجز السكني."
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="الشارة العلوية"
                      value={content.residentialComplexesSection.badge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          residentialComplexesSection: {
                            ...p.residentialComplexesSection,
                            badge: v,
                          },
                        }))
                      }
                    />
                    <TextField
                      label="بداية العنوان"
                      value={content.residentialComplexesSection.headingPrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          residentialComplexesSection: {
                            ...p.residentialComplexesSection,
                            headingPrefix: v,
                          },
                        }))
                      }
                    />
                    <TextField
                      label="الكلمات المميزة"
                      value={content.residentialComplexesSection.headingHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          residentialComplexesSection: {
                            ...p.residentialComplexesSection,
                            headingHighlight: v,
                          },
                        }))
                      }
                    />
                  </div>
                  <TextAreaField
                    label="الوصف التوضيحي"
                    rows={3}
                    value={content.residentialComplexesSection.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        residentialComplexesSection: {
                          ...p.residentialComplexesSection,
                          subtitle: v,
                        },
                      }))
                    }
                  />
                  <ImageField
                    label="صورة غلاف صفحة المجمعات السكنية"
                    value={content.residentialComplexesSection.heroImage}
                    defaultValue={DEFAULT_SITE_CONTENT.residentialComplexesSection.heroImage}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        residentialComplexesSection: {
                          ...p.residentialComplexesSection,
                          heroImage: v,
                        },
                      }))
                    }
                  />
                </AdminSectionCard>

                <AdminSectionCard
                  title={`مشروع: ${content.residentialComplexesSection.featuredProjectTitle}`}
                  description="عدّل عنوان ووصف المشروع وأضف أو حدّث صور المجمعات السكنية."
                  action={
                    <button
                      type="button"
                      onClick={() =>
                        setContent((p) => ({
                          ...p,
                          residentialComplexesSection: {
                            ...p.residentialComplexesSection,
                            projectPhotos: [
                              {
                                id: `monjez-${Date.now()}`,
                                title: 'صورة جديدة من أعمال المجمعات السكنية',
                                image: './images/complexes/monjez-01.jpg',
                              },
                              ...p.residentialComplexesSection.projectPhotos,
                            ],
                          },
                        }))
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0EA5E9] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#0284C7]"
                    >
                      <Plus className="h-4 w-4" />
                      <span>إضافة صورة للمشروع</span>
                    </button>
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TextField
                      label="عنوان المشروع"
                      value={content.residentialComplexesSection.featuredProjectTitle}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          residentialComplexesSection: {
                            ...p.residentialComplexesSection,
                            featuredProjectTitle: v,
                          },
                        }))
                      }
                    />
                    <TextField
                      label="الموقع"
                      value={content.residentialComplexesSection.featuredProjectLocation}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          residentialComplexesSection: {
                            ...p.residentialComplexesSection,
                            featuredProjectLocation: v,
                          },
                        }))
                      }
                    />
                  </div>
                  <TextAreaField
                    label="وصف المشروع"
                    rows={3}
                    value={content.residentialComplexesSection.featuredProjectSummary}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        residentialComplexesSection: {
                          ...p.residentialComplexesSection,
                          featuredProjectSummary: v,
                        },
                      }))
                    }
                  />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {content.residentialComplexesSection.projectPhotos.map((photo, idx) => {
                      const def =
                        DEFAULT_SITE_CONTENT.residentialComplexesSection.projectPhotos.find(
                          (d) => d.id === photo.id
                        );
                      return (
                        <div
                          key={photo.id}
                          className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-sky-700">
                              صورة #{idx + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setContent((p) => ({
                                  ...p,
                                  residentialComplexesSection: {
                                    ...p.residentialComplexesSection,
                                    projectPhotos:
                                      p.residentialComplexesSection.projectPhotos.filter(
                                        (_, i) => i !== idx
                                      ),
                                  },
                                }))
                              }
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <ImageField
                            label="الصورة"
                            value={photo.image}
                            defaultValue={def?.image}
                            onChange={(v) =>
                              setContent((p) => ({
                                ...p,
                                residentialComplexesSection: {
                                  ...p.residentialComplexesSection,
                                  projectPhotos:
                                    p.residentialComplexesSection.projectPhotos.map(
                                      (item, i) =>
                                        i === idx ? { ...item, image: v } : item
                                    ),
                                },
                              }))
                            }
                          />
                          <TextField
                            label="وصف الصورة"
                            value={photo.title}
                            onChange={(v) =>
                              setContent((p) => ({
                                ...p,
                                residentialComplexesSection: {
                                  ...p.residentialComplexesSection,
                                  projectPhotos:
                                    p.residentialComplexesSection.projectPhotos.map(
                                      (item, i) =>
                                        i === idx ? { ...item, title: v } : item
                                    ),
                                },
                              }))
                            }
                          />
                        </div>
                      );
                    })}
                  </div>
                </AdminSectionCard>
              </>
            )}

            {/* TAB 5: GALLERY & ABOUT */}
            {activeTab === 'gallery-about' && (
              <>
                <AdminSectionCard
                  title="إعدادات صفحة معرض الأعمال"
                  description="عدّل نصوص المعرض أو أضف صوراً جديدة إلى معرض أعمال الشركة."
                  action={
                    <button
                      type="button"
                      onClick={() => {
                        const nextPhoto: GalleryPhotoItem = {
                          id: `gal-${Date.now()}`,
                          title: 'عمل جديد من سما بغداد',
                          description: 'توثيق ميداني لأحد مشاريع التنظيف الحديثة.',
                          category: 'villas',
                          image: './images/company/photo-136.jpg',
                          serviceRef: content.servicesSection.items[0]?.title,
                        };
                        setContent((p) => ({
                          ...p,
                          gallerySection: {
                            ...p.gallerySection,
                            items: [nextPhoto, ...p.gallerySection.items],
                          },
                        }));
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0EA5E9] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#0284C7]"
                    >
                      <Plus className="h-4 w-4" />
                      <span>إضافة صورة للمعرض</span>
                    </button>
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="الشارة العلوية"
                      value={content.gallerySection.badge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          gallerySection: { ...p.gallerySection, badge: v },
                        }))
                      }
                    />
                    <TextField
                      label="بداية العنوان"
                      value={content.gallerySection.headingPrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          gallerySection: { ...p.gallerySection, headingPrefix: v },
                        }))
                      }
                    />
                    <TextField
                      label="الكلمات المميزة"
                      value={content.gallerySection.headingHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          gallerySection: {
                            ...p.gallerySection,
                            headingHighlight: v,
                          },
                        }))
                      }
                    />
                  </div>

                  <TextAreaField
                    label="الوصف التعريفي للمعرض"
                    rows={2}
                    value={content.gallerySection.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        gallerySection: { ...p.gallerySection, subtitle: v },
                      }))
                    }
                  />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {content.gallerySection.items.map((photo, idx) => {
                      const defPhoto = DEFAULT_SITE_CONTENT.gallerySection.items.find(
                        (d) => d.id === photo.id
                      );
                      const updatePhoto = (patch: Partial<GalleryPhotoItem>) => {
                        setContent((p) => ({
                          ...p,
                          gallerySection: {
                            ...p.gallerySection,
                            items: p.gallerySection.items.map((item, i) =>
                              i === idx ? { ...item, ...patch } : item
                            ),
                          },
                        }));
                      };

                      return (
                        <div
                          key={photo.id}
                          className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-sky-700">
                              صورة #{idx + 1}: {photo.title}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setContent((p) => ({
                                  ...p,
                                  gallerySection: {
                                    ...p.gallerySection,
                                    items: p.gallerySection.items.filter(
                                      (_, i) => i !== idx
                                    ),
                                  },
                                }))
                              }
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <ImageField
                            label="الصورة"
                            value={photo.image}
                            defaultValue={defPhoto?.image}
                            onChange={(v) => updatePhoto({ image: v })}
                          />

                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            <TextField
                              label="العنوان"
                              value={photo.title}
                              onChange={(v) => updatePhoto({ title: v })}
                            />
                            <SelectField
                              label="التصنيف"
                              value={photo.category}
                              onChange={(v) =>
                                updatePhoto({
                                  category: v as Exclude<GalleryCategory, 'all'>,
                                })
                              }
                              options={[
                                { value: 'carpets', label: 'الزوالي والسجاد' },
                                { value: 'sofas', label: 'الكنبات والمجالس' },
                                { value: 'villas', label: 'البيوت والفلل والدرج' },
                                { value: 'facades', label: 'الواجهات الزجاجية والمباني' },
                                { value: 'before-after', label: 'قبل وبعد حقيقية' },
                                { value: 'fleet', label: 'الأسطول والكادر' },
                              ]}
                            />
                          </div>

                          <TextAreaField
                            label="الوصف المختصر"
                            rows={2}
                            value={photo.description}
                            onChange={(v) => updatePhoto({ description: v })}
                          />
                        </div>
                      );
                    })}
                  </div>
                </AdminSectionCard>

                <AdminSectionCard
                  title="إعدادات صفحة من نحن والإدارة والأسطول"
                  description="تعديل كلمة وصورة الإدارة، والبانر الرسمي، وصور الأسطول والمعدات."
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="الشارة العلوية"
                      value={content.aboutSection.badge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          aboutSection: { ...p.aboutSection, badge: v },
                        }))
                      }
                    />
                    <TextField
                      label="بداية العنوان"
                      value={content.aboutSection.headingPrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          aboutSection: { ...p.aboutSection, headingPrefix: v },
                        }))
                      }
                    />
                    <TextField
                      label="الكلمة المميزة"
                      value={content.aboutSection.headingHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          aboutSection: { ...p.aboutSection, headingHighlight: v },
                        }))
                      }
                    />
                  </div>

                  <TextAreaField
                    label="المقدمة التعريفية"
                    rows={2}
                    value={content.aboutSection.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        aboutSection: { ...p.aboutSection, subtitle: v },
                      }))
                    }
                  />

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <ImageField
                      label="صورة الإدارة / واجهة من نحن"
                      value={content.aboutSection.directorImage}
                      defaultValue={DEFAULT_SITE_CONTENT.aboutSection.directorImage}
                      aspectClass="aspect-[4/3] max-w-[340px]"
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          aboutSection: { ...p.aboutSection, directorImage: v },
                        }))
                      }
                    />
                    <div className="space-y-3">
                      <TextField
                        label="عنوان كلمة الإدارة"
                        value={content.aboutSection.directorTitle}
                        onChange={(v) =>
                          setContent((p) => ({
                            ...p,
                            aboutSection: { ...p.aboutSection, directorTitle: v },
                          }))
                        }
                      />
                      <TextField
                        label="اسم الإدارة / المدير"
                        value={content.aboutSection.directorName}
                        onChange={(v) =>
                          setContent((p) => ({
                            ...p,
                            aboutSection: { ...p.aboutSection, directorName: v },
                          }))
                        }
                      />
                      <TextAreaField
                        label="نص كلمة الإدارة"
                        rows={4}
                        value={content.aboutSection.directorMessage}
                        onChange={(v) =>
                          setContent((p) => ({
                            ...p,
                            aboutSection: { ...p.aboutSection, directorMessage: v },
                          }))
                        }
                      />
                    </div>
                  </div>

                  <ImageField
                    label="الصورة الترويجية الرسمية (Banner)"
                    value={content.aboutSection.bannerImage}
                    defaultValue={DEFAULT_SITE_CONTENT.aboutSection.bannerImage}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        aboutSection: { ...p.aboutSection, bannerImage: v },
                      }))
                    }
                  />

                  <StringListEditor
                    label="القطاعات التي تخدمها الشركة"
                    items={content.aboutSection.sectors}
                    addButtonLabel="إضافة قطاع"
                    onChange={(next) =>
                      setContent((p) => ({
                        ...p,
                        aboutSection: { ...p.aboutSection, sectors: next },
                      }))
                    }
                  />
                </AdminSectionCard>
              </>
            )}

            {/* TAB 6: HOW IT WORKS & WHY US */}
            {activeTab === 'steps-why' && (
              <>
                <AdminSectionCard title="خطوات العمل">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="الشارة العلوية"
                      value={content.howItWorksSection.badge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          howItWorksSection: { ...p.howItWorksSection, badge: v },
                        }))
                      }
                    />
                    <TextField
                      label="بداية العنوان"
                      value={content.howItWorksSection.headingPrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          howItWorksSection: {
                            ...p.howItWorksSection,
                            headingPrefix: v,
                          },
                        }))
                      }
                    />
                    <TextField
                      label="الكلمات المميزة"
                      value={content.howItWorksSection.headingHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          howItWorksSection: {
                            ...p.howItWorksSection,
                            headingHighlight: v,
                          },
                        }))
                      }
                    />
                  </div>
                  <TextAreaField
                    label="الوصف الفرعي"
                    rows={2}
                    value={content.howItWorksSection.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        howItWorksSection: { ...p.howItWorksSection, subtitle: v },
                      }))
                    }
                  />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {content.howItWorksSection.items.map((step, idx) => (
                      <div
                        key={step.id}
                        className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                      >
                        <div className="grid grid-cols-2 gap-2">
                          <TextField
                            label="الرقم"
                            value={step.number}
                            onChange={(v) =>
                              setContent((p) => ({
                                ...p,
                                howItWorksSection: {
                                  ...p.howItWorksSection,
                                  items: p.howItWorksSection.items.map((s, i) =>
                                    i === idx ? { ...s, number: v } : s
                                  ),
                                },
                              }))
                            }
                          />
                          <SelectField
                            label="الأيقونة"
                            value={step.iconName}
                            onChange={(v) =>
                              setContent((p) => ({
                                ...p,
                                howItWorksSection: {
                                  ...p.howItWorksSection,
                                  items: p.howItWorksSection.items.map((s, i) =>
                                    i === idx
                                      ? { ...s, iconName: v as StepIconName }
                                      : s
                                  ),
                                },
                              }))
                            }
                            options={[
                              { value: 'message', label: 'تواصل / رسالة' },
                              { value: 'truck', label: 'سيارة الفريق' },
                              { value: 'check', label: 'اكتمال النظافة' },
                            ]}
                          />
                        </div>
                        <TextField
                          label="عنوان الخطوة"
                          value={step.title}
                          onChange={(v) =>
                            setContent((p) => ({
                              ...p,
                              howItWorksSection: {
                                ...p.howItWorksSection,
                                items: p.howItWorksSection.items.map((s, i) =>
                                  i === idx ? { ...s, title: v } : s
                                ),
                              },
                            }))
                          }
                        />
                        <TextAreaField
                          label="وصف الخطوة"
                          rows={3}
                          value={step.description}
                          onChange={(v) =>
                            setContent((p) => ({
                              ...p,
                              howItWorksSection: {
                                ...p.howItWorksSection,
                                items: p.howItWorksSection.items.map((s, i) =>
                                  i === idx ? { ...s, description: v } : s
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>
                </AdminSectionCard>

                <AdminSectionCard
                  title="قسم لماذا تختار سما بغداد"
                  action={
                    <button
                      type="button"
                      onClick={addWhyFeature}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0EA5E9] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0284C7]"
                    >
                      <Plus className="h-4 w-4" />
                      <span>إضافة ميزة</span>
                    </button>
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="الشارة"
                      value={content.whyUsSection.badge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          whyUsSection: { ...p.whyUsSection, badge: v },
                        }))
                      }
                    />
                    <TextField
                      label="بداية العنوان"
                      value={content.whyUsSection.headingPrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          whyUsSection: { ...p.whyUsSection, headingPrefix: v },
                        }))
                      }
                    />
                    <TextField
                      label="الاسم المميز"
                      value={content.whyUsSection.headingHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          whyUsSection: { ...p.whyUsSection, headingHighlight: v },
                        }))
                      }
                    />
                  </div>
                  <TextAreaField
                    label="النص التعريفي"
                    rows={2}
                    value={content.whyUsSection.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        whyUsSection: { ...p.whyUsSection, subtitle: v },
                      }))
                    }
                  />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {content.whyUsSection.items.map((feat, idx) => (
                      <div
                        key={feat.id}
                        className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-sky-700">
                            ميزة #{idx + 1}
                          </span>
                          <button
                            type="button"
                            disabled={content.whyUsSection.items.length <= 1}
                            onClick={() =>
                              setContent((p) => ({
                                ...p,
                                whyUsSection: {
                                  ...p.whyUsSection,
                                  items: p.whyUsSection.items.filter((_, i) => i !== idx),
                                },
                              }))
                            }
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 disabled:opacity-40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <TextField
                            label="العنوان"
                            value={feat.title}
                            onChange={(v) =>
                              setContent((p) => ({
                                ...p,
                                whyUsSection: {
                                  ...p.whyUsSection,
                                  items: p.whyUsSection.items.map((f, i) =>
                                    i === idx ? { ...f, title: v } : f
                                  ),
                                },
                              }))
                            }
                          />
                          <TextField
                            label="الوسم (Metric)"
                            value={feat.metric}
                            onChange={(v) =>
                              setContent((p) => ({
                                ...p,
                                whyUsSection: {
                                  ...p.whyUsSection,
                                  items: p.whyUsSection.items.map((f, i) =>
                                    i === idx ? { ...f, metric: v } : f
                                  ),
                                },
                              }))
                            }
                          />
                        </div>

                        <SelectField
                          label="الأيقونة"
                          value={feat.iconName}
                          onChange={(v) =>
                            setContent((p) => ({
                              ...p,
                              whyUsSection: {
                                ...p.whyUsSection,
                                items: p.whyUsSection.items.map((f, i) =>
                                  i === idx ? { ...f, iconName: v as WhyUsIconName } : f
                                ),
                              },
                            }))
                          }
                          options={[
                            { value: 'cpu', label: 'معدات حديثة' },
                            { value: 'shield', label: 'أمانة وثقة' },
                            { value: 'zap', label: 'سرعة الإنجاز' },
                            { value: 'award', label: 'ضمان الرضا' },
                          ]}
                        />

                        <TextAreaField
                          label="الوصف"
                          rows={2}
                          value={feat.description}
                          onChange={(v) =>
                            setContent((p) => ({
                              ...p,
                              whyUsSection: {
                                ...p.whyUsSection,
                                items: p.whyUsSection.items.map((f, i) =>
                                  i === idx ? { ...f, description: v } : f
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
                    <h3 className="text-sm font-extrabold text-emerald-900">
                      الشريط السفلي للمنظفات الآمنة
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <TextField
                        label="العنوان"
                        value={content.whyUsSection.ecoTitle}
                        onChange={(v) =>
                          setContent((p) => ({
                            ...p,
                            whyUsSection: { ...p.whyUsSection, ecoTitle: v },
                          }))
                        }
                      />
                      <TextField
                        label="نص الزر"
                        value={content.whyUsSection.ecoButtonText}
                        onChange={(v) =>
                          setContent((p) => ({
                            ...p,
                            whyUsSection: { ...p.whyUsSection, ecoButtonText: v },
                          }))
                        }
                      />
                    </div>
                    <TextAreaField
                      label="الوصف"
                      rows={2}
                      value={content.whyUsSection.ecoDescription}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          whyUsSection: { ...p.whyUsSection, ecoDescription: v },
                        }))
                      }
                    />
                  </div>
                </AdminSectionCard>
              </>
            )}

            {/* TAB 6: TESTIMONIALS */}
            {activeTab === 'testimonials' && (
              <>
                <AdminSectionCard title="ترويسة قسم آراء العملاء">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <TextField
                      label="الشارة"
                      value={content.testimonialsSection.badge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          testimonialsSection: { ...p.testimonialsSection, badge: v },
                        }))
                      }
                    />
                    <TextField
                      label="بداية العنوان"
                      value={content.testimonialsSection.headingPrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          testimonialsSection: {
                            ...p.testimonialsSection,
                            headingPrefix: v,
                          },
                        }))
                      }
                    />
                    <TextField
                      label="الكلمات المميزة"
                      value={content.testimonialsSection.headingHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          testimonialsSection: {
                            ...p.testimonialsSection,
                            headingHighlight: v,
                          },
                        }))
                      }
                    />
                    <TextField
                      label="نهاية العنوان"
                      value={content.testimonialsSection.headingSuffix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          testimonialsSection: {
                            ...p.testimonialsSection,
                            headingSuffix: v,
                          },
                        }))
                      }
                    />
                  </div>
                  <TextAreaField
                    label="النص الفرعي"
                    rows={2}
                    value={content.testimonialsSection.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        testimonialsSection: { ...p.testimonialsSection, subtitle: v },
                      }))
                    }
                  />
                </AdminSectionCard>

                <AdminSectionCard
                  title={`تقييمات العملاء (${content.testimonialsSection.items.length})`}
                  description="أضف تقييمات جديدة أو عدّل الأسماء والمناطق والتعليقات."
                  action={
                    <button
                      type="button"
                      onClick={addTestimonial}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0EA5E9] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0284C7]"
                    >
                      <Plus className="h-4 w-4" />
                      <span>إضافة رأي عميل</span>
                    </button>
                  }
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {content.testimonialsSection.items.map((review, idx) => {
                      const updateRev = (patch: Partial<TestimonialItem>) => {
                        setContent((p) => ({
                          ...p,
                          testimonialsSection: {
                            ...p.testimonialsSection,
                            items: p.testimonialsSection.items.map((r, i) =>
                              i === idx ? { ...r, ...patch } : r
                            ),
                          },
                        }));
                      };

                      return (
                        <div
                          key={review.id}
                          className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-sky-700">
                              تقييم #{idx + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setContent((p) => ({
                                  ...p,
                                  testimonialsSection: {
                                    ...p.testimonialsSection,
                                    items: p.testimonialsSection.items.filter(
                                      (_, i) => i !== idx
                                    ),
                                  },
                                }))
                              }
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div className="col-span-2">
                              <TextField
                                label="اسم العميل"
                                value={review.name}
                                onChange={(v) => updateRev({ name: v })}
                              />
                            </div>
                            <TextField
                              label="الأحرف"
                              value={review.initials}
                              onChange={(v) => updateRev({ initials: v })}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <TextField
                              label="المنطقة"
                              value={review.area}
                              onChange={(v) => updateRev({ area: v })}
                            />
                            <SelectField
                              label="الخدمة المرتبطة"
                              value={review.service}
                              onChange={(v) => updateRev({ service: v })}
                              options={Array.from(
                                new Set([
                                  ...content.servicesSection.items.map((s) => s.title),
                                  review.service,
                                ])
                              )
                                .filter(Boolean)
                                .map((title) => ({ value: title, label: title }))}
                            />
                          </div>

                          <div>
                            <span className="mb-1.5 block text-xs font-extrabold text-slate-700">
                              التقييم بالنجوم
                            </span>
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((starVal) => (
                                <button
                                  key={starVal}
                                  type="button"
                                  onClick={() => updateRev({ rating: starVal })}
                                  className="cursor-pointer rounded-lg p-1 hover:bg-amber-50"
                                  aria-label={`${starVal} نجوم`}
                                >
                                  <Star
                                    className={`h-5 w-5 ${
                                      starVal <= review.rating
                                        ? 'fill-amber-400 text-amber-400'
                                        : 'text-slate-300'
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>

                          <TextAreaField
                            label="نص التعليق"
                            rows={3}
                            value={review.comment}
                            onChange={(v) => updateRev({ comment: v })}
                          />
                        </div>
                      );
                    })}
                  </div>
                </AdminSectionCard>
              </>
            )}

            {/* TAB 7: BOOKING & BACKUP */}
            {activeTab === 'booking-backup' && (
              <>
                <AdminSectionCard title="نصوص قسم الحجز والتواصل">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="الشارة"
                      value={content.bookingSection.badge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          bookingSection: { ...p.bookingSection, badge: v },
                        }))
                      }
                    />
                    <TextField
                      label="بداية العنوان"
                      value={content.bookingSection.headingPrefix}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          bookingSection: { ...p.bookingSection, headingPrefix: v },
                        }))
                      }
                    />
                    <TextField
                      label="الجزء المميز"
                      value={content.bookingSection.headingHighlight}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          bookingSection: {
                            ...p.bookingSection,
                            headingHighlight: v,
                          },
                        }))
                      }
                    />
                  </div>
                  <TextAreaField
                    label="الوصف التوضيحي"
                    rows={2}
                    value={content.bookingSection.subtitle}
                    onChange={(v) =>
                      setContent((p) => ({
                        ...p,
                        bookingSection: { ...p.bookingSection, subtitle: v },
                      }))
                    }
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="عنوان نموذج الحجز"
                      value={content.bookingSection.formTitle}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          bookingSection: { ...p.bookingSection, formTitle: v },
                        }))
                      }
                    />
                    <TextField
                      label="وصف نموذج الحجز"
                      value={content.bookingSection.formSubtitle}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          bookingSection: { ...p.bookingSection, formSubtitle: v },
                        }))
                      }
                    />
                    <TextField
                      label="نص زر إرسال النموذج"
                      value={content.bookingSection.submitButtonText}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          bookingSection: {
                            ...p.bookingSection,
                            submitButtonText: v,
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <TextField
                      label="شارة بطاقة التواصل"
                      value={content.bookingSection.contactBadge}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          bookingSection: { ...p.bookingSection, contactBadge: v },
                        }))
                      }
                    />
                    <TextField
                      label="عنوان بطاقة التواصل"
                      value={content.bookingSection.contactTitle}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          bookingSection: { ...p.bookingSection, contactTitle: v },
                        }))
                      }
                    />
                    <TextField
                      label="وصف بطاقة التواصل"
                      value={content.bookingSection.contactSubtitle}
                      onChange={(v) =>
                        setContent((p) => ({
                          ...p,
                          bookingSection: {
                            ...p.bookingSection,
                            contactSubtitle: v,
                          },
                        }))
                      }
                    />
                  </div>
                </AdminSectionCard>

                <AdminSectionCard
                  title="النسخ الاحتياطي واستعادة الإعدادات"
                  description="يمكنك تنزيل نسخة احتياطية من جميع تعديلاتك وصورك كملف JSON أو استعادتها على جهاز آخر."
                >
                  {/* Storage usage bar */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-700">
                      <span>مساحة التخزين المستخدمة في المتصفح</span>
                      <span>
                        {formatBytesArabic(storageSizeBytes)} ({storagePercent}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full transition-all ${
                          storagePercent > 80 ? 'bg-amber-500' : 'bg-[#0EA5E9]'
                        }`}
                        style={{ width: `${Math.max(4, storagePercent)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0EA5E9] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs hover:bg-[#0284C7]"
                    >
                      <Download className="h-4 w-4" />
                      <span>تصدير نسخة احتياطية (JSON)</span>
                    </button>

                    <input
                      ref={importInputRef}
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportFile}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={() => importInputRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-extrabold text-sky-700 hover:bg-sky-100"
                    >
                      <Upload className="h-4 w-4" />
                      <span>استيراد نسخة (JSON)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmResetOpen(true)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-extrabold text-rose-700 hover:bg-rose-100"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>استعادة المحتوى الافتراضي</span>
                    </button>
                  </div>
                </AdminSectionCard>
              </>
            )}
          </main>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-black text-slate-900">
              تأكيد استعادة المحتوى الافتراضي
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              سيتم مسح جميع التعديلات والصور المرفوعة محلياً والعودة إلى النصوص والصور
              الأصلية للموقع. هل أنت متأكد؟
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="cursor-pointer rounded-xl bg-rose-600 px-4 py-2 text-sm font-extrabold text-white hover:bg-rose-700"
              >
                نعم، استعادة الافتراضي
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
