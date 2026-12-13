import { useState, FormEvent, ChangeEvent } from 'react';
import { CheckCircle2, AlertCircle, Upload, Mail, MessageCircle } from 'lucide-react';
import { z } from 'zod';
import {
  EAST_AFRICAN_MARKETS,
  PARTS_CATEGORIES,
  SERVICE_DIVISIONS,
} from '../lib/catalog-data';
import { siteConfig } from '../lib/site-config';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  saveLocalEnquiryFallback,
  validateLocalImageFile,
  type BookingSummaryInput,
} from '../lib/free-media';
import { useVelltron, type BookingChannelMode } from '../context/VelltronContext';

export type EnquiryMode = BookingChannelMode;

const SERVICE_OPTIONS = SERVICE_DIVISIONS.flatMap((div) => [
  `${div.title} (Division ${div.code})`,
  ...div.items.map((item) => item.name),
]);

const TIME_WINDOWS = [
  'Morning (08:00 – 11:00 EAT)',
  'Midday (11:00 – 14:00 EAT)',
  'Afternoon (14:00 – 17:30 EAT)',
  'Flexible / Urgent Priority',
];

const EnquirySchema = z.object({
  enquiryType: z.enum([
    'GENERAL',
    'SERVICE',
    'REPAIR',
    'DETAILING',
    'DIAGNOSTICS',
    'CORPORATE',
    'INSPECTION',
    'SPARE_PARTS',
    'TRANSPORT',
    'COUNTRY',
  ]),
  organizationName: z.string().max(150).optional(),
  contactName: z.string().min(2, 'Please enter your full name.').max(120),
  email: z
    .string()
    .email('Please enter a valid email address or leave blank.')
    .max(150)
    .optional(),
  phone: z.string().min(6, 'Please enter a valid telephone or WhatsApp number.').max(40),
  country: z.string().min(2).max(80),
  vehicleCount: z.number().int().min(1).max(10000).optional(),
  manufacturer: z.string().max(100).optional(),
  vehicleModel: z.string().max(100).optional(),
  modelYear: z.string().max(20).optional(),
  registrationNumber: z.string().max(30).optional(),
  vin: z.string().max(40).optional(),
  partNumber: z.string().max(80).optional(),
  partCategory: z.string().max(100).optional(),
  quantity: z.number().int().min(1).max(1000).optional(),
  selectedService: z.string().max(120).optional(),
  preferredDate: z.string().max(30).optional(),
  preferredTime: z.string().max(30).optional(),
  requiresTransport: z.boolean().optional(),
  requiredServices: z.string().max(400).optional(),
  message: z.string().min(5, 'Please describe your vehicle issue or service request.').max(3000),
});

// Pure client-side image validation (no paid server upload required)

const inputBaseClass =
  'w-full min-w-0 max-w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f1115] placeholder:text-slate-400 focus:border-[#b5892e] focus:outline-none focus:ring-2 focus:ring-[#b5892e]/20';

