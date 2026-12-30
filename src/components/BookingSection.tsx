import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { buildBookingWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { RevealOnScroll } from './RevealOnScroll';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  focusTrigger: number;
}

interface FormErrors {
  name?: string;
  phone?: string;
  area?: string;
  customArea?: string;
  service?: string;
  preferredTime?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedService,
  onServiceChange,
  focusTrigger,
}) => {
  const {
    content: { brand, servicesSection, bookingSection },
  } = useSiteContent();

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(brand.baghdadAreas[0] ?? 'الحولي — مقابل مستشفى الكفيل');
  const [customArea, setCustomArea] = useState('');
  const [preferredTime, setPreferredTime] = useState(brand.preferredTimes[0] ?? '');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [generatedPreview, setGeneratedPreview] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const serviceOptions = useMemo(
    () => [
      ...servicesSection.items.map((s) => s.shortTitle || s.title),
      'تنظيف المجمعات السكنية',
      'باقة تنظيف شاملة للمنزل والزوالي والكنبات',
    ],
    [servicesSection.items]
  );

  useEffect(() => {
    if (!brand.baghdadAreas.includes(area) && brand.baghdadAreas.length > 0) {
      setArea(brand.baghdadAreas[0]);
    }
  }, [area, brand.baghdadAreas]);

  useEffect(() => {
    if (!brand.preferredTimes.includes(preferredTime) && brand.preferredTimes.length > 0) {
      setPreferredTime(brand.preferredTimes[0]);
    }
  }, [preferredTime, brand.preferredTimes]);

  useEffect(() => {
    if (focusTrigger > 0) {
      nameInputRef.current?.focus({ preventScroll: true });
    }
  }, [focusTrigger]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'يرجى كتابة الاسم الكريم';
    }

    const normalizedDigits = phone.replace(/[\s\-()]/g, '');
    if (!normalizedDigits || !/^[+\d]{8,15}$/.test(normalizedDigits)) {
      nextErrors.phone = 'يرجى إدخال رقم هاتف عراقي صحيح (مثال: 07718444470)';
    }

    if (!area.trim()) {
      nextErrors.area = 'يرجى اختيار المنطقة أو الحي';
    }

    if (area === 'منطقة أخرى' && !customArea.trim()) {
      nextErrors.customArea = 'يرجى كتابة اسم المنطقة أو الحي';
    }

    if (!selectedService.trim()) {
      nextErrors.service = 'يرجى اختيار نوع الخدمة المطلوبة';
    }

    if (!preferredTime.trim()) {
      nextErrors.preferredTime = 'يرجى اختيار الوقت المفضل للزيارة';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const finalArea =
      area === 'منطقة أخرى' ? customArea.trim() : area.trim();

    const message = buildBookingWhatsAppMessage(
      {
        name,
        phone,
        area: finalArea,
        service: selectedService,
        preferredTime,
        notes,
      },
      brand.name
    );

    const whatsappUrl = buildWhatsAppUrl(message, brand.whatsappNumber);
    setGeneratedPreview({ message, url: whatsappUrl });
    setCopied(false);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!generatedPreview) return;
    try {
      await navigator.clipboard.writeText(generatedPreview.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-extrabold text-emerald-700 sm:text-sm">
            <Sparkles className="h-4 w-4" />
            <span>{bookingSection.badge}</span>
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            {bookingSection.headingPrefix}{' '}
            <span className="text-[#0EA5E9]">{bookingSection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {bookingSection.subtitle}
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Booking Form Card */}
          <RevealOnScroll className="lg:col-span-7">
            <div
              id="booking"
              className="rounded-[1.75rem] border border-sky-100 bg-white p-5 shadow-xl shadow-sky-950/5 sm:rounded-[2rem] sm:p-8 lg:p-9"
            >
              <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                    {bookingSection.formTitle}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {bookingSection.formSubtitle}
                  </p>
                </div>
                <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 sm:flex">
                  <WhatsAppIcon className="h-6 w-6" />
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-2 block text-sm font-bold text-slate-800"
                    >
                      الاسم الكامل <span className="text-rose-500">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="مثال: أحمد العبيدي"
                      className={`w-full rounded-2xl border bg-slate-50/70 px-4 py-3.5 text-base font-medium text-slate-900 outline-none transition-all sm:text-sm placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        errors.name
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                          : 'border-slate-200 focus:border-sky-400 focus:ring-sky-100'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-bold text-rose-600">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-2 block text-sm font-bold text-slate-800"
                    >
                      رقم الهاتف (واتساب / اتصال) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="07718444470"
                      className={`w-full rounded-2xl border bg-slate-50/70 px-4 py-3.5 text-right text-base font-medium text-slate-900 outline-none transition-all sm:text-sm placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        errors.phone
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                          : 'border-slate-200 focus:border-sky-400 focus:ring-sky-100'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-bold text-rose-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Area */}
                  <div>
                    <label
                      htmlFor="booking-area"
                      className="mb-2 block text-sm font-bold text-slate-800"
                    >
                      المنطقة / الحي <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="booking-area"
                      value={area}
                      onChange={(e) => {
                        setArea(e.target.value);
                        if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }));
                      }}
                      className="w-full cursor-pointer rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base font-medium text-slate-900 outline-none transition-all sm:text-sm focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
                    >
                      {brand.baghdadAreas.map((baghdadArea) => (
                        <option key={baghdadArea} value={baghdadArea}>
                          {baghdadArea}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Time */}
                  <div>
                    <label
                      htmlFor="booking-time"
                      className="mb-2 block text-sm font-bold text-slate-800"
                    >
                      الوقت المفضل <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="booking-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full cursor-pointer rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base font-medium text-slate-900 outline-none transition-all sm:text-sm focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
                    >
                      {brand.preferredTimes.map((timeOption) => (
                        <option key={timeOption} value={timeOption}>
                          {timeOption}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {area === 'منطقة أخرى' && (
                  <div>
                    <label
                      htmlFor="booking-custom-area"
                      className="mb-2 block text-sm font-bold text-slate-800"
                    >
                      اكتب اسم منطقتك أو عنوانك <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="booking-custom-area"
                      type="text"
                      value={customArea}
                      onChange={(e) => {
                        setCustomArea(e.target.value);
                        if (errors.customArea) {
                          setErrors((prev) => ({ ...prev, customArea: undefined }));
                        }
                      }}
                      placeholder="مثال: حي الغدير، طريق طويريج..."
                      className={`w-full rounded-2xl border bg-slate-50/70 px-4 py-3.5 text-base font-medium text-slate-900 outline-none transition-all sm:text-sm placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        errors.customArea
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                          : 'border-slate-200 focus:border-sky-400 focus:ring-sky-100'
                      }`}
                    />
                    {errors.customArea && (
                      <p className="mt-1.5 text-xs font-bold text-rose-600">
                        {errors.customArea}
                      </p>
                    )}
                  </div>
                )}

                {/* Required Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="mb-2 block text-sm font-bold text-slate-800"
                  >
                    نوع الخدمة المطلوبة <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="booking-service"
                    value={selectedService}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="w-full cursor-pointer rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base font-medium text-slate-900 outline-none transition-all sm:text-sm focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional Notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="mb-2 block text-sm font-bold text-slate-800"
                  >
                    تفاصيل إضافية (اختياري)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثال: عدد الزوالي أو الكنبات، أو وجود بقع معينة تحتاج عناية خاصة..."
                    className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base font-medium text-slate-900 outline-none transition-all sm:text-sm placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-[#059669] px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] hover:shadow-xl hover:shadow-emerald-600/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>{bookingSection.submitButtonText}</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>

              {generatedPreview && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-800">
                      <Check className="h-5 w-5 text-emerald-600" />
                      <span>تم تجهيز رسالة الطلب بنجاح!</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span>تم النسخ</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>نسخ النص</span>
                          </>
                        )}
                      </button>

                      <a
                        href={generatedPreview.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#059669] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#047857]"
                      >
                        <span>فتح واتساب</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-emerald-100 bg-white/90 p-3.5 font-sans text-xs leading-relaxed text-slate-700">
                    {generatedPreview.message}
                  </pre>
                </div>
              )}
            </div>
          </RevealOnScroll>

          {/* Contact Info & Coverage Card */}
          <RevealOnScroll delayMs={120} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 p-5 text-white shadow-2xl shadow-sky-950/20 sm:rounded-[2rem] sm:p-8 lg:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-sky-500/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-sky-300 ring-1 ring-white/15">
                  <span>{bookingSection.contactBadge}</span>
                </span>

                <h3 className="mt-4 text-2xl font-black text-white">
                  {bookingSection.contactTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {bookingSection.contactSubtitle}
                </p>

                <div className="mt-7 space-y-4">
                  <a
                    href={`tel:${brand.phoneHref}`}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-sky-400/40 hover:bg-white/10"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white shadow-lg shadow-sky-500/30">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-sky-200">
                        الاتصال الهاتفي المباشر
                      </p>
                      <p dir="ltr" className="mt-0.5 text-base font-black tracking-wide text-white sm:text-lg">
                        {brand.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-sky-200">ساعات العمل</p>
                      <p className="mt-0.5 text-sm font-bold text-white">
                        {brand.workingHours}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {brand.workingDays}
                      </p>
                    </div>
                  </div>

                  {/* Company Addresses Box */}
                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/30">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <p className="text-xs font-medium text-sky-200">فروع وعناوين الشركة</p>
                      <p className="break-words text-sm font-extrabold leading-relaxed text-white">
                        <span className="text-sky-300">الموقع الأول:</span> {brand.address}
                      </p>
                      {brand.secondaryAddress && (
                        <p className="break-words text-sm font-extrabold leading-relaxed text-white">
                          <span className="text-emerald-300">الموقع الثاني:</span>{' '}
                          {brand.secondaryAddress}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/30">
                        <Sparkles className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-sky-200">نطاق الخدمة</p>
                        <p className="text-sm font-bold text-white">
                          {brand.coverageSummary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {brand.baghdadAreas
                        .filter((item) => item !== 'منطقة أخرى')
                        .slice(0, 12)
                        .map((district) => (
                          <span
                            key={district}
                            className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-sky-100"
                          >
                            {district}
                          </span>
                        ))}
                      <span className="rounded-lg bg-sky-500/25 px-2.5 py-1 text-[11px] font-bold text-sky-200">
                        + جميع المناطق الأخرى
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
