import { EnquiryForm } from '../components/EnquiryForm';
import { RegionalMap } from '../components/RegionalMap';
import { PARTS_CATEGORIES } from '../lib/catalog-data';
import { siteConfig } from '../lib/site-config';
import { resolveAssetUrl } from '../lib/site-paths';

const INSTITUTIONAL_CAPABILITIES = [
  'Government vehicle fleet maintenance',
  'Executive and official vehicle servicing',
  'Luxury government vehicle repairs',
  'Mechanical and electronic diagnostics',
  'Scheduled preventative maintenance',
  'Vehicle inspections and condition assessments',
  'Emergency mechanical support arrangements',
  'Specialist spare parts procurement',
  'Fleet maintenance documentation',
  'Vehicle service history management',
  'Technical inspection and assessment reports',
  'Fleet maintenance planning and reporting',
  'Contract-based automotive maintenance programmes',
];

export function GovernmentCorporatePage() {
  return (
    <section className="mx-auto max-w-7xl space-y-14 px-4 py-16 lg:px-6 lg:py-20">
      <div className="grid items-stretch gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
            Institutional Division
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
            Government & Institutional Fleet Engineering Solutions
          </h1>
          <p className="text-base font-semibold text-[#9a7116]">
            Engineered for institutions. Built for operational reliability.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Velltron Automotive Engineering Group provides specialist automotive engineering
            solutions designed to support the operational requirements of government institutions,
            public-sector organisations, diplomatic missions, corporate enterprises, and large fleet
            operators.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm lg:col-span-5">
          <img
            src={resolveAssetUrl('/assets/aistudio/Screenshot_2026-12-13_014228_4a651617.png')}
            alt="Fleet of three black Toyota Land Cruiser 300 executive SUVs"
            referrerPolicy="no-referrer"
            className="h-full min-h-[220px] w-full object-cover"
          />
        </div>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="min-w-0 space-y-8">
          <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Institutional Service Capabilities
            </h2>
            <ul className="mt-5 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              {INSTITUTIONAL_CAPABILITIES.map((item, idx) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs tabular-nums text-[#9a7116]">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#b5892e]/30 bg-slate-50 p-7">
            <h2 className="text-sm font-semibold text-[#9a7116]">
              Institutional Procurement Capabilities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Velltron is positioned to participate in eligible government tenders, institutional
              procurement processes, framework agreements, corporate service contracts, and fleet
              maintenance procurement opportunities, subject to applicable registration, licensing,
              and qualification requirements.
            </p>
          </div>
        </div>

        <EnquiryForm
          mode="CORPORATE"
          title="Corporate & Institutional Proposal Enquiry"
          submitLabel="REQUEST A CORPORATE QUOTATION"
          defaultService="Corporate & Government Fleet Maintenance"
        />
      </div>
    </section>
  );
}

export function EastAfricaPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 lg:px-6 lg:py-20">
      <div className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
          Regional Coverage
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
          Specialist Automotive Engineering Across East Africa
        </h1>
        <p className="mt-3 text-base font-semibold text-[#9a7116]">
          One engineering partner. Regional automotive solutions.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Operating from our headquarters in Kampala, Uganda, Velltron Automotive Engineering Group
          serves clients across the wider East African market through specialist vehicle
          inspections, automotive engineering services, spare parts sourcing, technical assessments,
          and coordinated maintenance solutions.
        </p>
      </div>

      <RegionalMap />
    </section>
  );
}

const INSPECTION_SCOPE = [
  'Pre-purchase vehicle inspections',
  'Full multi-point mechanical inspections',
  'Engine condition assessments',
  'Transmission condition checks',
  'Electronic health reports & ECU fault scans',
  'Suspension and braking system inspections',
  'Accident and structural assessments',
  'Fleet condition inspections',
  'Insurance and valuation inspections',
];

const INSPECTION_WORKFLOW = [
  'Client submits vehicle details and location.',
  'Velltron reviews the inspection request.',
  'Client receives a written service proposal and quotation.',
  'An inspection appointment is arranged.',
  'A qualified engineer conducts the agreed inspection.',
  'Client receives a documented technical condition report.',
];

