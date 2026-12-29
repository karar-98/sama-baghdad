import React, { useRef, useState } from 'react';
import { Image as ImageIcon, RotateCcw, Upload } from 'lucide-react';
import { formatBytesArabic, processUploadedImageFile } from '../../utils/imageUpload';

interface ImageFieldProps {
  label: string;
  value: string;
  defaultValue?: string;
  onChange: (nextValue: string) => void;
  aspectClass?: string;
  hint?: string;
}

export const ImageField: React.FC<ImageFieldProps> = ({
  label,
  value,
  defaultValue,
  onChange,
  aspectClass = 'aspect-[16/10]',
  hint,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMeta, setUploadMeta] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isDataUrl = value.startsWith('data:image/');
  const canReset = Boolean(defaultValue && value !== defaultValue);

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploading(true);
    setError(null);
    setUploadMeta(null);

    try {
      const processed = await processUploadedImageFile(file);
      onChange(processed.dataUrl);
      setUploadMeta(
        `تم تجهيز الصورة (${processed.width}×${processed.height} • ${formatBytesArabic(processed.sizeBytes)})`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء رفع الصورة');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-extrabold text-slate-800">{label}</span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
            isDataUrl
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-sky-100 text-sky-700'
          }`}
        >
          {isDataUrl ? 'صورة مرفوعة من الجهاز' : 'مسار / رابط صورة'}
        </span>
      </div>

      {/* Preview Box */}
      <div
        className={`relative mb-3 w-full overflow-hidden rounded-xl border border-slate-200 bg-white ${aspectClass}`}
      >
        {value ? (
          <img
            src={value}
            alt={label}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
            <ImageIcon className="h-8 w-8" />
            <span className="text-xs font-bold">لا توجد صورة محددة</span>
          </div>
        )}
      </div>

      {/* Upload + Reset Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelected}
          className="hidden"
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0EA5E9] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#0284C7] disabled:opacity-60"
        >
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? 'جاري المعالجة...' : 'رفع صورة من الجهاز'}</span>
        </button>

        {canReset && defaultValue && (
          <button
            type="button"
            onClick={() => {
              onChange(defaultValue);
              setUploadMeta(null);
              setError(null);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>استعادة الافتراضية</span>
          </button>
        )}
      </div>

      {/* URL / Path Direct Input */}
      <div className="mt-3">
        <label className="mb-1 block text-[11px] font-bold text-slate-500">
          أو ضع مسار / رابط الصورة مباشرة:
        </label>
        <input
          type="text"
          dir="ltr"
          value={isDataUrl ? '' : value}
          onChange={(e) => {
            setUploadMeta(null);
            setError(null);
            onChange(e.target.value);
          }}
          placeholder={
            isDataUrl
              ? 'صورة مرفوعة من الجهاز (لصق رابط جديد سيستبدلها)'
              : './images/example.jpg أو https://...'
          }
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-800 outline-none transition-all placeholder:text-right placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
        />
      </div>

      {hint && <p className="mt-2 text-[11px] text-slate-500">{hint}</p>}
      {uploadMeta && (
        <p className="mt-2 text-[11px] font-bold text-emerald-700">{uploadMeta}</p>
      )}
      {error && <p className="mt-2 text-[11px] font-bold text-rose-600">{error}</p>}
    </div>
  );
};
