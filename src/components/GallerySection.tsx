import { useState } from 'react';
import { X, CarFront, ArrowRight } from 'lucide-react';
import { useVelltron } from '../context/VelltronContext';
import { resolveAssetUrl } from '../lib/site-paths';
import type { GallerySectionType, VehicleGalleryItem } from '../lib/catalog-data';

function ResilientVehicleImage({
  src,
  alt,
  title,
  className,
}: {
  src: string;
  alt: string;
  title: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-6 text-center">
        <CarFront className="h-10 w-10 text-[#9a7116]" />
        <span className="mt-2 text-xs font-medium text-slate-600">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={resolveAssetUrl(src)}
      alt={alt}
      title={title}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function GallerySection({
  filterManufacturer,
  gallerySection,
  subcategory,
  maxItems,
  ctaLabel,
}: {
  filterManufacturer?: string;
  gallerySection?: GallerySectionType;
  subcategory?: string;
  maxItems?: number;
  ctaLabel?: string;
}) {
  const { approvedGallery, loadingCatalog, openBookingModal } = useVelltron();
  const [activeItem, setActiveItem] = useState<VehicleGalleryItem | null>(null);

  const filtered = approvedGallery.filter((item) => {
    if (gallerySection && item.gallerySection !== gallerySection) return false;
    if (subcategory && item.subcategory.toLowerCase() !== subcategory.toLowerCase()) return false;
    if (
      filterManufacturer &&
      item.manufacturerName.toLowerCase() !== filterManufacturer.toLowerCase()
    ) {
      return false;
    }
    return true;
  });

  const displayed = maxItems ? filtered.slice(0, maxItems) : filtered;

  if (loadingCatalog && displayed.length === 0) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-72 animate-pulse rounded-xl border border-slate-200 bg-slate-100"
          />
        ))}
      </div>
    );
  }

  if (displayed.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-600">
        No published photographs currently match{' '}
        <span className="font-semibold text-[#0f1115]">
          {filterManufacturer || subcategory || 'this selection'}
        </span>
        . Additional curated entries can be reviewed and published via the Vehicle Gallery Manager.
      </div>
    );
  }

  function handleItemBooking(img: VehicleGalleryItem) {
    const isServicing = img.gallerySection === 'PREMIUM_VEHICLE_SERVICING_CARE';
    const isDetailing =
      img.subcategory.toLowerCase().includes('detailing') ||
      img.subcategory.toLowerCase().includes('polishing') ||
      img.subcategory.toLowerCase().includes('cleaning');
    openBookingModal({
      mode: isDetailing ? 'DETAILING' : isServicing ? 'SERVICE' : 'REPAIR',
      title: `Book ${img.serviceType} · ${img.manufacturerName}`,
      submitLabel:
        ctaLabel ||
        (isDetailing ? 'BOOK CAR DETAILING' : isServicing ? 'BOOK A SERVICE' : 'BOOK A REPAIR'),
      defaultService: img.serviceType,
      defaultManufacturer:
        img.manufacturerName === 'General Engineering' ? '' : img.manufacturerName,
    });
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((img) => (
          <article
            key={img.id}
            onClick={() => setActiveItem(img)}
            className="group cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:border-[#b5892e] hover:shadow-md"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
              <ResilientVehicleImage
                src={img.imageUrl}
                alt={img.altText}
                title={img.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="space-y-1.5 p-5">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-semibold text-[#9a7116]">{img.manufacturerName}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500">{img.subcategory}</span>
              </div>
              <h3 className="text-base font-semibold text-[#0f1115]">{img.modelName}</h3>
              <p className="text-xs leading-relaxed text-slate-600 line-clamp-2">{img.caption}</p>
            </div>
          </article>
        ))}
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close Preview"
              className="absolute right-3 top-3 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-white/90 p-2 text-[#0f1115] shadow hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[16/10] w-full bg-[#0f1115]">
              <ResilientVehicleImage
                src={activeItem.imageUrl}
                alt={activeItem.altText}
                title={activeItem.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-slate-200 p-6">
              <div className="max-w-2xl space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#9a7116]">{activeItem.manufacturerName}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-600">{activeItem.subcategory}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-500">{activeItem.bodyType}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0f1115]">
                  {activeItem.modelName}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{activeItem.caption}</p>
                {activeItem.requiresConfirmation && activeItem.aiNotes && (
                  <p className="pt-1 text-xs text-amber-700">Note: {activeItem.aiNotes}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  const current = activeItem;
                  setActiveItem(null);
                  handleItemBooking(current);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f1115] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition hover:bg-[#9a7116]"
              >
                <span>Request This Service</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
