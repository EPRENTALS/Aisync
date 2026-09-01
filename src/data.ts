import { ChairRentalOption, TableRentalOption, TentRentalOption, DecorRentalOption, OntarioRegion, BookingInquiry } from './types';
import highPeakTentImage from './assets/images/rectangle_peak_tent_1788005597602.jpg';
import whiteFanBackChairImage from './assets/images/white_fan_back_chair_1788005684221.jpg';
import whiteFlatBackChairImage from './assets/images/white_flat_back_chair_1788005697983.jpg';

export const CHAIR_OPTIONS: ChairRentalOption[] = [
  {
    id: 'white-fan-back',
    name: 'White Fan-Back Folding Chair',
    pricePerUnit: 2.25,
    description: 'Elegant fan-back sunburst ventilated design with reinforced white tubular steel frame. Ideal for outdoor ceremonies, weddings, garden parties, and upscale event seating.',
    image: whiteFanBackChairImage
  },
  {
    id: 'white-flat-back',
    name: 'White Flat-Back Folding Chair',
    pricePerUnit: 1.85,
    description: 'Classic streamlined flat-back styling with smooth contoured seat and heavy-duty white folding steel frame. Perfect for banquets, festivals, receptions, and versatile gatherings.',
    image: whiteFlatBackChairImage
  }
];

export const TABLE_OPTIONS: TableRentalOption[] = [
  {
    id: 'round-banquet',
    name: 'Round Banquet Dining Table',
    pricePerUnit: 14.50,
    description: 'Commercial wooden dining table with sturdy folding legs. Ideal for seated dinners, galas, weddings, and formal banquets.',
    image: 'https://images.unsplash.com/photo-1544207613-2486a34de817?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'rect-trestle',
    name: 'Rectangular Banquet Table',
    pricePerUnit: 12.00,
    description: 'Versatile folding banquet table perfect for head tables, buffet lines, bar setups, registration, or long-row dining.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cocktail-highboy',
    name: 'Cocktail Standing Highboy Table',
    pricePerUnit: 11.00,
    description: 'Elevated pedestal cocktail table designed for stand-up mingling, cocktail receptions, and outdoor patio lounges.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600'
  }
];

export const TENT_OPTIONS: TentRentalOption[] = [
  {
    id: 'none',
    name: 'No Tent Needed',
    pricePerUnit: 0.00,
    description: 'No tent or canopy shelter required for this event.',
    image: ''
  },
  {
    id: 'high-peak-tent',
    name: 'High-Peak Event Tent',
    pricePerUnit: 450.00,
    description: 'Professional high-peak tension canopy structure. Our tents are flame tested and ready for permits (CAN/ULC-S109 & NFPA 701 certified), featuring elegant weather-resistant fabric.',
    image: highPeakTentImage
  },
  {
    id: 'canopy-tent',
    name: 'Commercial Canopy Marquee Tent',
    pricePerUnit: 850.00,
    description: 'Commercial canopy marquee structure. Our tents are flame tested and ready for permits, ideal for outdoor banquets, wedding ceremonies, buffet coverage, or general shelter.',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=600'
  }
];

export const DECOR_OPTIONS: DecorRentalOption[] = [
  {
    id: 'ambient-lighting',
    name: 'Ambient Bistro & Perimeter Lighting',
    pricePerUnit: 150.00,
    description: 'Warm string lighting, perimeter illumination, and tent ambient lighting to create an inviting evening atmosphere.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'table-linens',
    name: 'Premium Table Linens & Drapery',
    pricePerUnit: 80.00,
    description: 'Crisp, full-length tablecloths, table runners, and elegant fabric drapery for a polished, cohesive presentation.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'arch-stanchions',
    name: 'Ceremony Arch & Crowd Stanchions',
    pricePerUnit: 120.00,
    description: 'Decorative ceremony arch frameworks and polished stanchions with velvet ropes for photo zones and VIP entryways.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=600'
  }
];

export const ONTARIO_REGIONS: OntarioRegion[] = [
  {
    id: 'gta',
    name: 'Greater Toronto Area (GTA)',
    permitLeadTimeDays: 21,
    avgPermitFee: 0,
    municipalNotes: 'Permits available based on requirements for Toronto, Mississauga, Markham, and York region venues.'
  },
  {
    id: 'golden-horseshoe',
    name: 'Golden Horseshoe (Hamilton / Niagara / Halton)',
    permitLeadTimeDays: 14,
    avgPermitFee: 0,
    municipalNotes: 'Permits available based on requirements for conservation areas, municipal parks, and waterfronts.'
  },
  {
    id: 'southwestern',
    name: 'Southwestern Ontario (London / Windsor)',
    permitLeadTimeDays: 14,
    avgPermitFee: 0,
    municipalNotes: 'Permits available based on requirements for private estates, fairgrounds, and community parks.'
  }
];

