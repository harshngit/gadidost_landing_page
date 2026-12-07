export const navItems = [
  { id: 'home', label: 'Home', href: '/#home' },
  { id: 'platform', label: 'Platform', href: '/#platform' },
  { id: 'services', label: 'Services', href: '/#services' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
]

// Which nav item lights up while each page section is in view.
export const sectionToNav = {
  home: 'home',
  platform: 'platform',
  tracking: 'platform',
  services: 'services',
  faq: 'services',
  contact: 'contact',
}

export const footerColumns = [
  {
    title: 'Explore',
    items: [
      { label: 'Home', href: '/#home' },
      { label: 'Platform', href: '/#platform' },
      { label: 'Services', href: '/#services' },
    ],
  },
  {
    title: 'Platform',
    items: [
      { label: 'Book a Truck', link: 'booking' },
      { label: 'Login', link: 'login' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', link: 'privacy' },
      { label: 'Terms & Conditions', link: 'terms' },
    ],
  },
]
