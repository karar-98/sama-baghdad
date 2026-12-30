import React from 'react';
import { useSiteContent } from '../context/SiteContentContext';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  className = '',
  showSubtitle = true,
}) => {
  const {
    content: { brand },
  } = useSiteContent();

  const isDarkSurface = variant === 'dark';
  const nameWords = brand.name.trim().split(/\s+/);
  const firstWord = nameWords[0] ?? brand.name;
  const restWords = nameWords.slice(1).join(' ');

  return (
    <div className={`inline-flex max-w-full min-w-0 items-center gap-2 select-none sm:gap-2.5 lg:gap-3 ${className}`}>
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11 sm:rounded-2xl lg:h-12 lg:w-12 ${
          isDarkSurface
            ? 'bg-sky-500/15 ring-1 ring-sky-400/30'
            : 'bg-gradient-to-br from-sky-50 to-sky-100/80 ring-1 ring-sky-200/80 shadow-sm shadow-sky-100'
        }`}
      >
        {brand.logoMode === 'custom' && brand.customLogoUrl ? (
          <img
            src={brand.customLogoUrl}
            alt={`شعار ${brand.name}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 64 64"
            className="h-8 w-8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="samaSkyGrad"
                x1="10"
                y1="8"
                x2="54"
                y2="56"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#0EA5E9" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
              <linearGradient
                id="samaMintGrad"
                x1="16"
                y1="36"
                x2="52"
                y2="54"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>

            <path
              d="M22 14.5C22 13.67 22.67 13 23.5 13H29.5C30.33 13 31 13.67 31 14.5V40H22V14.5Z"
              fill="url(#samaSkyGrad)"
            />
            <path
              d="M24.5 18H27.5M24.5 22.5H27.5M24.5 27H27.5M24.5 31.5H27.5"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.88"
            />
            <path
              d="M33 20.5C33 19.67 33.67 19 34.5 19H39.5C40.33 19 41 19.67 41 20.5V40H33V20.5Z"
              fill="url(#samaSkyGrad)"
              opacity="0.92"
            />
            <path
              d="M35.5 23.5H38M35.5 28H38M35.5 32.5H38"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M15 28C11.5 36.5 16.5 46.5 28.5 48.5C35.5 49.7 42.8 48.2 49 44.5"
              stroke="url(#samaMintGrad)"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M47 21L41.5 38.5"
              stroke={isDarkSurface ? '#7DD3FC' : '#0284C7'}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M38.2 38.2L44.8 40.2L46.4 48.2C43.2 49.1 39.2 48.8 36 47.4L38.2 38.2Z"
              fill="#0EA5E9"
            />
            <path
              d="M15.5 18L16.7 21L19.7 22.2L16.7 23.4L15.5 26.4L14.3 23.4L11.3 22.2L14.3 21L15.5 18Z"
              fill="#FBBF24"
            />
            <path
              d="M47.5 11.5L48.4 13.7L50.6 14.6L48.4 15.5L47.5 17.7L46.6 15.5L44.4 14.6L46.6 13.7L47.5 11.5Z"
              fill="#38BDF8"
            />
            <circle cx="52" cy="27" r="1.8" fill="#10B981" />
          </svg>
        )}
      </div>

      <div className="flex min-w-0 flex-col leading-tight">
        <span
          className={`whitespace-nowrap text-base font-extrabold tracking-tight sm:text-lg lg:text-xl ${
            isDarkSurface ? 'text-white' : 'text-slate-900'
          }`}
        >
          {firstWord}{' '}
          {restWords && <span className="text-sky-500">{restWords}</span>}
        </span>
        {showSubtitle && brand.subtitle && (
          <span
            className={`truncate text-[10px] font-medium sm:text-[11px] ${
              isDarkSurface ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {brand.subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