export function EnquiryForm({
  mode,
  title,
  submitLabel = 'Submit Booking Request',
  defaultCountry = 'Uganda',
  defaultService = '',
  defaultManufacturer = '',
  onSubmitted,
}: {
  mode: EnquiryMode;
  title: string;
  submitLabel?: string;
  defaultCountry?: string;
  defaultService?: string;
  defaultManufacturer?: string;
  onSubmitted?: (refId: string) => void;
}) {
  const { manufacturers } = useVelltron();
  const [submitting, setSubmitting] = useState(false);
  const [successInfo, setSuccessInfo] = useState<{
    refId: string;
    summary: BookingSummaryInput;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [attachmentFile, setAttachmentFile] = useState<File | null>(null);
  const [requiresTransport, setRequiresTransport] = useState(mode === 'TRANSPORT');

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;
    if (file) {
      const validationError = validateLocalImageFile(file);
      if (validationError) {
        setErrorMsg(validationError);
        setAttachmentFile(null);
        return;
      }
      setErrorMsg(null);
    }
    setAttachmentFile(file);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessInfo(null);

    const form = e.currentTarget;
    const fd = new FormData(form);
    if (String(fd.get('websiteHoneypot') || '').length > 0) {
      setSubmitting(false);
      return;
    }

    const optStr = (key: string) => {
      const val = String(fd.get(key) || '').trim();
      return val.length > 0 ? val : undefined;
    };
    const optInt = (key: string) => {
      const val = String(fd.get(key) || '').trim();
      if (!val) return undefined;
      const num = Number(val);
      return Number.isInteger(num) ? num : undefined;
    };

    const candidate = {
      enquiryType: mode,
      organizationName: optStr('organizationName'),
      contactName: String(fd.get('contactName') || '').trim(),
      email: optStr('email'),
      phone: String(fd.get('phone') || '').trim(),
      country: String(fd.get('country') || defaultCountry).trim(),
      vehicleCount: optInt('vehicleCount'),
      manufacturer: optStr('manufacturer'),
      vehicleModel: optStr('vehicleModel'),
      modelYear: optStr('modelYear'),
      registrationNumber: optStr('registrationNumber'),
      vin: optStr('vin'),
      partNumber: optStr('partNumber'),
      partCategory: optStr('partCategory'),
      quantity: optInt('quantity'),
      selectedService: optStr('selectedService'),
      preferredDate: optStr('preferredDate'),
      preferredTime: optStr('preferredTime'),
      requiresTransport,
      requiredServices: optStr('requiredServices'),
      message: String(fd.get('message') || '').trim(),
    };

    const parsed = EnquirySchema.safeParse(candidate);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || 'Please verify all required fields.';
      setErrorMsg(firstIssue);
      setSubmitting(false);
      return;
    }

    try {
      let attachmentNote: string | undefined;
      if (attachmentFile) {
        const validationError = validateLocalImageFile(attachmentFile);
        if (validationError) {
          setErrorMsg(validationError);
          setSubmitting(false);
          return;
        }
        attachmentNote = `Photo selected (${attachmentFile.name}) — please attach via Email or WhatsApp if visual inspection is needed.`;
      }

      const enquiryId = `vel-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      saveLocalEnquiryFallback(
        {
          id: enquiryId,
          status: 'NEW',
          createdAtIso: new Date().toISOString(),
          enquiryType: parsed.data.enquiryType,
          contactName: parsed.data.contactName,
          phone: parsed.data.phone,
          email: parsed.data.email,
          country: parsed.data.country,
          organizationName: parsed.data.organizationName,
          manufacturer: parsed.data.manufacturer,
          vehicleModel: parsed.data.vehicleModel,
          modelYear: parsed.data.modelYear,
          registrationNumber: parsed.data.registrationNumber,
          vin: parsed.data.vin,
          partNumber: parsed.data.partNumber,
          selectedService: parsed.data.selectedService,
          preferredDate: parsed.data.preferredDate,
          preferredTime: parsed.data.preferredTime,
          requiresTransport: parsed.data.requiresTransport,
          attachmentNote,
          message: parsed.data.message,
        },
        typeof window !== 'undefined' ? window.localStorage : null
      );

      setSuccessInfo({
        refId: enquiryId,
        summary: {
          ...parsed.data,
          attachmentNote,
        },
      });
      setAttachmentFile(null);
      form.reset();
      if (onSubmitted) onSubmitted(enquiryId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit booking right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="min-w-0 max-w-full space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
    >
      <div className="border-b border-slate-100 pb-3 pr-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9a7116]">
          Velltron Engineering Desk
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold text-[#0f1115]">{title}</h3>
      </div>

      {successInfo ? (
        <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <p className="font-semibold text-base">Booking Ready to Send on WhatsApp</p>
              <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                Reference <span className="font-mono font-semibold">{successInfo.refId}</span> is
                logged. Tap below to send your full booking details directly to Velltron WhatsApp (
                <span className="font-mono font-semibold">+256 707 989 994</span>).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {siteConfig.contact.whatsapp && (
              <a
                href={
                  buildWhatsAppHref(
                    siteConfig.contact.whatsapp,
                    successInfo.refId,
                    successInfo.summary
                  ) || '#'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send to WhatsApp (+256 707 989 994)</span>
              </a>
            )}
            <a
              href={buildMailtoHref(
                siteConfig.contact.email,
                successInfo.refId,
                successInfo.summary
              )}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-emerald-300 bg-white px-4 py-2.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
            >
              <Mail className="h-4 w-4" />
              <span>Send Copy via Email</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setSuccessInfo(null);
              setErrorMsg(null);
            }}
            className="text-xs font-semibold text-emerald-800 underline underline-offset-4 hover:text-[#0f1115]"
          >
            Submit another vehicle or booking enquiry
          </button>
        </div>
      ) : (
        <>
          <input type="text" name="websiteHoneypot" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid min-w-0 gap-3.5 md:grid-cols-2">
        {mode === 'CORPORATE' && (
          <input
            name="organizationName"
            required
            placeholder="Institution or Organisation Name *"
            className={`${inputBaseClass} md:col-span-2`}
          />
        )}

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Customer Full Name *
          </label>
          <input
            name="contactName"
            required
            placeholder="e.g. Samuel Mukasa"
            className={inputBaseClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Telephone / WhatsApp Number *
          </label>
          <input
            name="phone"
            required
            placeholder="e.g. +256 7XX XXX XXX"
            className={inputBaseClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Email Address <span className="text-slate-400">(Optional)</span>
          </label>
          <input
            name="email"
            type="email"
            placeholder="name@company.com"
            className={inputBaseClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">Country *</label>
          <select name="country" defaultValue={defaultCountry} className={inputBaseClass}>
            {EAST_AFRICAN_MARKETS.map((m) => (
              <option key={m.country} value={m.country}>
                {m.country}
              </option>
            ))}
            <option value="Other International">Other International Location</option>
          </select>
        </div>

        {mode === 'CORPORATE' && (
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Fleet Size (Vehicles)
            </label>
            <input
              name="vehicleCount"
              type="number"
              min={1}
              placeholder="e.g. 15"
              className={inputBaseClass}
            />
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Vehicle Make / Brand
          </label>
          <input
            name="manufacturer"
            list="velltron-mfr-list"
            defaultValue={defaultManufacturer}
            placeholder="e.g. Range Rover, Mercedes-Benz"
            className={inputBaseClass}
          />
          <datalist id="velltron-mfr-list">
            {manufacturers.map((m) => (
              <option key={m.id} value={m.name} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">Vehicle Model</label>
          <input
            name="vehicleModel"
            placeholder="e.g. Autobiography / S 680 / LC 300"
            className={inputBaseClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">Year</label>
          <input name="modelYear" placeholder="e.g. 2022" className={inputBaseClass} />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Registration Number <span className="text-slate-400">(Optional)</span>
          </label>
          <input name="registrationNumber" placeholder="e.g. UBQ 123X" className={inputBaseClass} />
        </div>

        <div className="min-w-0 md:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Service Required
          </label>
          <select
            name="selectedService"
            defaultValue={defaultService}
            className={inputBaseClass}
          >
            <option value="">Select primary service or category</option>
            {SERVICE_OPTIONS.map((svc, idx) => (
              <option key={`${svc}-${idx}`} value={svc}>
                {svc}
              </option>
            ))}
            <option value="Corporate & Government Fleet Maintenance">
              Corporate & Government Fleet Maintenance
            </option>
            <option value="Vehicle Collection & Transport to Kampala">
              Vehicle Collection & Transport to Kampala
            </option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Preferred Appointment Date
          </label>
          <input name="preferredDate" type="date" className={inputBaseClass} />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Preferred Time Window
          </label>
          <select name="preferredTime" defaultValue="" className={inputBaseClass}>
            <option value="">Any time window</option>
            {TIME_WINDOWS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        {(mode === 'SPARE_PARTS' || mode === 'INSPECTION' || mode === 'TRANSPORT') && (
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-600">
              VIN / Chassis Number <span className="text-slate-400">(Recommended for Parts)</span>
            </label>
            <input name="vin" placeholder="17-character VIN" className={inputBaseClass} />
          </div>
        )}

        {mode === 'SPARE_PARTS' && (
          <>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Part Number</label>
              <input
                name="partNumber"
                placeholder="OE part number (if known)"
                className={inputBaseClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Quantity</label>
              <input
                name="quantity"
                type="number"
                min={1}
                defaultValue={1}
                className={inputBaseClass}
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Spare Parts Category
              </label>
              <select name="partCategory" className={inputBaseClass}>
                <option value="">Select spare parts category</option>
                {PARTS_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">
          Problem Description / Notes *
        </label>
        <textarea
          name="message"
          required
          rows={3}
          placeholder={
            mode === 'SPARE_PARTS'
              ? 'Describe the required part(s), vehicle symptoms, and delivery requirements *'
              : 'Describe the vehicle symptoms, warning lights, servicing interval, or fleet scope *'
          }
          className={inputBaseClass}
        />
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={requiresTransport}
            onChange={(e) => setRequiresTransport(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#9a7116] focus:ring-[#b5892e]"
          />
          <span>
            <strong className="text-[#0f1115]">
              Request out-of-Kampala vehicle collection or cross-border transport quotation
            </strong>
            {requiresTransport && (
              <span className="mt-1 block text-[11px] leading-relaxed text-slate-600">
                Note: Vehicle collection, recovery, cross-border transport, customs clearance,
                duties, taxes, and transit insurance are billed separately under an itemised written
                quotation prior to dispatch.
              </span>
            )}
          </span>
        </label>
      </div>

      <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-600 transition hover:border-[#b5892e] hover:bg-white">
        <Upload className="h-4 w-4 shrink-0 text-[#9a7116]" />
        <span className="truncate">
          {attachmentFile
            ? `Attached: ${attachmentFile.name}`
            : 'Optional: Upload vehicle, dashboard warning, or part photo (JPEG, PNG, WebP up to 12MB)'}
        </span>
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {errorMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="min-h-[46px] w-full rounded-lg bg-[#0f1115] px-5 py-3 text-xs font-semibold tracking-wider text-white transition-colors hover:bg-[#9a7116] disabled:opacity-60"
      >
        {submitting ? 'Submitting Booking Request...' : submitLabel}
      </button>
        </>
      )}
    </form>
  );
}
