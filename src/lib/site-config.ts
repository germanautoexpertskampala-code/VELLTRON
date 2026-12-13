export const siteConfig = {
  name: 'VELLTRON AUTOMOTIVE ENGINEERING GROUP',
  shortName: 'VELLTRON',
  primarySlogan: 'PRECISION · PERFORMANCE · PRESTIGE',
  secondarySlogan: 'ENGINEERING EXCELLENCE WITHOUT COMPROMISE.',
  heroHeadline: 'ADVANCED AUTOMOTIVE ENGINEERING. UNCOMPROMISING EXCELLENCE.',
  heroSupportingCopy:
    'Velltron Automotive Engineering Group delivers specialist automotive engineering, luxury vehicle repairs, professional servicing, engine diagnostics, luxury car detailing, vehicle inspections, genuine and OEM spare parts sourcing, and corporate fleet solutions across East Africa.',
  positioning: 'International Luxury Automotive Engineering & Fleet Solutions',
  headquarters: 'Kampala, Uganda',
  bootstrappedAdminEmail: 'germanautoexpertskampala@gmail.com',
  contact: {
    phone: import.meta.env.VITE_PHONE_NUMBER || '+256 707 989 994',
    whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '256707989994',
    email: import.meta.env.VITE_CONTACT_EMAIL || 'germanautoexpertskampala@gmail.com',
    address: import.meta.env.VITE_WORKSHOP_ADDRESS || 'Kampala, Uganda',
    hours: import.meta.env.VITE_BUSINESS_HOURS || 'Monday – Saturday · 08:00 – 18:00 EAT',
    mapsQuery: import.meta.env.VITE_GOOGLE_MAPS_QUERY || 'Kampala,Uganda',
  },
  logoPath: '/assets/aistudio/Velltron_Gold_Automotive_Emblem_dade6618.png',
};
