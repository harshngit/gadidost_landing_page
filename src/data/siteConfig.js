// Central place for every outbound link and business detail.
// Values come from Vite env vars (see .env.example). An empty value shows a
// clearly labelled "coming soon" notice instead of a dead button, and a value
// starting with "#" scrolls to that section on this page.
const env = import.meta.env

export const siteConfig = {
  brandName: 'Gadi Dost',
  tagline: 'A digital truck booking platform designed to simplify goods transportation.',

  links: {
    booking: { label: 'Book a Truck', href: env.VITE_BOOKING_URL || 'https://client.gadidost.com' },
    downloadApp: { label: 'Download Android App', href: 'https://play.google.com/store/apps/details?id=com.gadidost.play&hl=en_IN' },
    login: { label: 'Login', href: env.VITE_LOGIN_URL || '' },
    myBookings: { label: 'My Bookings', href: env.VITE_MY_BOOKINGS_URL || '' },
    trackShipment: { label: 'Track Shipment', href: env.VITE_TRACK_SHIPMENT_URL || '' },
    privacy: { label: 'Privacy Policy', href: env.VITE_PRIVACY_URL || '' },
    terms: { label: 'Terms & Conditions', href: env.VITE_TERMS_URL || '/terms-and-conditions' },
    platform: { label: 'Explore the Platform', href: '#platform' },
  },

  // Shown only when provided — never fabricated.
  contact: {
    email: env.VITE_CONTACT_EMAIL || '',
    phone: env.VITE_CONTACT_PHONE || '',
  },

  // Add real profiles here, e.g. { label: 'LinkedIn', href: 'https://…' }
  social: [],
}
