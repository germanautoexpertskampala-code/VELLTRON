import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Wrench,
  Sparkles,
  Cpu,
  ClipboardCheck,
  Package,
} from 'lucide-react';
import {
  EAST_AFRICAN_MARKETS,
  FACILITY_SUBCATEGORIES,
  PARTS_CATEGORIES,
  SERVICE_DIVISIONS,
  SERVICING_SUBCATEGORIES,
  VELLTRON_STANDARD,
} from '../lib/catalog-data';
import { GallerySection } from '../components/GallerySection';
import { EnquiryForm } from '../components/EnquiryForm';
import { ImpactSection } from '../components/ImpactSection';
import { siteConfig } from '../lib/site-config';
import { resolveAssetUrl } from '../lib/site-paths';
import { useVelltron } from '../context/VelltronContext';
import type { PageRoute } from '../components/Navbar';

export function HomePage({ onNavigate }: { onNavigate: (path: PageRoute) => void }) {
  const { manufacturers, serviceSettings, openBookingModal } = useVelltron();
  const [selectedDivCode, setSelectedDivCode] = useState<(typeof SERVICE_DIVISIONS)[number]['code']>('A');

  const activeDivision =
    SERVICE_DIVISIONS.find((d) => d.code === selectedDivCode) || SERVICE_DIVISIONS[0];
  const activeSetting = activeDivision.settingKey
    ? serviceSettings[activeDivision.settingKey]
    : undefined;

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    siteConfig.contact.mapsQuery
  )}&output=embed`;

  return (
    <div className="bg-white text-[#0f1115]">
      {/* 1. HERO SECTION — White Corporate Luxury Canvas + Focal Engineering Image */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-12 lg:px-6 lg:py-20">
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a7116]">
              {siteConfig.primarySlogan} · {siteConfig.headquarters}
            </p>
            <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#0f1115] sm:text-4xl md:text-[2.75rem]">
              {siteConfig.heroHeadline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600">
              {siteConfig.heroSupportingCopy}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    mode: 'SERVICE',
                    title: 'Book an Automotive Service or Repair',
                    submitLabel: 'BOOK A SERVICE',
                  })
                }
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0f1115] px-6 py-3 text-xs font-semibold tracking-wider text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#9a7116]"
              >
                <span>BOOK A SERVICE</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    mode: 'INSPECTION',
                    title: 'Request a Pre-Purchase or Technical Inspection',
                    submitLabel: 'REQUEST AN INSPECTION',
                    defaultService: 'Pre-purchase vehicle inspections',
                  })
                }
                className="min-h-[46px] rounded-lg border border-[#b5892e] bg-white px-5 py-3 text-xs font-semibold tracking-wider text-[#9a7116] whitespace-nowrap shrink-0 transition-colors hover:bg-[#b5892e]/10"
              >
                REQUEST AN INSPECTION
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="min-h-[46px] rounded-lg border border-slate-300 px-4 py-3 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-[#0f1115] hover:text-[#0f1115]"
              >
                Explore Services
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0f1115] shadow-xl lg:col-span-6">
            <img
              src={resolveAssetUrl('/assets/aistudio/Screenshot_2026-12-13_014126_dd910693.png')}
              alt="Specialist automotive engineering bay featuring Ferrari supercars and luxury SUVs on two-post lifts"
              referrerPolicy="no-referrer"
              className="h-full min-h-[320px] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4af37]">
                Kampala Headquarters · Regional East African Operations
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                Luxury European engineering, routine servicing, detailing bays, and institutional fleet programmes.
              </p>
            </div>
          </div>
        </div>

        {/* Clean 4-column summary strip */}
        <div className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-slate-200 md:grid-cols-4 md:divide-y-0">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="p-6 text-left transition-colors hover:bg-white"
            >
              <p className="font-mono text-2xl font-bold tabular-nums text-[#9a7116]">7</p>
              <p className="mt-1 text-xs font-medium text-slate-600">Core Service Divisions (A–G)</p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/brands')}
              className="p-6 text-left transition-colors hover:bg-white"
            >
              <p className="font-mono text-2xl font-bold tabular-nums text-[#9a7116]">28+</p>
              <p className="mt-1 text-xs font-medium text-slate-600">Luxury & Executive Marques</p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/east-africa')}
              className="p-6 text-left transition-colors hover:bg-white"
            >
              <p className="font-mono text-2xl font-bold tabular-nums text-[#9a7116]">8</p>
              <p className="mt-1 text-xs font-medium text-slate-600">East African Markets Served</p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/spare-parts')}
              className="p-6 text-left transition-colors hover:bg-white"
            >
              <p className="font-mono text-2xl font-bold tabular-nums text-[#9a7116]">VIN</p>
              <p className="mt-1 text-xs font-medium text-slate-600">Genuine & OEM Parts Sourcing</p>
            </button>
          </div>
        </div>
      </section>

      {/* 2. OUR IMPACT. OUR EXPERIENCE. YOUR TRUST. */}
      <ImpactSection />

      {/* 3. OUR AUTOMOTIVE SERVICES (Interactive Divisions A–G) */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Comprehensive Engineering Architecture
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1115]">
              OUR AUTOMOTIVE SERVICES
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Inspect all seven engineering, servicing, detailing, diagnostic, inspection, and genuine
              spare parts divisions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="text-xs font-semibold text-[#9a7116] hover:underline"
          >
            View Complete Service Directory →
          </button>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {SERVICE_DIVISIONS.map((div) => {
            const active = div.code === activeDivision.code;
            return (
              <button
                key={div.code}
                type="button"
                onClick={() => setSelectedDivCode(div.code)}
                className={`min-h-[44px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#b5892e] bg-[#0f1115] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#b5892e] hover:bg-white'
                }`}
              >
                {div.code}. {div.title}
              </button>
            );
          })}
        </div>

        <div className="grid items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          <div className="aspect-[16/11] bg-slate-100 lg:col-span-5 lg:aspect-auto">
            <img
              src={resolveAssetUrl(activeDivision.imageUrl)}
              alt={activeDivision.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-8">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
                  {activeDivision.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0f1115]">
                  {activeDivision.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {activeDivision.description}
                </p>
              </div>

              {activeSetting && (
                <p className="text-xs text-slate-600">
                  <strong className="text-[#9a7116]">
                    {activeSetting.isAvailable ? 'Active Bay Capability' : 'By Advance Arrangement'}:
                  </strong>{' '}
                  {activeSetting.availabilityNote}
                </p>
              )}

              <ul className="grid gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-xs sm:grid-cols-2">
                {activeDivision.items.map((item) => (
                  <li key={item.name} className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a7116]" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    mode: activeDivision.bookingType,
                    title: `${activeDivision.title} — Service Booking`,
                    submitLabel: activeDivision.ctaLabel,
                    defaultService: `${activeDivision.title} (Division ${activeDivision.code})`,
                  })
                }
                className="min-h-[44px] rounded-lg bg-[#0f1115] px-5 py-2.5 text-xs font-semibold tracking-wider text-white transition hover:bg-[#9a7116]"
              >
                {activeDivision.ctaLabel}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="text-xs font-semibold text-slate-700 hover:text-[#9a7116] hover:underline"
              >
                Explore All {activeDivision.items.length} Services →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LUXURY VEHICLE BRANDS */}
      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 lg:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
                Independent Specialist Marques
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1115]">
                Luxury Vehicle Brands
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Select any supported manufacturer to view dedicated engineering capabilities, model
                galleries, and pre-filled service booking.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/brands')}
              className="text-xs font-semibold text-[#9a7116] hover:underline"
            >
              View All 28+ Brands & Galleries →
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {manufacturers.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onNavigate(`/brands/${m.slug}`)}
                className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition hover:border-[#b5892e] hover:text-[#9a7116]"
              >
                {m.name}
              </button>
            ))}
          </div>

          <GallerySection gallerySection="BRAND_SHOWCASE" maxItems={6} />
        </div>
      </section>

      {/* 4. AUTOMOTIVE REPAIR & ENGINEERING + 5. PREMIUM VEHICLE SERVICING + 6. LUXURY CAR DETAILING */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* 4. Repair & Engineering */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div>
              <div className="aspect-[16/10] bg-slate-100">
                <img
                  src={resolveAssetUrl('/assets/aistudio/Inside_out_715ab15f.jpg')}
                  alt="Mercedes-Benz V8 powertrain and automatic transmission drop on hydraulic lift"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-3 p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
                  <Wrench className="h-4 w-4" />
                  <span>Automotive Repair & Engineering</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0f1115]">
                  Powertrain, Transmission & Chassis Restoration
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Full mechanical repairs, V8/V12 engine rebuilding, automatic gearbox engineering, air
                  suspension struts, carbon-ceramic brakes, and oscilloscope electrical troubleshooting.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    mode: 'REPAIR',
                    title: 'Book Mechanical or Powertrain Repair',
                    submitLabel: 'BOOK A REPAIR',
                    defaultService: 'General mechanical repairs',
                  })
                }
                className="rounded-lg bg-[#0f1115] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9a7116]"
              >
                BOOK A REPAIR
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/facility')}
                className="text-xs font-semibold text-[#9a7116] hover:underline"
              >
                Workshop Gallery →
              </button>
            </div>
          </div>

          {/* 5. Premium Vehicle Servicing */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div>
              <div className="aspect-[16/10] bg-slate-100">
                <img
                  src={resolveAssetUrl('/assets/aistudio/955255771109504418_22cec280.jpg')}
                  alt="Gloved technician fitting OEM cartridge oil filter during routine servicing"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-3 p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
                  <Cpu className="h-4 w-4" />
                  <span>Premium Vehicle Servicing</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0f1115]">
                  Scheduled Maintenance & Fluid Engineering
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Full synthetic oil & filter changes, air/cabin/spark plug renewals, transmission ATF
                  servicing, coolant vacuum flushes, brake fluid bleeds, and multi-point health logs.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    mode: 'SERVICE',
                    title: 'Book Scheduled Vehicle Servicing',
                    submitLabel: 'BOOK A SERVICE',
                    defaultService: 'Full vehicle servicing',
                  })
                }
                className="rounded-lg bg-[#0f1115] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9a7116]"
              >
                BOOK A SERVICE
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/servicing')}
                className="text-xs font-semibold text-[#9a7116] hover:underline"
              >
                Servicing Care →
              </button>
            </div>
          </div>

          {/* 6. Luxury Car Detailing */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div>
              <div className="aspect-[16/10] bg-slate-100">
                <img
                  src={resolveAssetUrl('/assets/aistudio/983614374888356933_e9837cd6.jpg')}
                  alt="Matte black Lamborghini Huracan inside inspection-lit detailing studio"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-3 p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
                  <Sparkles className="h-4 w-4" />
                  <span>Luxury Car Detailing</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0f1115]">
                  Paint Correction, Steam Interior & PPF Care
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Deionized wash bays, interior steam & extraction, leather conditioning, machine paint
                  polishing, plus ceramic coatings and PPF in our controlled bay where scheduled.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    mode: 'DETAILING',
                    title: 'Book Luxury Car Detailing or Paint Protection',
                    submitLabel: 'BOOK CAR DETAILING',
                    defaultService: 'Paint correction',
                  })
                }
                className="rounded-lg bg-[#0f1115] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9a7116]"
              >
                BOOK CAR DETAILING
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/servicing')}
                className="text-xs font-semibold text-[#9a7116] hover:underline"
              >
                Detailing Bays →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INSIDE OUR ENGINEERING FACILITY (Gallery Preview) */}
      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 lg:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
                10 Dedicated Workshop & Diagnostic Subcategories
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1115]">
                INSIDE OUR ENGINEERING FACILITY
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Explore authentic mechanical lift bays, engine rebuilding stands, gearbox lift tables,
                oscilloscope diagnostic stations, alignment racks, and OEM spare parts aisles.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/facility')}
              className="min-h-[42px] rounded-lg border border-[#b5892e] bg-white px-4 py-2 text-xs font-semibold text-[#9a7116] hover:bg-[#b5892e]/10"
            >
              Explore All {FACILITY_SUBCATEGORIES.length} Facility Zones →
            </button>
          </div>

          <GallerySection gallerySection="INSIDE_OUR_ENGINEERING_FACILITY" maxItems={6} />

          {/* Clean bridge strip to Dedicated Servicing Gallery */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
                Routine Maintenance & Appearance Care
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0f1115]">
                Looking for oil changes, upholstery extraction, polishing, or fleet servicing?
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/servicing')}
              className="rounded-lg bg-[#0f1115] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#9a7116]"
            >
              Explore {SERVICING_SUBCATEGORIES.length} Servicing & Care Bays →
            </button>
          </div>
        </div>
      </section>

      {/* 8. VEHICLE INSPECTION SERVICES & 9. SPARE PARTS DEPARTMENT */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* 8. Inspections */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a7116]">
                <ClipboardCheck className="h-4 w-4" />
                <span>Vehicle Inspection Services</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0f1115]">
                Independent Pre-Purchase & Multi-Point Inspections
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Before acquiring a luxury SUV, supercar, or fleet batch, request a documented mechanical
                lift assessment, digital rotor measurement, structural review, and dealer-level ECU
                health report.
              </p>
              <div className="grid gap-2 pt-2 text-xs text-slate-700 sm:grid-cols-2">
                <span>· Pre-purchase vehicle inspections</span>
                <span>· Electronic control-unit health reports</span>
                <span>· Accident & structural frame checks</span>
                <span>· Insurance & valuation condition briefs</span>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    mode: 'INSPECTION',
                    title: 'Book a Vehicle Inspection',
                    submitLabel: 'REQUEST AN INSPECTION',
                    defaultService: 'Pre-purchase vehicle inspections',
                  })
                }
                className="rounded-lg bg-[#0f1115] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9a7116]"
              >
                REQUEST AN INSPECTION
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/inspections')}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-[#0f1115]"
              >
                Inspection Scope →
              </button>
            </div>
          </div>

          {/* 9. Spare Parts Department */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a7116]">
                <Package className="h-4 w-4" />
                <span>Spare Parts Department</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0f1115]">
                VIN-Verified Genuine & OEM Spare Parts Supply
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Every part is sourced strictly against VIN, engine code, and OE part number—clearly
                classified between Genuine Manufacturer, OEM-Equivalent, and Quality-Approved
                Alternatives.
              </p>
              <div className="grid gap-2 pt-2 text-xs text-slate-700 sm:grid-cols-2">
                {PARTS_CATEGORIES.slice(0, 6).map((cat) => (
                  <span key={cat}>· {cat}</span>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    mode: 'SPARE_PARTS',
                    title: 'Request Genuine or OEM Spare Parts',
                    submitLabel: 'REQUEST SPARE PARTS',
                    defaultService: 'Genuine manufacturer parts',
                  })
                }
                className="rounded-lg bg-[#0f1115] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9a7116]"
              >
                REQUEST SPARE PARTS
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/spare-parts')}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-[#0f1115]"
              >
                Parts Classification →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. GOVERNMENT & CORPORATE FLEET + 11. EAST AFRICAN COVERAGE */}
      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 lg:px-6">
          <div className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
                Government, Diplomatic & Corporate Fleets
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0f1115] md:text-3xl">
                Institutional Fleet Maintenance & Kampala Workshop Delivery
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Structured service contracts, tender documentation, documented digital history logs,
                armoured vehicle capability (where authorised), and cross-border workshop collection
                coordinating Uganda, Kenya, Tanzania, Rwanda, Burundi, South Sudan, Eastern DRC, and
                Somalia.
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-slate-600">
                {EAST_AFRICAN_MARKETS.map((m) => (
                  <span key={m.country} className="inline-flex items-center gap-1 font-medium">
                    <MapPin className="h-3 w-3 text-[#9a7116]" />
                    {m.country}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openBookingModal({
                      mode: 'CORPORATE',
                      title: 'Request a Corporate or Institutional Fleet Quotation',
                      submitLabel: 'REQUEST A CORPORATE QUOTATION',
                      defaultService: 'Corporate & Government Fleet Maintenance',
                    })
                  }
                  className="rounded-lg bg-[#0f1115] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9a7116]"
                >
                  REQUEST A CORPORATE QUOTATION
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openBookingModal({
                      mode: 'TRANSPORT',
                      title: 'Request Out-of-Kampala Vehicle Collection & Transport',
                      submitLabel: 'REQUEST VEHICLE COLLECTION',
                      defaultService: 'Vehicle Collection & Transport to Kampala',
                    })
                  }
                  className="rounded-lg border border-[#b5892e] bg-white px-4 py-2.5 text-xs font-semibold text-[#9a7116] hover:bg-[#b5892e]/10"
                >
                  REQUEST VEHICLE COLLECTION
                </button>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 lg:col-span-5">
              <img
                src={resolveAssetUrl('/assets/aistudio/Screenshot_2026-12-13_014228_4a651617.png')}
                alt="Fleet of three black Toyota Land Cruiser 300 executive SUVs"
                referrerPolicy="no-referrer"
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 12. WHY CHOOSE VELLTRON */}
      <section className="border-t border-slate-200 mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
            Institutional Standards
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1115]">
            Why Choose Velltron
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {VELLTRON_STANDARD.map((item, idx) => (
            <div key={item.title} className="border-t-2 border-slate-200 pt-5">
              <p className="font-mono text-xs font-semibold text-[#9a7116]">0{idx + 1}.</p>
              <h3 className="mt-1 text-base font-semibold text-[#0f1115]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 13. CUSTOMER ENQUIRY & BOOKING + 14. CONTACT INFORMATION */}
      <section className="border-t border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 lg:grid-cols-12 lg:px-6">
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
                Kampala Headquarters
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0f1115]">
                Contact Velltron Engineering Desk
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Schedule your vehicle service, mechanical repair, luxury detailing, or pre-purchase
                inspection directly online.
              </p>
            </div>

            <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a7116]">
                <ShieldCheck className="h-4 w-4" />
                <span>Direct Contact Details</span>
              </div>
              <p className="font-semibold text-[#0f1115]">{siteConfig.name}</p>
              <p className="text-slate-600">{siteConfig.contact.address}</p>
              <p className="text-slate-500">Hours: {siteConfig.contact.hours}</p>
              {siteConfig.contact.phone && (
                <p className="text-slate-700">
                  Tel:{' '}
                  <a href={`tel:${siteConfig.contact.phone}`} className="font-medium text-[#9a7116] hover:underline">
                    {siteConfig.contact.phone}
                  </a>
                </p>
              )}
              {siteConfig.contact.whatsapp && (
                <p className="text-slate-700">
                  WhatsApp:{' '}
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-emerald-700 hover:underline"
                  >
                    +256 707 989 994
                  </a>
                </p>
              )}
              {siteConfig.contact.email && (
                <p className="break-all text-slate-700">
                  Email:{' '}
                  <a href={`mailto:${siteConfig.contact.email}`} className="font-medium text-[#9a7116] hover:underline">
                    {siteConfig.contact.email}
                  </a>
                </p>
              )}
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Velltron Kampala Workshop Location"
                src={mapUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <EnquiryForm
              mode="SERVICE"
              title="Book an Automotive Service, Repair, Detailing, or Inspection"
              submitLabel="CONTACT OUR ENGINEERING TEAM"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
