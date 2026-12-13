import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../lib/site-config';
import { resolveAssetUrl } from '../lib/site-paths';
import type { PageRoute } from './Navbar';

export function Footer({ onNavigate }: { onNavigate: (path: PageRoute) => void }) {
  const waHref = siteConfig.contact.whatsapp
    ? `https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}`
    : null;

  return (
    <footer className="border-t border-slate-200 bg-[#0c0e12] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 lg:px-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src={resolveAssetUrl(siteConfig.logoPath)}
              alt="Velltron Automotive Engineering Group emblem"
              referrerPolicy="no-referrer"
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="font-display text-sm font-bold tracking-[0.2em] text-[#d4af37]">
                VELLTRON
              </p>
              <p className="text-[11px] tracking-[0.14em] text-slate-400">
                Automotive Engineering Group
              </p>
            </div>
          </div>
          <p className="text-xs font-medium tracking-[0.14em] text-[#d4af37]">
            {siteConfig.primarySlogan}
          </p>
          <p className="text-xs leading-relaxed text-slate-400">
            Independent specialist luxury automotive engineering, vehicle servicing, detailing,
            inspections, fleet maintenance, and genuine/OEM parts sourcing in Kampala, Uganda.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
            Services & Galleries
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button type="button" onClick={() => onNavigate('/services')} className="hover:text-[#d4af37]">
                Our Automotive Services
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/brands')} className="hover:text-[#d4af37]">
                Luxury Vehicle Brands
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/facility')} className="hover:text-[#d4af37]">
                Engineering Facility Gallery
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/servicing')} className="hover:text-[#d4af37]">
                Vehicle Servicing & Care
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/inspections')} className="hover:text-[#d4af37]">
                Vehicle Inspections
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/spare-parts')} className="hover:text-[#d4af37]">
                Spare Parts Department
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
            Corporate & Regional
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/government-corporate')}
                className="hover:text-[#d4af37]"
              >
                Government & Institutional
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/east-africa')} className="hover:text-[#d4af37]">
                East African Coverage
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/transportation')} className="hover:text-[#d4af37]">
                Vehicle Collection & Transport
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/about')} className="hover:text-[#d4af37]">
                About Velltron
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/contact')} className="hover:text-[#d4af37]">
                Contact & Booking Desk
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/admin')}
                className="text-slate-500 hover:text-[#d4af37]"
              >
                Vehicle Gallery Manager
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af37]">
            Headquarters
          </h3>
          <p className="text-slate-200">{siteConfig.contact.address}</p>
          <p className="text-xs text-slate-400">{siteConfig.contact.hours}</p>
          {siteConfig.contact.phone && (
            <p>
              Tel:{' '}
              <a href={`tel:${siteConfig.contact.phone}`} className="text-[#d4af37] hover:underline">
                {siteConfig.contact.phone}
              </a>
            </p>
          )}
          {siteConfig.contact.email && (
            <div className="space-y-0.5">
              <span className="block text-xs text-slate-400">Email:</span>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="block break-words text-xs text-[#d4af37] hover:underline"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          )}
          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Engineering Desk
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.secondarySlogan}
      </div>
    </footer>
  );
}
