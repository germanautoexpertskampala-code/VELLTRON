import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import {
  FACILITY_SUBCATEGORIES,
  SERVICE_DIVISIONS,
  SERVICING_SUBCATEGORIES,
} from '../lib/catalog-data';
import { useVelltron } from '../context/VelltronContext';
import { GallerySection } from '../components/GallerySection';
import { resolveAssetUrl } from '../lib/site-paths';
import type { PageRoute } from '../components/Navbar';

const CORE_VALUES = [
  'Integrity',
  'Engineering Excellence',
  'Professionalism',
  'Accountability',
  'Innovation',
  'Customer Confidence',
  'Operational Reliability',
];

export function AboutPage({ onNavigate }: { onNavigate: (path: PageRoute) => void }) {
  const { openBookingModal } = useVelltron();

  return (
    <section className="mx-auto max-w-6xl space-y-16 px-4 py-16 lg:px-6 lg:py-20">
      <div className="grid items-stretch gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
            Corporate Profile
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
            Redefining Specialist Automotive Engineering in East Africa
          </h1>
          <p className="text-base leading-relaxed text-slate-600">
            Velltron Automotive Engineering Group is an automotive engineering enterprise
            headquartered in Kampala, Uganda, focused on specialist luxury vehicle maintenance,
            scheduled servicing, luxury car detailing, advanced diagnostics, genuine and OEM spare
            parts, vehicle inspections, and corporate fleet solutions.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Our ambition is to establish a recognised international automotive engineering institution
            serving luxury vehicle owners, exotic performance operators, corporate organisations,
            government institutions, diplomatic missions, and regional clients across East Africa.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                openBookingModal({
                  mode: 'GENERAL',
                  title: 'Contact Velltron Engineering Team',
                  submitLabel: 'CONTACT OUR ENGINEERING TEAM',
                })
              }
              className="rounded-lg bg-[#0f1115] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9a7116]"
            >
              CONTACT OUR ENGINEERING TEAM
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/facility')}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:border-[#0f1115]"
            >
              Tour Engineering Facility
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm lg:col-span-5">
          <img
            src={resolveAssetUrl('/assets/aistudio/Screenshot_2026-12-13_013600_a2361cfb.png')}
            alt="Rolls-Royce ultra-luxury fleet lineup featured by Velltron Automotive Engineering Group"
            referrerPolicy="no-referrer"
            className="h-full min-h-[260px] w-full object-cover"
          />
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
            Our Mission
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            To deliver professional automotive engineering solutions through precision, technical
            excellence, operational reliability, and responsible service delivery.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
            Our Vision
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            To become a respected international automotive engineering group recognised for
            specialist luxury vehicle engineering, institutional fleet solutions, and exceptional
            technical standards.
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
          Core Values
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {CORE_VALUES.map((val, i) => (
            <div key={val} className="border-t-2 border-slate-200 pt-4">
              <p className="font-mono text-xs tabular-nums text-[#9a7116]">0{i + 1}</p>
              <p className="mt-1 text-sm font-semibold text-[#0f1115]">{val}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesPage({ onNavigate }: { onNavigate: (path: PageRoute) => void }) {
  const { serviceSettings, openBookingModal } = useVelltron();
  const [selectedCode, setSelectedCode] = useState<string>('ALL');

  const divisions =
    selectedCode === 'ALL'
      ? SERVICE_DIVISIONS
      : SERVICE_DIVISIONS.filter((d) => d.code === selectedCode);

  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 lg:px-6 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
            Seven Specialist Divisions (A–G)
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
            OUR AUTOMOTIVE SERVICES
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Comprehensive repairs, scheduled vehicle servicing, powertrain engineering, luxury
            detailing, advanced ECU diagnostics, vehicle inspections, and genuine/OEM parts sourcing
            in Kampala, Uganda.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            openBookingModal({
              mode: 'SERVICE',
              title: 'Book an Automotive Service',
              submitLabel: 'BOOK A SERVICE',
            })
          }
          className="rounded-lg bg-[#0f1115] px-5 py-3 text-xs font-semibold text-white hover:bg-[#9a7116]"
        >
          BOOK A SERVICE
        </button>
      </div>

      {/* Category Jump Bar */}
      <div className="flex flex-wrap gap-2 border-y border-slate-200 py-4">
        <button
          type="button"
          onClick={() => setSelectedCode('ALL')}
          className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
            selectedCode === 'ALL'
              ? 'border-[#b5892e] bg-[#0f1115] text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:border-[#b5892e]'
          }`}
        >
          All 7 Divisions
        </button>
        {SERVICE_DIVISIONS.map((div) => (
          <button
            key={div.code}
            type="button"
            onClick={() => setSelectedCode(div.code)}
            className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
              selectedCode === div.code
                ? 'border-[#b5892e] bg-[#0f1115] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#b5892e]'
            }`}
          >
            {div.code}. {div.title}
          </button>
        ))}
      </div>

      {/* Division Sections */}
      <div className="space-y-10">
        {divisions.map((div) => {
          const setting = div.settingKey ? serviceSettings[div.settingKey] : undefined;
          return (
            <div
              key={div.code}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="grid lg:grid-cols-12">
                <div className="aspect-[16/10] bg-slate-100 lg:col-span-4 lg:aspect-auto">
                  <img
                    src={resolveAssetUrl(div.imageUrl)}
                    alt={div.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-5 p-6 lg:col-span-8 lg:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
                        {div.subtitle}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-[#0f1115]">
                        {div.title}
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm text-slate-600">{div.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBookingModal({
                          mode: div.bookingType,
                          title: `${div.title} Booking`,
                          submitLabel: div.ctaLabel,
                          defaultService: `${div.title} (Division ${div.code})`,
                        })
                      }
                      className="rounded-lg bg-[#0f1115] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#9a7116]"
                    >
                      {div.ctaLabel}
                    </button>
                  </div>

                  {setting && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700">
                      <span className="font-semibold text-[#9a7116]">
                        {setting.isAvailable ? 'Available' : 'Enquiry Only'}:
                      </span>{' '}
                      {setting.availabilityNote}
                    </div>
                  )}

                  <div className="grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2">
                    {div.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                      >
                        <div>
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7116]" />
                            <h3 className="text-sm font-semibold text-[#0f1115]">{item.name}</h3>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {item.detail}
                          </p>
                          {item.configurableNote && (
                            <p className="mt-1 text-[11px] font-medium text-[#9a7116]">
                              · {item.configurableNote}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            openBookingModal({
                              mode: div.bookingType,
                              title: `Book: ${item.name}`,
                              submitLabel: div.ctaLabel,
                              defaultService: item.name,
                            })
                          }
                          className="mt-3 self-start text-xs font-semibold text-[#9a7116] hover:underline"
                        >
                          Enquire / Book →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Callout to Galleries */}
      <div className="grid gap-6 md:grid-cols-2">
        <button
          type="button"
          onClick={() => onNavigate('/facility')}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 text-left transition hover:border-[#b5892e] hover:bg-white"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
              Workshop & Mechanical Bays
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#0f1115]">
              Inside Our Engineering Facility →
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-[#9a7116]" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/servicing')}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 text-left transition hover:border-[#b5892e] hover:bg-white"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
              Scheduled Maintenance & Detailing
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#0f1115]">
              Premium Vehicle Servicing & Care →
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-[#9a7116]" />
        </button>
      </div>
    </section>
  );
}

const GROUP_LABELS: Record<'LUXURY' | 'SUPERCAR' | 'GERMAN' | 'EXECUTIVE', string> = {
  LUXURY: 'Luxury Automotive',
  SUPERCAR: 'Supercar & Exotic Vehicles',
  GERMAN: 'German Performance Engineering',
  EXECUTIVE: 'Premium SUV & Executive Vehicles',
};

export function BrandsPage({
  activeSlug,
  onNavigate,
}: {
  activeSlug?: string;
  onNavigate: (path: PageRoute) => void;
}) {
  const { manufacturers, openBookingModal } = useVelltron();
  const activeManufacturer = activeSlug
    ? manufacturers.find((m) => m.slug === activeSlug)
    : undefined;

  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 lg:px-6 lg:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
          Supported Automotive Marques
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
          {activeManufacturer
            ? `${activeManufacturer.name} Specialist Engineering & Maintenance`
            : 'Luxury, Exotic & Executive Vehicle Brands'}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          {activeManufacturer
            ? `Velltron Automotive Engineering Group offers diagnostics, mechanical repairs, scheduled servicing, luxury detailing, and VIN-matched genuine/OEM spare parts procurement for ${activeManufacturer.name} models in Kampala and East Africa, subject to model tooling and parts availability.`
            : 'Velltron provides independent specialist engineering services across these automotive manufacturers, subject to diagnostic tooling, parts availability, and model specifications.'}
        </p>
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7116]" />
          <span>
            Independent Specialist Notice: Velltron Automotive Engineering Group operates as an
            independent luxury automotive engineering company and does not represent itself as a
            manufacturer-franchised dealership.
          </span>
        </div>
      </div>

      {/* Dedicated Selected Brand Service Actions */}
      {activeManufacturer && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#b5892e]/40 bg-[#b5892e]/5 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
              Dedicated Marque Desk · {GROUP_LABELS[activeManufacturer.group]}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#0f1115]">
              Request Service, Inspection, or Parts for Your {activeManufacturer.name}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                openBookingModal({
                  mode: 'SERVICE',
                  title: `Book ${activeManufacturer.name} Engineering Service`,
                  submitLabel: 'BOOK A SERVICE',
                  defaultManufacturer: activeManufacturer.name,
                })
              }
              className="rounded-lg bg-[#0f1115] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9a7116]"
            >
              BOOK {activeManufacturer.name.toUpperCase()} SERVICE
            </button>
            <button
              type="button"
              onClick={() =>
                openBookingModal({
                  mode: 'SPARE_PARTS',
                  title: `Request ${activeManufacturer.name} Genuine / OEM Parts`,
                  submitLabel: 'REQUEST SPARE PARTS',
                  defaultManufacturer: activeManufacturer.name,
                })
              }
              className="rounded-lg border border-[#b5892e] bg-white px-4 py-2.5 text-xs font-semibold text-[#9a7116] hover:bg-slate-50"
            >
              REQUEST {activeManufacturer.name.toUpperCase()} PARTS
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {(['LUXURY', 'SUPERCAR', 'GERMAN', 'EXECUTIVE'] as const).map((group) => (
          <div key={group} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a7116]">
              {GROUP_LABELS[group]}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {manufacturers
                .filter((m) => m.group === group)
                .map((m) => {
                  const active = activeManufacturer?.slug === m.slug;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onNavigate(active ? '/brands' : `/brands/${m.slug}`)}
                      className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'border-[#b5892e] bg-[#0f1115] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#b5892e] hover:text-[#9a7116]'
                      }`}
                    >
                      {m.name}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 className="font-display text-2xl font-bold text-[#0f1115]">
            {activeManufacturer
              ? `${activeManufacturer.name} Showcase Gallery`
              : 'All Approved Vehicle Brand Galleries'}
          </h2>
          {activeManufacturer && (
            <button
              type="button"
              onClick={() => onNavigate('/brands')}
              className="text-xs font-semibold text-[#9a7116] hover:underline"
            >
              Show All Manufacturers
            </button>
          )}
        </div>

        <GallerySection
          gallerySection={activeManufacturer ? undefined : 'BRAND_SHOWCASE'}
          filterManufacturer={activeManufacturer?.name}
          ctaLabel="BOOK A SERVICE"
        />
      </div>
    </section>
  );
}

export function FacilityGalleryPage() {
  const { openBookingModal } = useVelltron();
  const [selectedSubcat, setSelectedSubcat] = useState<string>('ALL');

  const activeMeta =
    selectedSubcat === 'ALL'
      ? null
      : FACILITY_SUBCATEGORIES.find((s) => s.title === selectedSubcat) || null;

  return (
    <section className="mx-auto max-w-7xl space-y-10 px-4 py-16 lg:px-6 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
            Workshop, Repair Bays, Diagnostics & Equipment
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
            INSIDE OUR ENGINEERING FACILITY
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Dedicated engineering photography separated strictly from routine servicing and car wash
            content—covering mechanical bays, engine rebuilding, transmission drops, ECU diagnostics,
            suspension lifts, inspections, and OEM spare parts storage.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            openBookingModal({
              mode: activeMeta?.bookingType || 'REPAIR',
              title: activeMeta
                ? `Schedule ${activeMeta.title}`
                : 'Schedule Workshop Assessment or Repair',
              submitLabel: activeMeta?.ctaLabel || 'BOOK A REPAIR',
              defaultService: activeMeta?.title,
            })
          }
          className="rounded-lg bg-[#0f1115] px-5 py-3 text-xs font-semibold text-white hover:bg-[#9a7116]"
        >
          {activeMeta?.ctaLabel || 'BOOK A REPAIR'}
        </button>
      </div>

      {/* Subcategory Filters */}
      <div className="flex flex-wrap gap-2 border-y border-slate-200 py-4">
        <button
          type="button"
          onClick={() => setSelectedSubcat('ALL')}
          className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
            selectedSubcat === 'ALL'
              ? 'border-[#b5892e] bg-[#0f1115] text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:border-[#b5892e]'
          }`}
        >
          All 10 Facility Zones
        </button>
        {FACILITY_SUBCATEGORIES.map((sub) => (
          <button
            key={sub.title}
            type="button"
            onClick={() => setSelectedSubcat(sub.title)}
            className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              selectedSubcat === sub.title
                ? 'border-[#b5892e] bg-[#0f1115] text-white font-semibold'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#b5892e]'
            }`}
          >
            {sub.title}
          </button>
        ))}
      </div>

      {activeMeta && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0f1115]">{activeMeta.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{activeMeta.description}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              openBookingModal({
                mode: activeMeta.bookingType,
                title: `Book: ${activeMeta.title}`,
                submitLabel: activeMeta.ctaLabel,
                defaultService: activeMeta.title,
              })
            }
            className="rounded-lg bg-[#0f1115] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9a7116]"
          >
            {activeMeta.ctaLabel}
          </button>
        </div>
      )}

      <GallerySection
        gallerySection="INSIDE_OUR_ENGINEERING_FACILITY"
        subcategory={selectedSubcat === 'ALL' ? undefined : selectedSubcat}
        ctaLabel={activeMeta?.ctaLabel || 'BOOK A REPAIR'}
      />
    </section>
  );
}

export function ServicingGalleryPage() {
  const { openBookingModal } = useVelltron();
  const [selectedSubcat, setSelectedSubcat] = useState<string>('ALL');

  const activeMeta =
    selectedSubcat === 'ALL'
      ? null
      : SERVICING_SUBCATEGORIES.find((s) => s.title === selectedSubcat) || null;

  return (
    <section className="mx-auto max-w-7xl space-y-10 px-4 py-16 lg:px-6 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
            Scheduled Servicing, Oil Changes, Interior & Exterior Detailing
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
            PREMIUM VEHICLE SERVICING & CARE
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Dedicated servicing, OEM synthetic oil & filter maintenance, deionized car washing,
            dry-steam interior sanitisation, upholstery extraction, paint correction, and PPF
            protection bays.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            openBookingModal({
              mode: activeMeta?.bookingType || 'SERVICE',
              title: activeMeta ? `Book: ${activeMeta.title}` : 'Book Vehicle Servicing & Detailing',
              submitLabel: activeMeta?.ctaLabel || 'BOOK A SERVICE',
              defaultService: activeMeta?.title,
            })
          }
          className="rounded-lg bg-[#0f1115] px-5 py-3 text-xs font-semibold text-white hover:bg-[#9a7116]"
        >
          {activeMeta?.ctaLabel || 'BOOK A SERVICE'}
        </button>
      </div>

      {/* Subcategory Filters */}
      <div className="flex flex-wrap gap-2 border-y border-slate-200 py-4">
        <button
          type="button"
          onClick={() => setSelectedSubcat('ALL')}
          className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
            selectedSubcat === 'ALL'
              ? 'border-[#b5892e] bg-[#0f1115] text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:border-[#b5892e]'
          }`}
        >
          All 11 Servicing & Care Zones
        </button>
        {SERVICING_SUBCATEGORIES.map((sub) => (
          <button
            key={sub.title}
            type="button"
            onClick={() => setSelectedSubcat(sub.title)}
            className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              selectedSubcat === sub.title
                ? 'border-[#b5892e] bg-[#0f1115] text-white font-semibold'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#b5892e]'
            }`}
          >
            {sub.title}
          </button>
        ))}
      </div>

      {/* Subcategory Overview Strip when viewing ALL, or selected detail bar */}
      {activeMeta ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0f1115]">{activeMeta.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{activeMeta.description}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              openBookingModal({
                mode: activeMeta.bookingType,
                title: `Book: ${activeMeta.title}`,
                submitLabel: activeMeta.ctaLabel,
                defaultService: activeMeta.title,
              })
            }
            className="rounded-lg bg-[#0f1115] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9a7116]"
          >
            {activeMeta.ctaLabel}
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICING_SUBCATEGORIES.map((sub) => (
            <div
              key={sub.title}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div>
                <h2 className="text-sm font-semibold text-[#0f1115]">{sub.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{sub.description}</p>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedSubcat(sub.title)}
                  className="text-xs font-semibold text-slate-700 hover:text-[#9a7116]"
                >
                  Filter Photos
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openBookingModal({
                      mode: sub.bookingType,
                      title: `Book: ${sub.title}`,
                      submitLabel: sub.ctaLabel,
                      defaultService: sub.title,
                    })
                  }
                  className="text-xs font-semibold text-[#9a7116] hover:underline"
                >
                  {sub.ctaLabel} →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <GallerySection
        gallerySection="PREMIUM_VEHICLE_SERVICING_CARE"
        subcategory={selectedSubcat === 'ALL' ? undefined : selectedSubcat}
        ctaLabel={activeMeta?.ctaLabel || 'BOOK A SERVICE'}
      />
    </section>
  );
}
