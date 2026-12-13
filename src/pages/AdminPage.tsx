import { useState, useEffect, FormEvent, useCallback } from 'react';
import {
  Check,
  Trash2,
  Plus,
  AlertTriangle,
  Search,
  Database,
  Inbox,
  Images,
  SlidersHorizontal,
  Maximize2,
  X,
  BarChart3,
  ImagePlus,
} from 'lucide-react';
import { useVelltron } from '../context/VelltronContext';
import {
  CURATED_UPLOADED_VEHICLES,
  DEFAULT_SERVICE_SETTINGS,
  FACILITY_SUBCATEGORIES,
  GallerySectionType,
  INITIAL_MANUFACTURERS,
  ManufacturerGroup,
  SERVICING_SUBCATEGORIES,
  ServiceSettingItem,
  VehicleGalleryItem,
} from '../lib/catalog-data';
import {
  LOCAL_GALLERY_KEY,
  LOCAL_MANUFACTURERS_KEY,
  LOCAL_SERVICES_KEY,
  buildManualGalleryRecord,
  readLocalEnquiriesFallback,
  readLocalJson,
  updateLocalEnquiryStatus,
  writeLocalJson,
} from '../lib/free-media';
import { AdminImpactEditor } from '../components/AdminImpactEditor';
import { resolveAssetUrl } from '../lib/site-paths';

interface EnquiryRecord {
  id: string;
  enquiryType: string;
  status: 'NEW' | 'IN_REVIEW' | 'QUOTED' | 'CLOSED';
  organizationName?: string;
  contactName: string;
  email?: string;
  phone: string;
  country: string;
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
  attachmentUrl?: string;
  message: string;
}

const ALL_SUBCATEGORY_SUGGESTIONS = [
  ...FACILITY_SUBCATEGORIES.map((s) => s.title),
  ...SERVICING_SUBCATEGORIES.map((s) => s.title),
  'Luxury Sedan Showcase',
  'Executive SUV Showcase',
  'Supercar & GT Showcase',
  'German Performance Showcase',
  'Admin Review Queue',
];

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 72) || 'vehicle'
  );
}

function normalizeSection(val: unknown): GallerySectionType {
  if (
    val === 'BRAND_SHOWCASE' ||
    val === 'INSIDE_OUR_ENGINEERING_FACILITY' ||
    val === 'PREMIUM_VEHICLE_SERVICING_CARE' ||
    val === 'UNCATEGORISED'
  ) {
    return val;
  }
  return 'BRAND_SHOWCASE';
}

