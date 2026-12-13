import type {
  GallerySectionType,
  ManufacturerItem,
  ServiceSettingItem,
  VehicleGalleryItem,
} from './catalog-data';
import type { ClientReviewItem, CorporateStatItem } from './trust-data';

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

export const MAX_IMAGE_BYTES = 12 * 1024 * 1024;
export const LOCAL_ENQUIRIES_KEY = 'velltron_local_enquiries_v1';
export const LOCAL_GALLERY_KEY = 'velltron_local_gallery_v1';
export const LOCAL_MANUFACTURERS_KEY = 'velltron_local_manufacturers_v1';
export const LOCAL_SERVICES_KEY = 'velltron_local_services_v1';
export const LOCAL_STATS_KEY = 'velltron_local_stats_v1';
export const LOCAL_REVIEWS_KEY = 'velltron_local_reviews_v1';

export function slugifyText(input: string, fallback = 'velltron-vehicle'): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 72) || fallback
  );
}

export function validateLocalImageFile(file: { type: string; size: number }): string | null {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    return 'Unsupported format. Please use JPEG, JPG, PNG, or WebP.';
  }
  if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) {
    return 'Image size must be between 1 byte and 12MB.';
  }
  return null;
}

export interface BookingSummaryInput {
  enquiryType: string;
  contactName: string;
  phone: string;
  email?: string;
  country: string;
  organizationName?: string;
  manufacturer?: string;
  vehicleModel?: string;
  modelYear?: string;
  registrationNumber?: string;
  vin?: string;
  partNumber?: string;
  selectedService?: string;
  preferredDate?: string;
  preferredTime?: string;
  requiresTransport?: boolean;
  attachmentNote?: string;
  message: string;
}

export function buildBookingHandoffSummary(refId: string, data: BookingSummaryInput): string {
  const lines = [
    `Velltron Automotive Engineering Group — Booking Reference: ${refId}`,
    `Channel: ${data.enquiryType}`,
    `Name: ${data.contactName}`,
    data.organizationName ? `Organisation: ${data.organizationName}` : '',
    `Phone / WhatsApp: ${data.phone}`,
    data.email ? `Email: ${data.email}` : '',
    `Country: ${data.country}`,
    data.manufacturer || data.vehicleModel
      ? `Vehicle: ${[data.manufacturer, data.vehicleModel, data.modelYear].filter(Boolean).join(' ')}`
      : '',
    data.registrationNumber ? `Registration: ${data.registrationNumber}` : '',
    data.vin ? `VIN: ${data.vin}` : '',
    data.partNumber ? `Part Number: ${data.partNumber}` : '',
    data.selectedService ? `Service: ${data.selectedService}` : '',
    data.preferredDate ? `Preferred Date: ${data.preferredDate}` : '',
    data.preferredTime ? `Preferred Time: ${data.preferredTime}` : '',
    data.requiresTransport ? 'Transport Quotation: Requested' : '',
    data.attachmentNote ? `Photo Note: ${data.attachmentNote}` : '',
    `Notes: ${data.message}`,
  ];
  return lines.filter(Boolean).join('\n');
}

