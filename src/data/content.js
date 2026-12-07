import {
  Boxes,
  Building2,
  Factory,
  FileText,
  MapPinned,
  MonitorSmartphone,
  MousePointerClick,
  Package,
  Store,
  Truck,
  Warehouse,
} from 'lucide-react'
import { photos, screens } from './media'

export const heroBenefits = [
  { icon: MousePointerClick, label: 'Easy Truck Booking' },
  { icon: Truck, label: 'Multiple Truck Options' },
  { icon: MapPinned, label: 'Shipment Tracking' },
]

// Capacities are intentionally left empty: add verified figures from the
// product (e.g. capacity: '500 kg') and they will render automatically.
export const truckCategories = [
  {
    id: '3-wheeler',
    name: '3 Wheeler',
    image: photos.truck3Wheeler,
    description: 'For compact goods movement and smaller cargo loads.',
    bestFor: ['Short local trips', 'Parcels and small consignments', 'Narrow city lanes'],
    capacity: null,
  },
  {
    id: 'tata-ace',
    name: 'Tata Ace',
    image: photos.truckSmallCommercial,
    description: 'For local commercial deliveries and small business transportation.',
    bestFor: ['Shop and store replenishment', 'Local business deliveries', 'Light commercial loads'],
    capacity: null,
  },
  {
    id: 'commercial',
    name: 'Commercial Trucks',
    image: photos.truckCommercial,
    description: 'Larger truck types for heavier or bulkier business shipments.',
    bestFor: ['Bulk and inventory movement', 'Business-to-business shipments', 'Larger cargo volumes'],
    capacity: null,
    // Configure additional truck types shown in the product here.
    variants: ['32ft SXL'],
  },
  {
    id: 'part-truck',
    name: 'Part Truck',
    image: photos.truckPartLoad,
    description: 'For transportation requirements that do not need an entire truck.',
    bestFor: ['Smaller shipments', 'Partial loads', 'Flexible goods movement'],
    capacity: null,
  },
]

export const whyFeatures = [
  { icon: MousePointerClick, title: 'Simple Online Booking', text: 'Arrange truck transportation through a structured digital booking process.' },
  { icon: Truck, title: 'Multiple Truck Options', text: 'Explore truck types based on shipment requirements.' },
  { icon: Boxes, title: 'Full & Part Truck', text: 'Choose a booking type that matches your transportation needs.' },
  { icon: MapPinned, title: 'Shipment Visibility', text: 'Access tracking information and transportation updates.' },
  { icon: FileText, title: 'Booking Management', text: 'Review your past and current bookings through the platform.' },
  { icon: MonitorSmartphone, title: 'Web & Mobile Access', text: 'Manage transport requirements across supported digital interfaces.' },
]

export const mobileScreens = [
  {
    id: 'book',
    tab: 'Book Trucks',
    screen: screens.mobileHome,
    title: 'Start a booking in seconds',
    text: 'Pick Full truck or Part truck, enter loading and unloading locations, and tap Book any truck.',
    bullets: ['Full truck and Part truck toggle', 'Loading and unloading search', 'One clear booking action'],
  },
  {
    id: 'find',
    tab: 'Find Trucks',
    screen: screens.mobileChooseTrucks,
    title: 'Choose the truck that fits',
    text: 'Browse truck types on a live map view, pick an open or closed structure and set your search radius.',
    bullets: ['Truck types such as 3 Wheeler and Tata Ace', 'Optional open or closed structure', 'Adjustable search radius'],
  },
  {
    id: 'bookings',
    tab: 'My Bookings',
    screen: screens.mobileMyBookings,
    title: 'Every booking in one list',
    text: 'Review past and current bookings with truck type, amount, status and route at a glance.',
    bullets: ['Booking status labels', 'Pickup and drop addresses', 'Export and new booking actions'],
  },
  {
    id: 'details',
    tab: 'Booking Details',
    screen: screens.mobileBookingDetails,
    title: 'All the details, on the go',
    text: 'Open any booking to see its ID, status, pickup and drop, the route map, and invoice and notification options.',
    bullets: ['Booking ID and status', 'Invoice, email and notify', 'Route map view'],
  },
]

export const useCases = [
  { icon: Store, title: 'Retail Businesses', text: 'Transportation for stock replenishment and goods movement.', image: photos.useRetail },
  { icon: Building2, title: 'Wholesalers & Distributors', text: 'Arrange transportation for inventory and business shipments.', image: photos.useWholesale },
  { icon: Factory, title: 'Manufacturers', text: 'Support the movement of finished goods and materials.', image: photos.useManufacturing },
  { icon: Warehouse, title: 'Warehouses & Suppliers', text: 'Coordinate goods transportation between business locations.', image: photos.useWarehouse },
  { icon: Package, title: 'Small Businesses', text: 'Find suitable truck options for operational transportation needs.', image: photos.useSmallBusiness },
]

export const faqs = [
  {
    q: 'What is Gadi Dost?',
    a: 'Gadi Dost is a digital platform for arranging truck transportation and managing related bookings.',
  },
  {
    q: 'How do I book a truck?',
    a: 'Choose your route, provide load details, search for suitable trucks, and proceed through the booking process.',
  },
  {
    q: 'Can I choose different truck types?',
    a: 'Yes. The platform includes options such as 3 Wheeler and Tata Ace, with truck selection based on the available options.',
  },
  {
    q: 'Can I track my shipment?',
    a: 'The Gadi Dost platform includes shipment tracking and booking status views.',
  },
  {
    q: 'Does Gadi Dost support Full Truck and Part Truck?',
    a: 'Yes. Both options are presented in the application.',
  },
  {
    q: 'Can I manage previous bookings?',
    a: 'Yes. The My Bookings section allows customers to review booking details and statuses.',
  },
]