export function InspectionsPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-14 px-4 py-16 lg:px-6 lg:py-20">
      <div className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
          Technical Assessments
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
          Professional Vehicle Inspections & Technical Assessments
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Velltron offers pre-purchase, fleet, and valuation inspection bookings for clients across
          Uganda and East Africa. Inspection availability depends on location, vehicle access,
          engineer availability, and agreed scope.
        </p>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="min-w-0 space-y-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Inspection Scope
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {INSPECTION_SCOPE.map((item, idx) => (
                <li key={item} className="flex gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#9a7116]">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Inspection Workflow
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-slate-700">
              {INSPECTION_WORKFLOW.map((step, idx) => (
                <li key={step} className="flex gap-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#9a7116]">
                    0{idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <EnquiryForm
          mode="INSPECTION"
          title="Book a Vehicle Inspection"
          submitLabel="REQUEST AN INSPECTION"
          defaultService="Pre-purchase vehicle inspections"
        />
      </div>
    </section>
  );
}

export function SparePartsPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-14 px-4 py-16 lg:px-6 lg:py-20">
      <div className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
          Parts Procurement Division
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
          Specialist Automotive Parts Procurement & Supply
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Velltron Automotive Engineering Group sources genuine, OEM-equivalent, and quality-approved
          alternative spare parts strictly by Vehicle Identification Number (VIN), model
          specifications, and OE part compatibility.
        </p>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="min-w-0 space-y-6">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <img
              src={resolveAssetUrl('/assets/aistudio/Castle_Auto_spare_parts__Qatar_80eabbd4.jpg')}
              alt="Indexed automotive spare parts warehouse aisle stocked with Bosch and Textar components"
              referrerPolicy="no-referrer"
              className="h-56 w-full object-cover"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Parts Classification Transparency
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              <p>
                <strong className="text-[#0f1115]">Genuine Manufacturer Parts:</strong> Supplied in
                original automaker packaging matching OE part numbers.
              </p>
              <p>
                <strong className="text-[#0f1115]">OEM-Equivalent Parts:</strong> Produced by
                tier-1 original equipment suppliers meeting manufacturer engineering specifications.
              </p>
              <p>
                <strong className="text-[#0f1115]">Quality-Approved Alternative Parts:</strong>{' '}
                Clearly disclosed alternative components; never represented as genuine.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Supported Parts Categories
            </h2>
            <ul className="mt-4 grid gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
              {PARTS_CATEGORIES.map((cat, idx) => (
                <li key={cat} className="flex gap-2.5">
                  <span className="font-mono text-xs tabular-nums text-[#9a7116]">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <EnquiryForm
          mode="SPARE_PARTS"
          title="Spare Parts Quotation Enquiry"
          submitLabel="REQUEST SPARE PARTS"
          defaultService="Genuine manufacturer parts"
        />
      </div>
    </section>
  );
}

const LOGISTICS_STEPS = [
  'Vehicle collection coordination',
  'Cross-border transportation enquiries',
  'Delivery to Kampala facility',
  'Workshop intake and assessment',
  'Itemised repair & parts quotations',
  'Spare parts procurement',
  'Repair completion reporting',
  'Vehicle return transportation coordination',
];

const COST_FACTORS = [
  'Vehicle location',
  'Vehicle type and dimensions',
  'Distance',
  'Transportation method',
  'Border and customs requirements',
  'Insurance requirements',
  'Applicable taxes and duties',
  'Special handling requirements',
];

export function TransportationPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-14 px-4 py-16 lg:px-6 lg:py-20">
      <div className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
          Regional Workshop Logistics
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
          Your Vehicle. Our Engineering Facility. Coordinated Logistics.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Clients outside Kampala or across East Africa can request coordinated vehicle
          collection or cross-border delivery to our Kampala engineering workshop.
        </p>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="min-w-0 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Coordinated Logistics Workflow
            </h2>
            <ul className="mt-4 grid gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
              {LOGISTICS_STEPS.map((step, idx) => (
                <li key={step} className="flex gap-2.5">
                  <span className="font-mono text-xs tabular-nums text-[#9a7116]">0{idx + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#b5892e]/30 bg-slate-50 p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Transportation & Separate Cost Policy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Vehicle collection, recovery, cross-border transport, customs clearance, duties,
              taxes, insurance, permits, accommodation, and third-party logistics fees are separate
              from repair or inspection charges unless expressly included in a written quotation.
            </p>
            <p className="mt-4 text-xs font-semibold text-[#9a7116]">Total quotation depends on:</p>
            <ul className="mt-2 grid gap-1.5 text-xs text-slate-600 sm:grid-cols-2">
              {COST_FACTORS.map((f) => (
                <li key={f}>· {f}</li>
              ))}
            </ul>
          </div>
        </div>

        <EnquiryForm
          mode="TRANSPORT"
          title="Request Vehicle Collection or Kampala Transport"
          submitLabel="REQUEST VEHICLE COLLECTION"
          defaultService="Vehicle Collection & Transport to Kampala"
        />
      </div>
    </section>
  );
}

export function ContactPage() {
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    siteConfig.contact.mapsQuery
  )}&output=embed`;

  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 lg:px-6 lg:py-20">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
          Customer & Institutional Desk
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0f1115] md:text-4xl">
          Contact & Book With Velltron
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
          Book scheduled servicing, mechanical repairs, luxury car detailing, computer
          diagnostics, pre-purchase inspections, genuine spare parts quotations, or corporate fleet
          contracts.
        </p>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="min-w-0 space-y-6">
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
              Headquarters & Workshop Details
            </h2>
            <p className="font-semibold text-[#0f1115]">{siteConfig.name}</p>
            <p className="text-slate-600">{siteConfig.contact.address}</p>
            <p className="text-slate-500">Hours: {siteConfig.contact.hours}</p>
            {siteConfig.contact.phone && (
              <p className="text-slate-700">
                Telephone:{' '}
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="font-medium text-[#9a7116] hover:underline"
                >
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
              <p className="text-slate-700">
                Email:{' '}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-medium text-[#9a7116] hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            )}
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <iframe
              title="Velltron Kampala Workshop Location"
              src={mapUrl}
              className="h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <EnquiryForm
          mode="SERVICE"
          title="Book an Automotive Service or Submit Enquiry"
          submitLabel="CONTACT OUR ENGINEERING TEAM"
        />
      </div>
    </section>
  );
}