export function buildMailtoHref(
  recipientEmail: string,
  refId: string,
  data: BookingSummaryInput
): string {
  const subject = encodeURIComponent(
    `[Velltron ${data.enquiryType}] Booking Request ${refId} - ${data.contactName}`
  );
  const body = encodeURIComponent(buildBookingHandoffSummary(refId, data));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function buildWhatsAppHref(
  whatsappNumber: string,
  refId: string,
  data: BookingSummaryInput
): string | null {
  const digits = whatsappNumber.replace(/[^0-9]/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(buildBookingHandoffSummary(refId, data));
  return `https://wa.me/${digits}?text=${text}`;
}

export interface StoredLocalEnquiry extends BookingSummaryInput {
  id: string;
  status: 'NEW' | 'IN_REVIEW' | 'QUOTED' | 'CLOSED';
  createdAtIso: string;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function readLocalJson<T>(
  key: string,
  fallback: T,
  storage?: StorageLike | null
): T {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeLocalJson<T>(
  key: string,
  value: T,
  storage?: StorageLike | null
): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function readLocalEnquiriesFallback(storage?: StorageLike | null): StoredLocalEnquiry[] {
  const parsed = readLocalJson<unknown>(LOCAL_ENQUIRIES_KEY, [], storage);
  return Array.isArray(parsed) ? (parsed as StoredLocalEnquiry[]) : [];
}

export function saveLocalEnquiryFallback(
  record: StoredLocalEnquiry,
  storage?: StorageLike | null
): StoredLocalEnquiry[] {
  const existing = readLocalEnquiriesFallback(storage);
  const next = [record, ...existing.filter((item) => item.id !== record.id)].slice(0, 50);
  writeLocalJson(LOCAL_ENQUIRIES_KEY, next, storage);
  return next;
}

export function updateLocalEnquiryStatus(
  id: string,
  status: StoredLocalEnquiry['status'],
  storage?: StorageLike | null
): StoredLocalEnquiry[] {
  const existing = readLocalEnquiriesFallback(storage);
  const next = existing.map((item) => (item.id === id ? { ...item, status } : item));
  writeLocalJson(LOCAL_ENQUIRIES_KEY, next, storage);
  return next;
}

export function loadLocalWebsiteState(
  defaults: {
    manufacturers: ManufacturerItem[];
    gallery: VehicleGalleryItem[];
    serviceSettings: Record<string, ServiceSettingItem>;
    stats: CorporateStatItem[];
    reviews: ClientReviewItem[];
  },
  storage?: StorageLike | null
) {
  const manufacturers = readLocalJson<ManufacturerItem[]>(
    LOCAL_MANUFACTURERS_KEY,
    defaults.manufacturers,
    storage
  );
  const gallery = readLocalJson<VehicleGalleryItem[]>(
    LOCAL_GALLERY_KEY,
    defaults.gallery,
    storage
  );
  const serviceSettings = readLocalJson<Record<string, ServiceSettingItem>>(
    LOCAL_SERVICES_KEY,
    defaults.serviceSettings,
    storage
  );
  const stats = readLocalJson<CorporateStatItem[]>(LOCAL_STATS_KEY, defaults.stats, storage);
  const reviews = readLocalJson<ClientReviewItem[]>(
    LOCAL_REVIEWS_KEY,
    defaults.reviews,
    storage
  );

  return {
    manufacturers: Array.isArray(manufacturers) && manufacturers.length > 0 ? manufacturers : defaults.manufacturers,
    gallery: Array.isArray(gallery) && gallery.length > 0 ? gallery : defaults.gallery,
    serviceSettings: serviceSettings && typeof serviceSettings === 'object' ? { ...defaults.serviceSettings, ...serviceSettings } : defaults.serviceSettings,
    stats: Array.isArray(stats) && stats.length > 0 ? stats : defaults.stats,
    reviews: Array.isArray(reviews) && reviews.length > 0 ? reviews : defaults.reviews,
  };
}

export interface ManualGalleryInput {
  id?: string;
  gallerySection: GallerySectionType;
  subcategory: string;
  serviceType: string;
  manufacturerName: string;
  modelName: string;
  estimatedYear?: string;
  imageUrl: string;
  title?: string;
  caption?: string;
  altText?: string;
}

export function buildManualGalleryRecord(input: ManualGalleryInput): VehicleGalleryItem {
  const cleanUrl = input.imageUrl.trim();
  if (!cleanUrl || cleanUrl.length < 5 || cleanUrl.length > 500) {
    throw new Error('Please provide a valid image path or HTTPS URL (5 to 500 characters).');
  }
  const mfrName = (input.manufacturerName || 'General Engineering').trim().slice(0, 80);
  const mfrSlug = slugifyText(mfrName, 'general-engineering');
  const modelName = (input.modelName || 'Automotive Subject').trim().slice(0, 120);
  const subcat = (input.subcategory || 'Showcase').trim().slice(0, 80);
  const serviceType = (input.serviceType || 'Specialist Automotive Care').trim().slice(0, 80);
  const baseSlug = slugifyText(`${mfrName}-${modelName}`, 'velltron-asset');
  const filename = cleanUrl.split('/').pop()?.slice(0, 160) || `${baseSlug}.jpg`;

  const title = (input.title || `${mfrName} ${modelName} — ${subcat}`).trim().slice(0, 140);
  const caption = (
    input.caption ||
    `${mfrName} ${modelName} documented under ${subcat} at Velltron Automotive Engineering Group.`
  )
    .trim()
    .slice(0, 400);
  const altText = (input.altText || `${mfrName} ${modelName} ${subcat}`).trim().slice(0, 240);

  return {
    id: input.id || `veh-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    status: input.gallerySection === 'UNCATEGORISED' ? 'UNCATEGORISED' : 'PENDING',
    gallerySection: input.gallerySection,
    subcategory: subcat,
    serviceType,
    manufacturerName: mfrName,
    manufacturerSlug: mfrSlug,
    modelName,
    generation: 'Unknown',
    variant: 'Unknown',
    bodyType: input.gallerySection === 'BRAND_SHOWCASE' ? 'Luxury Vehicle' : 'Engineering Bay',
    category: subcat,
    estimatedYear: (input.estimatedYear || 'Unknown').trim().slice(0, 30),
    distinctiveFeatures: [],
    confidence: 1,
    requiresConfirmation: false,
    aiNotes: 'Added manually via Free Gallery Manager',
    title,
    caption,
    altText,
    filename: filename.length >= 3 ? filename : `${baseSlug}.jpg`,
    imageUrl: cleanUrl,
  };
}
