import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  CURATED_UPLOADED_VEHICLES,
  DEFAULT_SERVICE_SETTINGS,
  INITIAL_MANUFACTURERS,
  ManufacturerItem,
  ServiceSettingItem,
  VehicleGalleryItem,
} from '../lib/catalog-data';
import {
  ClientReviewItem,
  CorporateStatItem,
  DEFAULT_CORPORATE_STATS,
  DRAFT_SAMPLE_COMMENTS,
} from '../lib/trust-data';
import { loadLocalWebsiteState } from '../lib/free-media';

export type BookingChannelMode =
  | 'GENERAL'
  | 'SERVICE'
  | 'REPAIR'
  | 'DETAILING'
  | 'DIAGNOSTICS'
  | 'CORPORATE'
  | 'INSPECTION'
  | 'SPARE_PARTS'
  | 'TRANSPORT'
  | 'COUNTRY';

export interface BookingModalConfig {
  mode: BookingChannelMode;
  title: string;
  submitLabel: string;
  defaultService?: string;
  defaultManufacturer?: string;
  defaultCountry?: string;
}

interface VelltronContextValue {
  manufacturers: ManufacturerItem[];
  approvedGallery: VehicleGalleryItem[];
  serviceSettings: Record<string, ServiceSettingItem>;
  approvedReviews: ClientReviewItem[];
  corporateStats: CorporateStatItem[];
  loadingCatalog: boolean;
  bookingModal: BookingModalConfig | null;
  openBookingModal: (config: BookingModalConfig) => void;
  closeBookingModal: () => void;
  refreshPublicCatalog: () => Promise<void>;
}

const VelltronContext = createContext<VelltronContextValue | null>(null);

const PUBLIC_CURATED_APPROVED = CURATED_UPLOADED_VEHICLES.filter(
  (v) => v.status === 'APPROVED'
);

const DEFAULT_SETTINGS_MAP: Record<string, ServiceSettingItem> = Object.fromEntries(
  DEFAULT_SERVICE_SETTINGS.map((s) => [s.id, s])
);

function getInitialWebsiteState() {
  const storage = typeof window !== 'undefined' ? window.localStorage : null;
  const state = loadLocalWebsiteState(
    {
      manufacturers: INITIAL_MANUFACTURERS,
      gallery: CURATED_UPLOADED_VEHICLES,
      serviceSettings: DEFAULT_SETTINGS_MAP,
      stats: DEFAULT_CORPORATE_STATS,
      reviews: DRAFT_SAMPLE_COMMENTS,
    },
    storage
  );
  return {
    manufacturers: state.manufacturers.filter((m) => m.isActive),
    approvedGallery: state.gallery.filter((v) => v.status === 'APPROVED'),
    serviceSettings: state.serviceSettings,
    approvedReviews: state.reviews.filter((r) => r.status === 'APPROVED').slice(0, 6),
    corporateStats: [...state.stats].sort((a, b) => a.order - b.order),
  };
}

export function VelltronProvider({ children }: { children: React.ReactNode }) {
  const [initial] = useState(getInitialWebsiteState);
  const [manufacturers, setManufacturers] = useState<ManufacturerItem[]>(initial.manufacturers);
  const [approvedGallery, setApprovedGallery] = useState<VehicleGalleryItem[]>(
    initial.approvedGallery.length > 0 ? initial.approvedGallery : PUBLIC_CURATED_APPROVED
  );
  const [serviceSettings, setServiceSettings] = useState<Record<string, ServiceSettingItem>>(
    initial.serviceSettings
  );
  const [approvedReviews, setApprovedReviews] = useState<ClientReviewItem[]>(
    initial.approvedReviews.length > 0 ? initial.approvedReviews : DRAFT_SAMPLE_COMMENTS
  );
  const [corporateStats, setCorporateStats] = useState<CorporateStatItem[]>(initial.corporateStats);
  const [bookingModal, setBookingModal] = useState<BookingModalConfig | null>(null);

  const openBookingModal = useCallback((config: BookingModalConfig) => {
    setBookingModal(config);
  }, []);

  const closeBookingModal = useCallback(() => {
    setBookingModal(null);
  }, []);

  const refreshPublicCatalog = useCallback(async () => {
    const next = getInitialWebsiteState();
    setManufacturers(next.manufacturers);
    setApprovedGallery(
      next.approvedGallery.length > 0 ? next.approvedGallery : PUBLIC_CURATED_APPROVED
    );
    setServiceSettings(next.serviceSettings);
    setApprovedReviews(
      next.approvedReviews.length > 0 ? next.approvedReviews : DRAFT_SAMPLE_COMMENTS
    );
    setCorporateStats(next.corporateStats);
  }, []);

  return (
    <VelltronContext.Provider
      value={{
        manufacturers,
        approvedGallery,
        serviceSettings,
        approvedReviews,
        corporateStats,
        loadingCatalog: false,
        bookingModal,
        openBookingModal,
        closeBookingModal,
        refreshPublicCatalog,
      }}
    >
      {children}
    </VelltronContext.Provider>
  );
}

export function useVelltron() {
  const ctx = useContext(VelltronContext);
  if (!ctx) {
    throw new Error('useVelltron must be used within VelltronProvider.');
  }
  return ctx;
}
