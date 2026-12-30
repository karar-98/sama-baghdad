import React from 'react';
import { ArrowLeft, Building2, Camera, Images } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { RevealOnScroll } from './RevealOnScroll';

interface GalleryPreviewProps {
  onOpenGallery: () => void;
  onOpenAbout: () => void;
}

export const GalleryPreview: React.FC<GalleryPreviewProps> = ({
  onOpenGallery,
  onOpenAbout,
}) => {
  const {
    content: { gallerySection },
  } = useSiteContent();

  // Pick 6 diverse featured photos for the Home preview mosaic
  const previewIds = ['gal-17', 'gal-30', 'gal-56', 'gal-78', 'gal-137', 'gal-94'];
  const featured = previewIds
    .map((id) => gallerySection.items.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const displayItems =
    featured.length >= 6 ? featured : gallerySection.items.slice(0, 6);

  return (
    <section id="gallery-preview" className="bg-slate-50/75 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-extrabold text-sky-600 shadow-xs sm:text-sm">
              <Camera className="h-4 w-4" />
              <span>{gallerySection.badge}</span>
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              {gallerySection.headingPrefix}{' '}
              <span className="text-[#0EA5E9]">{gallerySection.headingHighlight}</span>
            </h2>

            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              {gallerySection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenGallery}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#0EA5E9] px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-sky-500/20 transition-all hover:-translate-y-0.5 hover:bg-[#0284C7]"
            >
              <Images className="h-4 w-4" />
              <span>
                {gallerySection.previewButtonText} ({gallerySection.items.length})
              </span>
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenAbout}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-sky-200 bg-white px-5 py-3.5 text-sm font-extrabold text-sky-700 shadow-xs transition-all hover:bg-sky-50"
            >
              <Building2 className="h-4 w-4" />
              <span>من نحن وأسطولنا</span>
            </button>
          </div>
        </RevealOnScroll>

        {/* 6-card Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayItems.map((item, idx) => (
            <RevealOnScroll key={item.id} delayMs={idx * 70}>
              <button
                type="button"
                onClick={onOpenGallery}
                className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white text-right shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/10"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent"
                  />
                  <div className="absolute bottom-4 right-4 left-4">
                    <h3 className="text-base font-extrabold text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs font-medium text-sky-100">
                      {item.description}
                    </p>
                  </div>
                </div>
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