export function AdminPage() {
  const {
    manufacturers,
    serviceSettings,
    corporateStats,
    approvedReviews,
    refreshPublicCatalog,
  } = useVelltron();

  const [activeTab, setActiveTab] = useState<'IMAGES' | 'ENQUIRIES' | 'IMPACT' | 'SERVICES'>(
    'IMAGES'
  );
  const [images, setImages] = useState<VehicleGalleryItem[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingAdminData, setLoadingAdminData] = useState(false);

  const [addingAsset, setAddingAsset] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string[]>([]);
  const [previewItem, setPreviewItem] = useState<VehicleGalleryItem | null>(null);

  const [newAssetUrl, setNewAssetUrl] = useState('');
  const [newAssetSection, setNewAssetSection] = useState<GallerySectionType>('BRAND_SHOWCASE');
  const [newAssetSubcategory, setNewAssetSubcategory] = useState('Executive SUV Showcase');
  const [newAssetMfr, setNewAssetMfr] = useState('Range Rover');
  const [newAssetModel, setNewAssetModel] = useState('');
  const [newAssetServiceType, setNewAssetServiceType] = useState('Specialist Automotive Care');

  const [searchQ, setSearchQ] = useState('');
  const [filterMfr, setFilterMfr] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterGallery, setFilterGallery] = useState('ALL');

  const [newMfrName, setNewMfrName] = useState('');
  const [newMfrGroup, setNewMfrGroup] = useState<ManufacturerGroup>('EXECUTIVE');

  const storage = typeof window !== 'undefined' ? window.localStorage : null;

  const loadAdminCollections = useCallback(async () => {
    setLoadingAdminData(true);
    const loadedImgs = readLocalJson<VehicleGalleryItem[]>(
      LOCAL_GALLERY_KEY,
      CURATED_UPLOADED_VEHICLES,
      storage
    );
    setImages(loadedImgs);

    const localEnqs = readLocalEnquiriesFallback(storage).map(
      (item): EnquiryRecord => ({
        id: item.id,
        enquiryType: item.enquiryType,
        status: item.status,
        organizationName: item.organizationName,
        contactName: item.contactName,
        email: item.email,
        phone: item.phone,
        country: item.country,
        manufacturer: item.manufacturer,
        vehicleModel: item.vehicleModel,
        modelYear: item.modelYear,
        registrationNumber: item.registrationNumber,
        vin: item.vin,
        partNumber: item.partNumber,
        selectedService: item.selectedService,
        preferredDate: item.preferredDate,
        preferredTime: item.preferredTime,
        requiresTransport: item.requiresTransport,
        attachmentNote: item.attachmentNote,
        message: item.message,
      })
    );
    setEnquiries(localEnqs);
    setLoadingAdminData(false);
  }, [storage]);

  useEffect(() => {
    void loadAdminCollections();
  }, [loadAdminCollections]);

  async function seedCuratedAssets() {
    setSeeding(true);
    setUploadFeedback([]);
    writeLocalJson(LOCAL_MANUFACTURERS_KEY, INITIAL_MANUFACTURERS, storage);
    writeLocalJson(
      LOCAL_SERVICES_KEY,
      Object.fromEntries(DEFAULT_SERVICE_SETTINGS.map((s) => [s.id, s])),
      storage
    );
    writeLocalJson(LOCAL_GALLERY_KEY, CURATED_UPLOADED_VEHICLES, storage);
    setUploadFeedback([
      `Reset ${INITIAL_MANUFACTURERS.length} manufacturers, ${DEFAULT_SERVICE_SETTINGS.length} specialist service controls, and all ${CURATED_UPLOADED_VEHICLES.length} curated assets locally.`,
    ]);
    await Promise.all([loadAdminCollections(), refreshPublicCatalog()]);
    setSeeding(false);
  }

  async function handleAddManualAsset(e: FormEvent) {
    e.preventDefault();
    setAddingAsset(true);
    setUploadFeedback([]);

    try {
      const record = buildManualGalleryRecord({
        gallerySection: newAssetSection,
        subcategory: newAssetSubcategory,
        serviceType: newAssetServiceType,
        manufacturerName: newAssetMfr,
        modelName: newAssetModel || 'Specialist Vehicle',
        imageUrl: newAssetUrl,
      });

      const current = readLocalJson<VehicleGalleryItem[]>(
        LOCAL_GALLERY_KEY,
        CURATED_UPLOADED_VEHICLES,
        storage
      );
      writeLocalJson(LOCAL_GALLERY_KEY, [record, ...current], storage);

      setUploadFeedback([
        `Added "${record.title}" to ${record.gallerySection} (${record.status}). Approve below to publish.`,
      ]);
      setNewAssetUrl('');
      setNewAssetModel('');
      await loadAdminCollections();
    } catch (err) {
      setUploadFeedback([
        err instanceof Error ? err.message : 'Unable to add gallery photo record.',
      ]);
    } finally {
      setAddingAsset(false);
    }
  }

  async function handleAddManufacturer(e: FormEvent) {
    e.preventDefault();
    const clean = newMfrName.trim();
    if (clean.length < 2) return;
    const mfrSlug = slugify(clean);
    const current = readLocalJson(LOCAL_MANUFACTURERS_KEY, INITIAL_MANUFACTURERS, storage);
    if (!current.some((m) => m.slug === mfrSlug)) {
      writeLocalJson(
        LOCAL_MANUFACTURERS_KEY,
        [
          ...current,
          {
            id: mfrSlug,
            name: clean.slice(0, 80),
            slug: mfrSlug,
            group: newMfrGroup,
            isCustom: true,
            isActive: true,
          },
        ],
        storage
      );
    }
    setNewMfrName('');
    await refreshPublicCatalog();
  }

  async function saveImageRecord(id: string, patch: Partial<VehicleGalleryItem>) {
    const current = readLocalJson<VehicleGalleryItem[]>(
      LOCAL_GALLERY_KEY,
      CURATED_UPLOADED_VEHICLES,
      storage
    );
    const updated = current.map((item) =>
      item.id === id
        ? {
            ...item,
            status: patch.status ?? item.status,
            gallerySection: normalizeSection(patch.gallerySection ?? item.gallerySection),
            subcategory: String(patch.subcategory || item.subcategory || 'Showcase').slice(0, 80),
            serviceType: String(
              patch.serviceType || item.serviceType || 'Specialist Automotive Care'
            ).slice(0, 80),
            manufacturerName: String(
              patch.manufacturerName || item.manufacturerName || 'General Engineering'
            ).slice(0, 80),
            manufacturerSlug: slugify(patch.manufacturerName || item.manufacturerName || 'general-engineering'),
            modelName: String(patch.modelName || item.modelName || 'Automotive Subject').slice(0, 120),
            category: String(patch.category || item.category || 'Luxury Automotive').slice(0, 80),
            title: String(patch.title ?? item.title).slice(0, 140),
            altText: String(patch.altText ?? item.altText).slice(0, 240),
            caption: String(patch.caption ?? item.caption).slice(0, 400),
            filename: String(patch.filename ?? item.filename).slice(0, 160),
            imageUrl: String(patch.imageUrl ?? item.imageUrl).slice(0, 500),
            requiresConfirmation:
              patch.status === 'APPROVED' ? false : Boolean(patch.requiresConfirmation),
          }
        : item
    );
    writeLocalJson(LOCAL_GALLERY_KEY, updated, storage);
    await Promise.all([loadAdminCollections(), refreshPublicCatalog()]);
  }

  async function deleteImageRecord(id: string) {
    const current = readLocalJson<VehicleGalleryItem[]>(
      LOCAL_GALLERY_KEY,
      CURATED_UPLOADED_VEHICLES,
      storage
    );
    writeLocalJson(
      LOCAL_GALLERY_KEY,
      current.filter((item) => item.id !== id),
      storage
    );
    await Promise.all([loadAdminCollections(), refreshPublicCatalog()]);
  }

  async function updateEnquiryStatus(id: string, status: EnquiryRecord['status']) {
    updateLocalEnquiryStatus(id, status, storage);
    await loadAdminCollections();
  }

  async function saveServiceSetting(id: string, title: string, isAvailable: boolean, note: string) {
    const current = readLocalJson<Record<string, ServiceSettingItem>>(
      LOCAL_SERVICES_KEY,
      Object.fromEntries(DEFAULT_SERVICE_SETTINGS.map((s) => [s.id, s])),
      storage
    );
    current[id] = {
      id,
      title: title.slice(0, 120),
      isAvailable,
      availabilityNote: note.slice(0, 240),
    };
    writeLocalJson(LOCAL_SERVICES_KEY, current, storage);
    await refreshPublicCatalog();
  }

  const uncatCount = images.filter((i) => i.status === 'UNCATEGORISED').length;
  const pendingCount = images.filter((i) => i.status === 'PENDING').length;

  const filteredImages = images.filter((img) => {
    if (filterStatus !== 'ALL' && img.status !== filterStatus) return false;
    if (filterGallery !== 'ALL' && img.gallerySection !== filterGallery) return false;
    if (filterMfr !== 'ALL' && img.manufacturerName !== filterMfr) return false;
    if (searchQ.trim()) {
      const needle = searchQ.toLowerCase();
      const hay =
        `${img.manufacturerName} ${img.modelName} ${img.subcategory} ${img.serviceType} ${img.title} ${img.filename}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-12 lg:px-6">
      {/* Top Admin Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7116]">
            Administration Console
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#0f1115] md:text-3xl">
            Velltron Vehicle Gallery & Booking Manager
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('IMAGES')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'IMAGES' ? 'bg-[#0f1115] text-white' : 'text-slate-600 hover:text-[#0f1115]'
              }`}
            >
              <Images className="h-3.5 w-3.5" />
              <span>Images ({images.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ENQUIRIES')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'ENQUIRIES'
                  ? 'bg-[#0f1115] text-white'
                  : 'text-slate-600 hover:text-[#0f1115]'
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              <span>Bookings ({enquiries.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('IMPACT')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'IMPACT'
                  ? 'bg-[#0f1115] text-white'
                  : 'text-slate-600 hover:text-[#0f1115]'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Impact & Comments</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('SERVICES')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'SERVICES'
                  ? 'bg-[#0f1115] text-white'
                  : 'text-slate-600 hover:text-[#0f1115]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Specialist Toggles</span>
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'IMAGES' ? (
        <>
          {/* Upload Dropzone & Full 112-Asset Import */}
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={(e) => void handleAddManualAsset(e)}
              className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-8"
            >
              <div className="flex items-center gap-2.5">
                <ImagePlus className="h-5 w-5 text-[#9a7116]" />
                <div>
                  <h2 className="text-base font-semibold text-[#0f1115]">
                    Add Gallery Photograph (Free Static Asset / Image URL)
                  </h2>
                  <p className="text-xs text-slate-600">
                    Link any hosted HTTPS photograph or static <code className="font-mono">/assets/aistudio/...</code> path directly into Velltron galleries at zero API cost.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 text-xs sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-medium text-slate-600">
                    Image Path or HTTPS URL *
                  </label>
                  <input
                    required
                    value={newAssetUrl}
                    onChange={(e) => setNewAssetUrl(e.target.value)}
                    placeholder="e.g. /assets/aistudio/Mercedes_Benz_AMG_g63_ec167f21.jpg or https://..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[#0f1115]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-medium text-slate-600">Gallery Section</label>
                  <select
                    value={newAssetSection}
                    onChange={(e) => setNewAssetSection(e.target.value as GallerySectionType)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[#0f1115]"
                  >
                    <option value="BRAND_SHOWCASE">Brand Showcase</option>
                    <option value="INSIDE_OUR_ENGINEERING_FACILITY">Engineering Facility</option>
                    <option value="PREMIUM_VEHICLE_SERVICING_CARE">Servicing & Care</option>
                    <option value="UNCATEGORISED">Uncategorised / Review</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-medium text-slate-600">Subcategory</label>
                  <input
                    value={newAssetSubcategory}
                    list="velltron-subcat-list"
                    onChange={(e) => setNewAssetSubcategory(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[#0f1115]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-medium text-slate-600">Manufacturer</label>
                  <select
                    value={newAssetMfr}
                    onChange={(e) => setNewAssetMfr(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[#0f1115]"
                  >
                    <option value="General Engineering">General Engineering</option>
                    {manufacturers.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-medium text-slate-600">Model / Subject *</label>
                  <input
                    required
                    value={newAssetModel}
                    onChange={(e) => setNewAssetModel(e.target.value)}
                    placeholder="e.g. G 63 AMG / Diagnostic Bay"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[#0f1115]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-medium text-slate-600">Service Classification</label>
                  <input
                    value={newAssetServiceType}
                    onChange={(e) => setNewAssetServiceType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[#0f1115]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={addingAsset}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f1115] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9a7116] disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                <span>{addingAsset ? 'Adding Photo...' : 'Add to Gallery Review Queue'}</span>
              </button>

              {uploadFeedback.length > 0 && (
                <div className="space-y-1 text-left text-xs text-slate-700">
                  {uploadFeedback.map((m, idx) => (
                    <p key={idx} className="rounded border border-slate-200 bg-white px-3 py-1.5">
                      {m}
                    </p>
                  ))}
                </div>
              )}
            </form>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4">
              <div>
                <h2 className="text-sm font-semibold text-[#0f1115]">
                  Classified Visual Library ({CURATED_UPLOADED_VEHICLES.length} Assets)
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Reset all 28 supported manufacturers, 4 specialist service toggles, and all{' '}
                  {CURATED_UPLOADED_VEHICLES.length} visually audited images to default static
                  website settings in browser storage.
                </p>
              </div>
              <button
                type="button"
                disabled={seeding}
                onClick={() => void seedCuratedAssets()}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#b5892e] bg-[#b5892e]/10 px-4 py-2.5 text-xs font-semibold text-[#9a7116] transition hover:bg-[#b5892e]/20 disabled:opacity-50"
              >
                <Database className="h-4 w-4" />
                <span>
                  {seeding
                    ? 'Resetting Library...'
                    : `Reset All ${CURATED_UPLOADED_VEHICLES.length} Classified Assets`}
                </span>
              </button>
            </div>
          </div>

          {/* Dedicated Folder Tabs + Manufacturer Addition + Filters */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'ALL', label: `All Records (${images.length})` },
                  { id: 'UNCATEGORISED', label: `Uncategorised Review (${uncatCount})` },
                  { id: 'PENDING', label: `Pending Approval (${pendingCount})` },
                  { id: 'APPROVED', label: 'Approved & Published' },
                  { id: 'REJECTED', label: 'Rejected' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterStatus(tab.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                    filterStatus === tab.id
                      ? 'border-[#b5892e] bg-[#0f1115] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#b5892e]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-12">
              <form
                onSubmit={handleAddManufacturer}
                className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 lg:col-span-5"
              >
                <input
                  value={newMfrName}
                  onChange={(e) => setNewMfrName(e.target.value)}
                  placeholder="Add Manufacturer (e.g. Bugatti)"
                  className="min-w-[140px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0f1115]"
                />
                <select
                  value={newMfrGroup}
                  onChange={(e) => setNewMfrGroup(e.target.value as ManufacturerGroup)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#0f1115]"
                >
                  <option value="LUXURY">Luxury</option>
                  <option value="SUPERCAR">Supercar</option>
                  <option value="GERMAN">German</option>
                  <option value="EXECUTIVE">Executive</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0f1115] px-3 py-2 text-xs font-semibold text-white hover:bg-[#9a7116]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </button>
              </form>

              <div className="flex flex-wrap gap-2.5 lg:col-span-7">
                <div className="relative flex-1 min-w-[180px]">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Search model, subcategory, filename..."
                    className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-[#0f1115]"
                  />
                </div>
                <select
                  value={filterGallery}
                  onChange={(e) => setFilterGallery(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0f1115]"
                >
                  <option value="ALL">All Galleries</option>
                  <option value="BRAND_SHOWCASE">Brand Showcase</option>
                  <option value="INSIDE_OUR_ENGINEERING_FACILITY">Engineering Facility</option>
                  <option value="PREMIUM_VEHICLE_SERVICING_CARE">Servicing & Care</option>
                  <option value="UNCATEGORISED">Uncategorised</option>
                </select>
                <select
                  value={filterMfr}
                  onChange={(e) => setFilterMfr(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0f1115]"
                >
                  <option value="ALL">All Manufacturers</option>
                  <option value="General Engineering">General Engineering</option>
                  {manufacturers.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {loadingAdminData ? (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
              Loading gallery records...
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-600">
              No records in the gallery match the active filter. Upload new photographs above or
              click &ldquo;Import All {CURATED_UPLOADED_VEHICLES.length} Classified Assets&rdquo;
              to manage the entire audited library here.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredImages.map((img) => (
                <ImageReviewCard
                  key={`${img.id}-${img.status}-${img.gallerySection}-${img.title}`}
                  img={img}
                  manufacturers={manufacturers}
                  onPreview={() => setPreviewItem(img)}
                  onSave={(patch) => saveImageRecord(img.id, patch)}
                  onDelete={() => deleteImageRecord(img.id)}
                />
              ))}
            </div>
          )}
        </>
      ) : activeTab === 'ENQUIRIES' ? (
        /* Client Bookings & Enquiries Inbox */
        <div className="space-y-4">
          {enquiries.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-600">
              No bookings or enquiries logged yet. Submissions from service booking forms, corporate
              proposals, inspections, spare parts, and transport desks appear here.
            </div>
          ) : (
            enquiries.map((enq) => (
              <div
                key={enq.id}
                className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#9a7116]">{enq.enquiryType}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-700">{enq.country}</span>
                    <span className="text-slate-300">·</span>
                    <span className="font-mono text-slate-500">{enq.id}</span>
                  </div>
                  <select
                    value={enq.status}
                    onChange={(e) =>
                      void updateEnquiryStatus(enq.id, e.target.value as EnquiryRecord['status'])
                    }
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0f1115]"
                  >
                    <option value="NEW">New</option>
                    <option value="IN_REVIEW">In Review</option>
                    <option value="QUOTED">Quoted</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                </div>

                <div className="grid gap-2 text-sm sm:grid-cols-3">
                  <p className="font-semibold text-[#0f1115]">
                    {enq.contactName}
                    {enq.organizationName ? ` (${enq.organizationName})` : ''}
                  </p>
                  <p className="text-slate-700">{enq.phone}</p>
                  <p className="text-slate-500">{enq.email || 'No email provided'}</p>
                </div>

                {(enq.selectedService ||
                  enq.preferredDate ||
                  enq.manufacturer ||
                  enq.vehicleModel ||
                  enq.registrationNumber ||
                  enq.vin ||
                  enq.partNumber ||
                  enq.requiresTransport) && (
                  <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
                    {[
                      enq.selectedService && `Service: ${enq.selectedService}`,
                      enq.preferredDate && `Date: ${enq.preferredDate}`,
                      enq.preferredTime && `Time: ${enq.preferredTime}`,
                      enq.manufacturer,
                      enq.vehicleModel,
                      enq.modelYear,
                      enq.registrationNumber && `Reg: ${enq.registrationNumber}`,
                      enq.vin && `VIN: ${enq.vin}`,
                      enq.partNumber && `Part: ${enq.partNumber}`,
                      enq.requiresTransport && 'Transport Quote Requested',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}

                <p className="text-sm leading-relaxed text-slate-700">{enq.message}</p>

                {enq.attachmentNote && (
                  <p className="text-xs text-slate-500">{enq.attachmentNote}</p>
                )}

                {enq.attachmentUrl && (
                  <a
                    href={enq.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-semibold text-[#9a7116] hover:underline"
                  >
                    View Attached Photograph →
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      ) : activeTab === 'IMPACT' ? (
        <AdminImpactEditor
          stats={corporateStats}
          comments={approvedReviews}
          onRefresh={refreshPublicCatalog}
        />
      ) : (
        /* Configurable Specialist Service Availability Toggles */
        <div className="grid gap-6 md:grid-cols-2">
          {DEFAULT_SERVICE_SETTINGS.map((def) => {
            const current = serviceSettings[def.id] || def;
            return (
              <ServiceSettingCard
                key={def.id}
                setting={current}
                onSave={(isAvail, note) =>
                  saveServiceSetting(def.id, current.title, isAvail, note)
                }
              />
            );
          })}
        </div>
      )}

      {/* Lightbox Preview */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Close Preview"
              className="absolute right-3 top-3 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-white/90 text-[#0f1115]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={resolveAssetUrl(previewItem.imageUrl)}
              alt={previewItem.altText}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-full bg-[#0f1115] object-contain"
            />
            <div className="p-5 text-sm">
              <p className="font-semibold text-[#0f1115]">{previewItem.title}</p>
              <p className="mt-1 text-xs text-slate-600">{previewItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ServiceSettingCard({
  setting,
  onSave,
}: {
  setting: { id: string; title: string; isAvailable: boolean; availabilityNote: string };
  onSave: (isAvailable: boolean, note: string) => Promise<void>;
}) {
  const [isAvail, setIsAvail] = useState(setting.isAvailable);
  const [note, setNote] = useState(setting.availabilityNote);
  const [saving, setSaving] = useState(false);

  async function submit() {
    setSaving(true);
    await onSave(isAvail, note);
    setSaving(false);
  }

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-[#0f1115]">{setting.title}</h3>
          <p className="mt-1 text-xs text-slate-500">
            Controls public availability display on the Services directory.
          </p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={isAvail}
            onChange={(e) => setIsAvail(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#9a7116]"
          />
          <span>{isAvail ? 'Active' : 'Enquiry Only'}</span>
        </label>
      </div>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={2}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0f1115]"
      />
      <button
        type="button"
        disabled={saving}
        onClick={() => void submit()}
        className="rounded-lg bg-[#0f1115] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9a7116] disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Availability'}
      </button>
    </div>
  );
}

function ImageReviewCard({
  img,
  manufacturers,
  onPreview,
  onSave,
  onDelete,
}: {
  img: VehicleGalleryItem;
  manufacturers: { id: string; name: string }[];
  onPreview: () => void;
  onSave: (patch: Partial<VehicleGalleryItem>) => Promise<void>;
  onDelete: () => Promise<void>;
}) {
  const [gallerySection, setGallerySection] = useState<GallerySectionType>(img.gallerySection);
  const [subcategory, setSubcategory] = useState(img.subcategory);
  const [serviceType, setServiceType] = useState(img.serviceType);
  const [mfr, setMfr] = useState(img.manufacturerName);
  const [modelName, setModelName] = useState(img.modelName);
  const [title, setTitle] = useState(img.title);
  const [altText, setAltText] = useState(img.altText);
  const [caption, setCaption] = useState(img.caption);
  const [filename, setFilename] = useState(img.filename);
  const [imageUrl, setImageUrl] = useState(img.imageUrl);

  return (
    <div className="space-y-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span
            className={`font-semibold ${
              img.status === 'APPROVED'
                ? 'text-emerald-700'
                : img.status === 'REJECTED'
                ? 'text-red-600'
                : img.status === 'UNCATEGORISED'
                ? 'text-amber-700'
                : 'text-[#9a7116]'
            }`}
          >
            {img.status}
          </span>
          <span className="text-slate-300">·</span>
          <span className="font-mono text-slate-500">{img.filename}</span>
        </div>
        <span className="font-mono tabular-nums text-slate-500">
          {img.requiresConfirmation ? 'Review Requested' : 'Verified'}
        </span>
      </div>

      {img.requiresConfirmation && (
        <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>{img.aiNotes || 'Requires administrator verification.'}</span>
        </div>
      )}

      <div className="relative overflow-hidden rounded-xl bg-slate-100">
        <img
          src={resolveAssetUrl(img.imageUrl)}
          alt={img.altText}
          referrerPolicy="no-referrer"
          className="aspect-[16/10] w-full object-cover"
        />
        <button
          type="button"
          onClick={onPreview}
          aria-label="Preview Image"
          className="absolute right-2.5 top-2.5 rounded-lg bg-white/90 p-2 text-[#0f1115] shadow hover:bg-white"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid gap-2 text-xs sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-[11px] font-medium text-slate-500">Gallery Section</label>
          <select
            value={gallerySection}
            onChange={(e) => setGallerySection(e.target.value as GallerySectionType)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-[#0f1115]"
          >
            <option value="BRAND_SHOWCASE">Brand Showcase</option>
            <option value="INSIDE_OUR_ENGINEERING_FACILITY">Engineering Facility</option>
            <option value="PREMIUM_VEHICLE_SERVICING_CARE">Servicing & Care</option>
            <option value="UNCATEGORISED">Uncategorised / Review</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-medium text-slate-500">Subcategory</label>
          <input
            value={subcategory}
            list="velltron-subcat-list"
            onChange={(e) => setSubcategory(e.target.value)}
            placeholder="Subcategory"
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-[#0f1115]"
          />
          <datalist id="velltron-subcat-list">
            {ALL_SUBCATEGORY_SUGGESTIONS.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-medium text-slate-500">Manufacturer</label>
          <select
            value={mfr}
            onChange={(e) => setMfr(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-[#0f1115]"
          >
            <option value="General Engineering">General Engineering</option>
            {!manufacturers.some((m) => m.name === mfr) && mfr !== 'General Engineering' && (
              <option value={mfr}>{mfr}</option>
            )}
            {manufacturers.map((m) => (
              <option key={m.id} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-medium text-slate-500">
            Model / Subject
          </label>
          <input
            value={modelName}
            onChange={(e) => setModelName(e.target.value)}
            placeholder="Model or Workshop Subject"
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-[#0f1115]"
          />
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-medium text-slate-500">Service Type</label>
          <input
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            placeholder="Service classification"
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-[#0f1115]"
          />
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-medium text-slate-500">SEO Filename</label>
          <input
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            placeholder="SEO filename"
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-[#0f1115]"
          />
        </div>
      </div>

      <input
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        placeholder="Image Path or HTTPS URL"
        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs text-[#0f1115]"
      />
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="SEO Image Title"
        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#0f1115]"
      />
      <input
        value={altText}
        onChange={(e) => setAltText(e.target.value)}
        placeholder="SEO Alt Text"
        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#0f1115]"
      />
      <textarea
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        rows={2}
        placeholder="Editorial Caption"
        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#0f1115]"
      />

      <div className="flex flex-wrap gap-2 pt-1">
        <button
          type="button"
          onClick={() =>
            void onSave({
              ...img,
              status: gallerySection === 'UNCATEGORISED' ? 'UNCATEGORISED' : 'APPROVED',
              gallerySection,
              subcategory,
              serviceType,
              manufacturerName: mfr,
              modelName,
              title,
              altText,
              caption,
              filename,
              imageUrl,
            })
          }
          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
        >
          <Check className="h-3.5 w-3.5" />
          <span>Approve & Publish</span>
        </button>

        <button
          type="button"
          onClick={() =>
            void onSave({
              ...img,
              status: 'UNCATEGORISED',
              gallerySection: 'UNCATEGORISED',
              subcategory,
              serviceType,
              manufacturerName: mfr,
              modelName,
              title,
              altText,
              caption,
              filename,
              imageUrl,
            })
          }
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#b5892e]"
        >
          Send to Review
        </button>

        <button
          type="button"
          onClick={() =>
            void onSave({
              ...img,
              status: 'REJECTED',
              gallerySection,
              subcategory,
              serviceType,
              manufacturerName: mfr,
              modelName,
              title,
              altText,
              caption,
              filename,
              imageUrl,
            })
          }
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-red-400 hover:text-red-700"
        >
          Reject
        </button>

        <button
          type="button"
          onClick={() => void onDelete()}
          className="ml-auto inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}
