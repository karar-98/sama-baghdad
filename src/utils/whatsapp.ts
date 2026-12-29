import { DEFAULT_SITE_CONTENT } from '../data/siteData';

export interface BookingPayload {
  name: string;
  phone: string;
  area: string;
  service: string;
  preferredTime: string;
  notes?: string;
}

export function buildWhatsAppUrl(
  message: string,
  whatsappNumber = DEFAULT_SITE_CONTENT.brand.whatsappNumber
): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '') || DEFAULT_SITE_CONTENT.brand.whatsappNumber;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export function buildGeneralWhatsAppMessage(companyName = DEFAULT_SITE_CONTENT.brand.name): string {
  return [
    `السلام عليكم شركة ${companyName} للتنظيف 🌿`,
    'أرغب بالاستفسار وحجز موعد لخدمة التنظيف.',
    'يرجى تزويدي بالتفاصيل والمواعيد المتاحة، شكراً لكم.',
  ].join('\n');
}

export function buildServiceWhatsAppMessage(
  serviceTitle: string,
  companyName = DEFAULT_SITE_CONTENT.brand.name
): string {
  return [
    `السلام عليكم شركة ${companyName} للتنظيف ✨`,
    `أرغب بطلب خدمة: *${serviceTitle}*`,
    'أرجو التواصل معي لتحديد الموعد المناسب.',
  ].join('\n');
}

export function buildBookingWhatsAppMessage(
  data: BookingPayload,
  companyName = DEFAULT_SITE_CONTENT.brand.name
): string {
  const lines = [
    `السلام عليكم شركة ${companyName} للتنظيف 🧼✨`,
    'لدي طلب حجز جديد عبر الموقع الإلكتروني:',
    '━━━━━━━━━━━━━━',
    `👤 *الاسم:* ${data.name.trim()}`,
    `📱 *رقم الهاتف:* ${data.phone.trim()}`,
    `📍 *المنطقة / العنوان:* ${data.area.trim()}`,
    `🧹 *الخدمة المطلوبة:* ${data.service.trim()}`,
    `🕒 *الوقت المفضل:* ${data.preferredTime.trim()}`,
  ];

  if (data.notes && data.notes.trim().length > 0) {
    lines.push(`📝 *ملاحظات إضافية:* ${data.notes.trim()}`);
  }

  lines.push('━━━━━━━━━━━━━━', 'يرجى تأكيد الموعد، شكراً جزيلاً لكم.');
  return lines.join('\n');
}
