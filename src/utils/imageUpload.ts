export interface ProcessedImageResult {
  dataUrl: string;
  sizeBytes: number;
  width: number;
  height: number;
}

/**
 * Compresses and resizes a user-selected image file in-browser using Canvas
 * so high-resolution photos fit cleanly in localStorage while staying sharp.
 */
export async function processUploadedImageFile(
  file: File,
  maxDimension = 1400,
  quality = 0.84
): Promise<ProcessedImageResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('يرجى اختيار ملف صورة صالح (JPG, PNG, WebP)');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error('تعذر تحميل الصورة للمعالجة'));
    element.src = rawDataUrl;
  });

  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
  const targetWidth = Math.max(1, Math.round(img.width * scale));
  const targetHeight = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('المتصفح لا يدعم معالجة الصور');
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  // Preserve transparency for PNG logos if the file is PNG and reasonably small; otherwise use JPEG/WebP
  const prefersAlpha = file.type === 'image/png' || file.type === 'image/webp';
  const outputMime = prefersAlpha ? 'image/webp' : 'image/jpeg';
  let outputDataUrl = canvas.toDataURL(outputMime, quality);

  // Fallback to JPEG if browser returns PNG for unsupported WebP canvas encoding
  if (outputMime === 'image/webp' && !outputDataUrl.startsWith('data:image/webp')) {
    outputDataUrl = canvas.toDataURL('image/png');
  }

  const sizeBytes = Math.round((outputDataUrl.length * 3) / 4);
  return {
    dataUrl: outputDataUrl,
    sizeBytes,
    width: targetWidth,
    height: targetHeight,
  };
}

export function formatBytesArabic(bytes: number): string {
  if (bytes < 1024) return `${bytes} بايت`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} ك.ب`;
  return `${(kb / 1024).toFixed(2)} م.ب`;
}
