/**
 * ReStyle Centralized Contact & Placeholder Configuration
 * -------------------------------------------------------
 * Update these values when official operational contact channels are ready.
 * Currently configured with explicit placeholders per brand guidelines.
 */
export const RESTYLE_CONTACT = {
  brandName: 'ReStyle',
  tagline: 'Waste into New Value.',
  positioning: 'Turning textile waste into new possibilities.',
  operationalRegion: 'Surabaya, Indonesia',
  operationalRegionNote: 'Wilayah awal operasional yang direncanakan',

  // Operational Admin Contact (Placeholders — update before production launch)
  adminName: 'ReStyle Operational Admin',
  whatsappDisplay: '+62 8XX-XXXX-XXXX (Placeholder — Nomor WhatsApp Resmi Menyusul)',
  whatsappUrl: 'https://wa.me/6280000000000?text=Halo%20ReStyle%20Operational%20Admin%2C%20saya%20ingin%20bertanya%20mengenai%20layanan%20ReStyle.',
  isWhatsAppPlaceholder: true,

  emailDisplay: 'admin@restyle-placeholder.id (Placeholder)',
  emailHref: 'mailto:admin@restyle-placeholder.id',

  instagramHandle: '@restyle.placeholder',
  instagramUrl: '#contact',

  tiktokHandle: '@restyle.placeholder',
  tiktokUrl: '#contact',
} as const;

export function buildWhatsAppInquiryUrl(topic: string, details?: string): string {
  const message = details
    ? `Halo ReStyle Operational Admin, saya ingin menanyakan perihal "${topic}": ${details}`
    : `Halo ReStyle Operational Admin, saya ingin terhubung terkait "${topic}".`;
  return `https://wa.me/6280000000000?text=${encodeURIComponent(message)}`;
}
