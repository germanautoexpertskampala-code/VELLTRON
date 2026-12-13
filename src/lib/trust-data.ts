export type ReviewCategoryGroup =
  | 'GOVERNMENT_INSTITUTIONAL'
  | 'CORPORATE_FLEET'
  | 'PRIVATE_OWNERS';

export type CustomerCategoryOption =
  | 'Government institution'
  | 'Public institution'
  | 'Corporate organisation'
  | 'Fleet operator'
  | 'Private vehicle owner';

export type ReviewStatus = 'PENDING' | 'APPROVED' | 'HIDDEN' | 'REJECTED';

export interface ClientReviewItem {
  id: string;
  status: ReviewStatus;
  categoryGroup: ReviewCategoryGroup;
  customerCategory: CustomerCategoryOption;
  displayName: string;
  organizationName?: string;
  country: string;
  vehicleBrand?: string;
  serviceReceived: string;
  headline: string;
  feedback: string;
  photoUrl?: string;
  consentToPublish: boolean;
  isVerified: boolean;
  isSample: boolean;
  hasContactOnFile: boolean;
  submittedDate: string;
  verificationNotes?: string;
}

export interface CorporateStatItem {
  id: string;
  order: number;
  metricKey: string;
  numericTarget: number;
  displayValue: string;
  label: string;
  honestHeading: string;
  honestDescription: string;
  evidenceNote: string;
  isVerified: boolean;
}

export const DEFAULT_CORPORATE_STATS: CorporateStatItem[] = [
  {
    id: 'impact-audience-reach',
    order: 1,
    metricKey: 'audience_reach',
    numericTarget: 1000000,
    displayValue: '1,000,000+',
    label: 'Vehicle Views & Audience Reach',
    honestHeading: 'Audience Reach',
    honestDescription:
      'Luxury automotive media & audience visibility — never presented as vehicles repaired. Verify analytics to publish figure.',
    evidenceNote: 'Publish 1,000,000+ only if supported by verified digital analytics records.',
    isVerified: false,
  },
  {
    id: 'impact-vehicles-worked',
    order: 2,
    metricKey: 'vehicles_worked',
    numericTarget: 5000,
    displayValue: '5,000+',
    label: 'Vehicles Worked On',
    honestHeading: 'Engineering Standards',
    honestDescription:
      'Precision diagnostics, preventative servicing, and luxury repairs delivered to strict manufacturer standards.',
    evidenceNote: 'Publish 5,000+ only once verified against historical workshop job-card records.',
    isVerified: false,
  },
  {
    id: 'impact-gov-institutions',
    order: 3,
    metricKey: 'government_institutions',
    numericTarget: 3,
    displayValue: '3',
    label: 'Government Institutions Served',
    honestHeading: 'Institutional Fleet Support',
    honestDescription:
      'Structured maintenance planning, transparent quotations, and service accountability for public fleets.',
    evidenceNote: 'Publish 3 only once verified against authorised institutional service records.',
    isVerified: false,
  },
  {
    id: 'impact-east-africa',
    order: 4,
    metricKey: 'regional_vision',
    numericTarget: 8,
    displayValue: 'East Africa',
    label: 'Our Regional Automotive Vision',
    honestHeading: 'East Africa',
    honestDescription:
      'Headquartered in Kampala, coordinating luxury automotive engineering enquiries across 8 regional markets.',
    evidenceNote: 'Regional automotive vision statement (8 East African enquiry markets).',
    isVerified: true,
  },
];

// Factual verified platform numbers for immediate smooth scroll animation even while targets await verification
export const VERIFIED_FOUNDATION_METRICS = [
  {
    key: 'divisions',
    numericValue: 7,
    suffix: '',
    label: 'Engineering & Service Divisions',
  },
  {
    key: 'marques',
    numericValue: 28,
    suffix: '+',
    label: 'Luxury & Executive Marques',
  },
  {
    key: 'markets',
    numericValue: 8,
    suffix: '',
    label: 'East African Markets Targeted',
  },
];

export const DRAFT_SAMPLE_COMMENTS: ClientReviewItem[] = [
  {
    id: 'sample-comment-1',
    status: 'APPROVED',
    categoryGroup: 'PRIVATE_OWNERS',
    customerCategory: 'Private vehicle owner',
    displayName: 'Luxury Automotive Client',
    country: 'Uganda',
    serviceReceived: 'Automotive Care & Detailing',
    headline: 'Attention to Detail',
    feedback:
      'Professional automotive care, excellent attention to detail and a commitment to quality.',
    consentToPublish: true,
    isVerified: false,
    isSample: true,
    hasContactOnFile: false,
    submittedDate: 'Sample Copy',
    verificationNotes: 'Sample copy — replace with genuine customer comment in Admin.',
  },
  {
    id: 'sample-comment-2',
    status: 'APPROVED',
    categoryGroup: 'CORPORATE_FLEET',
    customerCategory: 'Corporate organisation',
    displayName: 'Corporate Fleet Perspective',
    country: 'Uganda',
    serviceReceived: 'Vehicle Maintenance & Diagnostics',
    headline: 'Diagnostics & Care',
    feedback:
      'A professional approach to vehicle maintenance, diagnostics and customer service.',
    consentToPublish: true,
    isVerified: false,
    isSample: true,
    hasContactOnFile: false,
    submittedDate: 'Sample Copy',
    verificationNotes: 'Sample copy — replace with genuine customer comment in Admin.',
  },
  {
    id: 'sample-comment-3',
    status: 'APPROVED',
    categoryGroup: 'GOVERNMENT_INSTITUTIONAL',
    customerCategory: 'Government institution',
    displayName: 'Engineering Standard',
    country: 'East Africa',
    serviceReceived: 'Automotive Engineering',
    headline: 'Workmanship & Reliability',
    feedback:
      'Quality workmanship and reliable automotive engineering make all the difference.',
    consentToPublish: true,
    isVerified: false,
    isSample: true,
    hasContactOnFile: false,
    submittedDate: 'Sample Copy',
    verificationNotes: 'Sample copy — replace with genuine customer comment in Admin.',
  },
];
