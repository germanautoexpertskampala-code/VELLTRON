import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { EAST_AFRICAN_MARKETS } from '../lib/catalog-data';
import { EnquiryForm } from './EnquiryForm';

export function RegionalMap() {
  const [selected, setSelected] = useState(EAST_AFRICAN_MARKETS[0]);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div className="min-w-0 space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#0f1115]">
            Regional Service Coverage
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Select an East African market to inspect coordination scope and initiate a
            country-specific booking or enquiry.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {EAST_AFRICAN_MARKETS.map((market) => {
            const active = market.country === selected.country;
            return (
              <button
                key={market.country}
                type="button"
                onClick={() => setSelected(market)}
                className={`flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#b5892e] bg-[#b5892e]/10 text-[#0f1115] font-semibold'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#9a7116]" />
                <span className="truncate">{market.country}</span>
              </button>
            );
          })}
        </div>

        <div className="border-t border-slate-200 pt-5">
          <p className="text-base font-semibold text-[#0f1115]">{selected.country}</p>
          <p className="mt-1 text-xs font-semibold text-[#9a7116]">{selected.role}</p>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{selected.notes}</p>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Service availability, inspection scheduling, vehicle collection, cross-border
            transport, customs clearance, duties, taxes, and insurance depend on location and
            written quotation.
          </p>
        </div>
      </div>

      <EnquiryForm
        key={selected.country}
        mode="COUNTRY"
        defaultCountry={selected.country}
        title={`Request Service in ${selected.country}`}
        submitLabel={`Request Service in ${selected.country}`}
      />
    </div>
  );
}
