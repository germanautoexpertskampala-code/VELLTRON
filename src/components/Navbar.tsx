import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { siteConfig } from '../lib/site-config';
import { resolveAssetUrl } from '../lib/site-paths';
import { useVelltron } from '../context/VelltronContext';

export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/brands'
  | `/brands/${string}`
  | '/facility'
  | '/servicing'
  | '/government-corporate'
  | '/east-africa'
  | '/inspections'
  | '/spare-parts'
  | '/transportation'
  | '/contact'
  | '/admin';

const PRIMARY_LINKS: { href: PageRoute; label: string }[] = [
  { href: '/services', label: 'Services' },
  { href: '/brands', label: 'Brands' },
  { href: '/facility', label: 'Facility' },
  { href: '/servicing', label: 'Servicing' },
];

const DIVISION_LINKS: { href: PageRoute; label: string }[] = [
  { href: '/', label: 'Home Overview' },
  { href: '/services', label: 'Our Automotive Services' },
  { href: '/brands', label: 'Luxury Vehicle Brands' },
  { href: '/facility', label: 'Inside Our Engineering Facility' },
  { href: '/servicing', label: 'Premium Vehicle Servicing & Care' },
  { href: '/inspections', label: 'Vehicle Inspections' },
  { href: '/spare-parts', label: 'Spare Parts Department' },
  { href: '/government-corporate', label: 'Government & Corporate' },
  { href: '/east-africa', label: 'East African Coverage' },
  { href: '/transportation', label: 'Vehicle Collection & Transport' },
  { href: '/about', label: 'About Velltron' },
  { href: '/contact', label: 'Contact & Booking Desk' },
];

export function Navbar({
  currentPath,
  onNavigate,
}: {
  currentPath: PageRoute;
  onNavigate: (path: PageRoute) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const { openBookingModal } = useVelltron();

  function go(path: PageRoute) {
    setMobileOpen(false);
    setDivisionsOpen(false);
    onNavigate(path);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 lg:px-6">
        {/* Zone 1: Clean single-line brand wordmark */}
        <button
          type="button"
          onClick={() => go('/')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5892E] rounded"
        >
          <img
            src={resolveAssetUrl(siteConfig.logoPath)}
            alt="Velltron crest"
            referrerPolicy="no-referrer"
            className="h-8 w-8 object-contain"
          />
          <span className="font-display text-base font-bold tracking-[0.2em] text-[#0f1115]">
            VELLTRON
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links + Divisions menu */}
        <nav className="hidden items-center gap-6 md:flex">
          {PRIMARY_LINKS.map((item) => {
            const active =
              currentPath === item.href ||
              (item.href === '/brands' && currentPath.startsWith('/brands/'));
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => go(item.href)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-[#9a7116] hover:underline underline-offset-8 ${
                  active ? 'text-[#9a7116] underline font-semibold' : 'text-slate-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="relative">
            <button
              type="button"
              onClick={() => setDivisionsOpen((v) => !v)}
              className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:text-[#9a7116]"
            >
              <span>Divisions</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {divisionsOpen && (
              <div
                onMouseLeave={() => setDivisionsOpen(false)}
                className="absolute right-0 top-10 w-68 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
              >
                {DIVISION_LINKS.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => go(item.href)}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                      currentPath === item.href
                        ? 'bg-[#b5892e]/10 text-[#9a7116] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0f1115]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              openBookingModal({
                mode: 'SERVICE',
                title: 'Book an Automotive Service or Inspection',
                submitLabel: 'BOOK A SERVICE',
              })
            }
            className="hidden rounded-lg bg-[#0f1115] px-4 py-2 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#9a7116] sm:inline-block"
          >
            Book a Service
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-slate-300 p-2 text-slate-800 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="grid gap-1">
            {DIVISION_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => go(item.href)}
                className={`min-h-[44px] rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  currentPath === item.href
                    ? 'bg-[#b5892e]/10 text-[#9a7116] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBookingModal({
                  mode: 'SERVICE',
                  title: 'Book an Automotive Service or Inspection',
                  submitLabel: 'BOOK A SERVICE',
                });
              }}
              className="mt-2 min-h-[44px] rounded-lg bg-[#0f1115] px-4 py-2.5 text-center text-xs font-semibold text-white"
            >
              BOOK A SERVICE
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
