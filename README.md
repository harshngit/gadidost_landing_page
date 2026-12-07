# Gadi Dost — Landing Page

Marketing site for the Gadi Dost truck booking platform. React + Vite + Tailwind CSS v4 + Framer Motion + Lucide.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
src/
  App.jsx                 section order
  sections/               one file per page section: HeroSection, AnimatedBookingJourney,
                          TruckSelector, MobileAppShowcase, ShipmentTrackingDemo, …, Footer
  components/             shared UI: InteractiveRouteMap (SVG city map + route + truck),
                          Button/ActionLink, DeviceMockups, SectionHeading, Reveal,
                          Accordion, FeatureCard, Tabs helpers, PortalNotice, Logo, Container
  data/
    siteConfig.js         every outbound link + contact details (read from VITE_* env vars)
    content.js            section copy, truck categories, app screens, FAQs
    demo.js               illustrative routes, booking steps and tracking stages for the demos
    navigation.js         nav items, section → nav highlighting, footer columns
    media.js              screenshot + photo imports with alt text
  assets/screenshots/     the four real Gadi Dost mobile app screenshots (do not edit)
  assets/images/          truck and business photography
  styles/index.css        design tokens (@theme) and base styles
```

## Configuration

### Terms & Conditions

`/terms-and-conditions` uses the site's shared header, footer, and design tokens.
Edit its Gadi Dost-specific draft copy in `src/data/terms.js`. The reference
content's other-project branding and contact details are not used. Operator and
booking policy details remain unconfirmed, so the page is labelled as a draft.
The footer opens this page by default; `VITE_TERMS_URL` can override its URL.
Configure hosting to serve `index.html` for this route as well as `/contact`.

### Contact page demo

`/contact` provides a frontend-only enquiry form. Submissions are validated and
appended to `gadidost_contact_enquiries` in the current browser's localStorage.
Use fictional details: this is temporary demo storage and no enquiry is delivered.
Corrupted data is preserved and reported rather than overwritten. Storage errors
keep the form's values available for retry.

Replace `submitContactEnquiry` in `src/services/contactService.js` to integrate a
future contact API. No backend or email service is currently connected.

Run contact service checks with `node --test src/services/contactService.test.js`.
Configure production hosting to serve `index.html` for `/contact` (SPA fallback),
so direct links and refreshes work as they do on the Vite development server.

Copy `.env.example` to `.env` and fill in the portal URLs. Any link left empty opens a
clearly labelled “link coming soon” notice instead of a dead button. Contact email, phone and
social links only render when they are provided.

## Placeholders to replace

- **Logo**: `components/Logo.jsx` is a temporary text mark. Drop in the official logo file.
- **Photography**: `assets/images/*` are Unsplash-licensed stand-ins (representative, not Gadi Dost
  fleet). Replace them with owned photos using the same filenames.
- **Truck capacities**: set `capacity` on entries in `data/content.js` once verified figures are confirmed.
- **Screenshots**: the mobile screenshots are about 270 px wide. Higher-resolution exports with the
  same filenames will make them sharper.

## Screenshot policy

Only the four mobile app screenshots appear on the page. The desktop portal screenshots in
`reference/` explain the booking and tracking logic and are deliberately kept out of `src/`; the
booking journey and tracking sections are custom SVG/React demonstrations labelled as demos.