export const INITIAL_INQUIRIES: BookingInquiry[] = [
  {
    id: 'req-1',
    clientName: 'Sarah Jenkins',
    clientEmail: 'sarah.j@niagaraweddings.ca',
    clientPhone: '905-555-0143',
    eventDate: '2026-08-15',
    startTime: '10:00',
    endTime: '22:30',
    eventLocation: 'Oaks Garden Theatre, Niagara Falls',
    regionId: 'golden-horseshoe',
    chairId: 'white-fan-back',
    chairCount: 250,
    tableId: 'round-banquet',
    tableCount: 25,
    tentId: 'high-peak-tent',
    tentCount: 1,
    decorIds: ['table-linens', 'ambient-lighting'],
    decorNames: ['Premium Table Linens & Drapery', 'Ambient Bistro & Perimeter Lighting'],
    layoutStyle: 'banquet',
    hasSetupAndTearDown: true,
    hasPermitProcess: true,
    hasFullLogistics: false,
    estimatedTotal: 1475.00,
    specialInstructions: 'Ceremony overlooking the gardens. Need setup completed before the sun peaks. Direct coordination with venue planner.',
    status: 'approved',
    createdAt: '2026-07-01T14:32:00.000Z',
    adminNotes: 'Driver assigned for early morning dispatch.'
  },
  {
    id: 'req-2',
    clientName: 'Marcus Vance',
    clientEmail: 'mvance@torontostreetfest.org',
    clientPhone: '416-555-9821',
    eventDate: '2026-09-05',
    eventLocation: 'Bloor Street West, Toronto',
    regionId: 'gta',
    chairId: 'white-flat-back',
    chairCount: 1200,
    tableId: 'rect-trestle',
    tableCount: 120,
    tentId: 'none',
    tentCount: 0,
    decorIds: [],
    decorNames: [],
    layoutStyle: 'grid',
    hasSetupAndTearDown: true,
    hasPermitProcess: true,
    hasFullLogistics: true,
    estimatedTotal: 4970.00,
    specialInstructions: 'Community festival. Need assistance drafting the physical layout plan for the municipal inspector.',
    status: 'pending',
    createdAt: '2026-07-06T09:15:00.000Z',
    adminNotes: 'Reviewing physical layout map. White flat-back inventory checked and verified available.'
  },
  {
    id: 'req-3',
    clientName: 'Dr. Evelyn Foster',
    clientEmail: 'efoster@westernu.ca',
    clientPhone: '519-555-2311',
    eventDate: '2026-06-18',
    eventLocation: 'Alumni Hall Lawn, London',
    regionId: 'southwestern',
    chairId: 'white-fan-back',
    chairCount: 800,
    tableId: 'round-banquet',
    tableCount: 80,
    tentId: 'canopy-tent',
    tentCount: 2,
    decorIds: ['ambient-lighting'],
    decorNames: ['Ambient Bistro & Perimeter Lighting'],
    layoutStyle: 'banquet',
    hasSetupAndTearDown: true,
    hasPermitProcess: false,
    hasFullLogistics: true,
    estimatedTotal: 3850.00,
    specialInstructions: 'Western University will cover internal campus permits. We require formal transport and setup.',
    status: 'completed',
    createdAt: '2026-05-12T11:04:00.000Z',
    adminNotes: 'Completed successfully. Facilities team highly praised the quick teardown.'
  },
  {
    id: 'req-4',
    clientName: 'Daniel Kovacs',
    clientEmail: 'daniel@hamiltongala.ca',
    clientPhone: '905-555-7734',
    eventDate: '2026-10-10',
    eventLocation: 'Dundurn Castle Grounds, Hamilton',
    regionId: 'golden-horseshoe',
    chairId: 'white-flat-back',
    chairCount: 400,
    tableId: 'cocktail-highboy',
    tableCount: 40,
    tentId: 'high-peak-tent',
    tentCount: 2,
    decorIds: ['arch-stanchions', 'ambient-lighting'],
    decorNames: ['Ceremony Arch & Crowd Stanchions', 'Ambient Bistro & Perimeter Lighting'],
    layoutStyle: 'banquet',
    hasSetupAndTearDown: true,
    hasPermitProcess: true,
    hasFullLogistics: true,
    estimatedTotal: 3450.00,
    specialInstructions: 'Corporate Charity Gala on heritage estate lawns. Layout drawings required for municipal park department.',
    status: 'quote_sent',
    createdAt: '2026-07-07T16:45:00.000Z',
    adminNotes: 'Quote sent with full breakdown. Waiting for client deposit payment.'
  }
];

export const FAQS = [
  {
    question: 'Are municipal permits included in the standard rental package?',
    answer: 'No, municipal permit coordination is completely optional and extra—it is not included in our standard equipment rental packages. However, if your venue, municipal park, or township requires special event permits, safety layout drawings, or noise clearances, our logistics team can handle and facilitate permits based on your specific event requirements.'
  },
  {
    question: 'What does your Full Logistics Management package cover?',
    answer: 'It is a turnkey solution for outdoor gatherings. In addition to delivering and setting up folding chairs and tables, we perform a site survey, design detailed seating charts following fire and safety egress codes, interface with other event vendors, oversee transport routes, and provide on-site coordinators to manage setup.'
  },
  {
    question: 'What is your delivery range and minimum rental size?',
    answer: 'We serve the Greater Toronto Area (GTA), the Golden Horseshoe (Hamilton, Niagara, Halton), and London / Southwestern Ontario. We specialize in event logistics and gatherings of all scales; our minimum order size starts at 50 chairs, with scaling logistics support for larger events.'
  },
  {
    question: 'Are your chairs suitable for uneven grass or soft ground?',
    answer: 'Absolutely. Both our resin padded chairs and poly folding chairs are commercially engineered with wide, stable footings that prevent sinking. For sensitive lawns or park grounds, our logistics planning team can specify protective ground layouts.'
  },
  {
    question: 'How do we request setup and teardown services?',
    answer: 'You can toggle the setup and teardown service right inside our Instant Planner. Our crew handles rapid unloading, spacing out according to pre-approved layout coordinates, wiping down the equipment, and executing an efficient teardown and reloading after your event concludes.'
  }
];
