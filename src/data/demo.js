import { ClipboardCheck, Handshake, MapPin, Package, Search } from 'lucide-react'

// Illustrative data for the animated product demonstrations. Nothing here is
// live inventory, pricing or a real shipment.

// Routes run along the road centre lines of InteractiveRouteMap
// (roads at x = 70/190/330/470/560 and y = 80/200/320/400, viewBox 600×440).
export const routes = {
  booking: {
    d: 'M110 400 H176 Q190 400 190 386 V334 Q190 320 204 320 H316 Q330 320 330 306 V214 Q330 200 344 200 H456 Q470 200 470 186 V94 Q470 80 484 80 H520',
    pickup: [110, 400],
    drop: [520, 80],
    // Extra loading point used when "Add loading point" is toggled.
    waypoint: [330, 262],
    // Illustrative truck markers revealed by the Search step.
    markers: [
      [70, 300],
      [250, 320],
      [190, 250],
      [300, 400],
      [130, 200],
      [70, 140],
    ],
  },
}

export const journeySteps = [
  {
    id: 'location',
    label: 'Location',
    icon: MapPin,
    title: 'Set pickup and drop',
    text: 'Enter pickup and drop-off points or tap the map. Add more loading or unloading points when needed.',
  },
  {
    id: 'load',
    label: 'Load Info',
    icon: Package,
    title: 'Describe your load',
    text: 'Choose Full Truck or Part Truck and tell us what kind of truck structure suits your goods.',
  },
  {
    id: 'search',
    label: 'Search',
    icon: Search,
    title: 'Search for trucks',
    text: 'Pick a truck type, set a search radius and look for suitable trucks around your pickup point.',
  },
  {
    id: 'review',
    label: 'Review',
    icon: ClipboardCheck,
    title: 'Review the booking',
    text: 'Check the route, truck and load details together before you move ahead.',
  },
  {
    id: 'negotiation',
    label: 'Negotiation',
    icon: Handshake,
    title: 'Agree on terms',
    text: 'Discuss and agree on the quote through the platform’s negotiation step.',
  },
]

export const journeyOptions = {
  bookingTypes: ['Full Truck', 'Part Truck'],
  structures: ['Open Truck', 'Closed Truck'],
  trucks: ['3 Wheeler', 'Tata Ace'],
  radius: { min: 5, max: 25, default: 15 },
  pickupLabel: 'Warehouse Zone',
  dropLabel: 'Market Area',
}

export const trackingDemo = {
  bookingId: 'GD-2048',
  pickupLabel: 'Santacruz Warehouse',
  dropLabel: 'Vashi Retail Store',
  stages: [
    { id: 'requested', label: 'Requested', text: 'The booking request has been created with route and load details.' },
    { id: 'confirmed', label: 'Confirmed', text: 'The booking is confirmed and the route is set.' },
    { id: 'assigned', label: 'Assigned', text: 'A truck has been assigned and is at the pickup location.' },
    { id: 'in-transit', label: 'In Transit', text: 'Goods are picked up and on the way to the drop location.' },
    { id: 'delivered', label: 'Delivered', text: 'The shipment has reached its destination.' },
  ],
}
