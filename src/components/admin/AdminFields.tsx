import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export const AdminSectionCard: React.FC<{
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, description, action, children }) => (
  <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-7">
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
      <div>
        <h2 className="text-lg font-black text-slate-900 sm:text-xl">{title}</h2>
        {description && (
          <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
    <div className="space-y-5">{children}</div>
  </div>
);

export const TextField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  dir?: 'rtl' | 'ltr';
  hint?: string;
}> = ({ label, value, onChange, placeholder, dir = 'rtl', hint }) => (
  <div>
    <label className="mb-1.5 block text-xs font-extrabold text-slate-700 sm:text-sm">
      {label}
    </label>
    <input
      type="text"
      dir={dir}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-3 focus:ring-sky-100 ${
        dir === 'ltr' ? 'text-left' : 'text-right'
      }`}
    />
    {hint && <p className="mt-1 text-[11px] text-slate-500">{hint}</p>}
  </div>
);

export const TextAreaField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
}> = ({ label, value, onChange, rows = 3, placeholder }) => (
  <div>
    <label className="mb-1.5 block text-xs font-extrabold text-slate-700 sm:text-sm">
      {label}
    </label>
    <textarea
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-3 focus:ring-sky-100"
    />
  </div>
);

export const SelectField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}> = ({ label, value, onChange, options }) => (
  <div>
    <label className="mb-1.5 block text-xs font-extrabold text-slate-700 sm:text-sm">
      {label}
    </label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-3 focus:ring-sky-100"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

export const StringListEditor: React.FC<{
  label: string;
  items: string[];
  onChange: (nextItems: string[]) => void;
  addButtonLabel?: string;
  itemPlaceholder?: string;
}> = ({
  label,
  items,
  onChange,
  addButtonLabel = 'إضافة عنصر',
  itemPlaceholder = 'اكتب النص هنا...',
}) => {
  const handleUpdate = (idx: number, val: string) => {
    const next = [...items];
    next[idx] = val;
    onChange(next);
  };

  const handleRemove = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const handleAdd = () => {
    onChange([...items, '']);
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-slate-700 sm:text-sm">
          {label}
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 ring-1 ring-sky-200 transition-colors hover:bg-sky-100"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{addButtonLabel}</span>
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => handleUpdate(idx, e.target.value)}
              placeholder={itemPlaceholder}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm font-medium text-slate-900 outline-none focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
            />
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              aria-label="حذف"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 transition-colors hover:bg-rose-100"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
