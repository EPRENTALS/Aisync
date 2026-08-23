import { ChairRentalOption, TableRentalOption, TentRentalOption, OntarioRegion, BookingInquiry } from './types';

export const CHAIR_OPTIONS: ChairRentalOption[] = [
  {
    id: 'white-resin',
    name: 'White Resin Wedding Folding Chair',
    pricePerUnit: 3.50,
    description: 'Premium resin with padded vinyl seat. Ideal for upscale outdoor weddings, banquets, and garden parties. Elegant, comfortable, and weather-resistant.',
    image: 'https://images.unsplash.com/photo-1517263904008-797480d25147?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'black-padded',
    name: 'Black Resin Formal Folding Chair',
    pricePerUnit: 3.25,
    description: 'Sleek black resin finish with a padded seat. Exceptional for corporate gala dinners, commencement stages, and modern dark-themed receptions.',
    image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'classic-poly',
    name: 'Commercial Poly Folding Chair',
    pricePerUnit: 1.85,
    description: 'Heavy-duty steel frame with textured plastic seat. High weight capacity, highly reliable, and optimized for mass outdoor festivals and community rallies.',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=600'
  }
];

export const TABLE_OPTIONS: TableRentalOption[] = [
  {
    id: 'round-banquet',
    name: '60" Round Banquet Table',
    pricePerUnit: 14.50,
    description: 'High-density commercial wood table. Comfortably seats 8-10 guests. Heavy-duty folding legs with secure lock mechanism.',
    image: 'https://images.unsplash.com/photo-1544207613-2486a34de817?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'rect-trestle',
    name: '8\' Rectangular Trestle Table',
    pricePerUnit: 12.00,
    description: 'Sturdy banquet table perfect for head tables, buffet lines, displays, or long-row seating (seats 8-10).',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cocktail-highboy',
    name: '30" Round Cocktail Highboy',
    pricePerUnit: 11.00,
    description: 'Ideal height for stand-up mingling and social hours. Can be used with barstools or standard standing height.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600'
  }
];

export const TENT_OPTIONS: TentRentalOption[] = [
  {
    id: 'none',
    name: 'No Tent Needed',
    pricePerUnit: 0.00,
    description: 'No tent installation required.',
    image: ''
  },
  {
    id: 'frame-tent-20x20',
    name: '20\' x 20\' High-Peak Frame Tent',
    pricePerUnit: 450.00,
    description: 'Professional high-peak tension top frame tent. No center poles, maximizing interior layout space. Perfect for 40-50 guests.',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'marquee-tent-20x40',
    name: '20\' x 40\' Elite Marquee Tent',
    pricePerUnit: 850.00,
    description: 'Elegant larger frame structure. Ideal for outdoor wedding banquets, buffet coverage, or weather protection for up to 100 guests.',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pavilion-tent-40x60',
    name: '40\' x 60\' Grand Pavilion Pole Tent',
    pricePerUnit: 1850.00,
    description: 'Premium massive tension pole tent. Sculpted high peaks for a gorgeous dramatic event space. Accommodates up to 250-300 seated guests.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600'
  }
];

export const ONTARIO_REGIONS: OntarioRegion[] = [
  {
    id: 'gta',
    name: 'Greater Toronto Area (GTA)',
    permitLeadTimeDays: 21,
    avgPermitFee: 350,
    municipalNotes: 'Requires a standard noise and occupancy permit if exceeding 100 guests in municipal parks. Tight transport routing due to city center access.'
  },
  {
    id: 'ottawa',
    name: 'Eastern Ontario / Ottawa',
    permitLeadTimeDays: 30,
    avgPermitFee: 400,
    municipalNotes: 'Requires federal capital area approvals in designated zones. High security and logistics protocol compliance needed.'
  },
  {
    id: 'golden-horseshoe',
    name: 'Golden Horseshoe (Hamilton / Niagara / Halton)',
    permitLeadTimeDays: 14,
    avgPermitFee: 250,
    municipalNotes: 'Niagara-on-the-Lake requires specific conservation authority clearance for tented or large structures. Great landscape scenery.'
  },
  {
    id: 'southwestern',
    name: 'Southwestern Ontario (London / Windsor)',
    permitLeadTimeDays: 14,
    avgPermitFee: 200,
    municipalNotes: 'Relatively straightforward process. High demand in farm and private estates; require specialized terrain-aware setup crews.'
  },
  {
    id: 'central-northern',
    name: 'Central Ontario (Muskoka / Barrie / Kawarthas)',
    permitLeadTimeDays: 14,
    avgPermitFee: 300,
    municipalNotes: 'Cottage country routes require precise coordinate tracking. Lake-front setups may need local environmental assessments.'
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
    chairId: 'white-resin',
    chairCount: 250,
    tableId: 'round-banquet',
    tableCount: 25,
    tentId: 'marquee-tent-20x40',
    tentCount: 1,
    layoutStyle: 'banquet',
    hasSetupAndTearDown: true,
    hasPermitProcess: true,
    hasFullLogistics: false,
    estimatedTotal: 1475.00,
    specialInstructions: 'Ceremony is overlooking the falls. Need setup completed precisely by 11:30 AM before the sun peaks. Direct coordination with venue planner.',
    status: 'approved',
    createdAt: '2026-07-01T14:32:00.000Z',
    adminNotes: 'Permit secured from Niagara Parks. Driver assigned for 7:00 AM dispatch.'
  },
  {
    id: 'req-2',
    clientName: 'Marcus Vance',
    clientEmail: 'mvance@torontostreetfest.org',
    clientPhone: '416-555-9821',
    eventDate: '2026-09-05',
    eventLocation: 'Bloor Street West, Toronto',
    regionId: 'gta',
    chairId: 'classic-poly',
    chairCount: 1200,
    tableId: 'rect-trestle',
    tableCount: 120,
    tentId: 'none',
    tentCount: 0,
    layoutStyle: 'grid',
    hasSetupAndTearDown: true,
    hasPermitProcess: true,
    hasFullLogistics: true,
    estimatedTotal: 4970.00,
    specialInstructions: 'Full road closure permit is already active, but we need assistance drafting the physical barrier and chair setup plan for the municipal inspector.',
    status: 'pending',
    createdAt: '2026-07-06T09:15:00.000Z',
    adminNotes: 'Reviewing physical layout map. Classic poly inventory checked and verified available.'
  },
  {
    id: 'req-3',
    clientName: 'Dr. Evelyn Foster',
    clientEmail: 'efoster@westernu.ca',
    clientPhone: '519-555-2311',
    eventDate: '2026-06-18',
    eventLocation: 'Alumni Hall Lawn, London',
    regionId: 'southwestern',
    chairId: 'black-padded',
    chairCount: 800,
    tableId: 'round-banquet',
    tableCount: 80,
    tentId: 'pavilion-tent-40x60',
    tentCount: 2,
    layoutStyle: 'banquet',
    hasSetupAndTearDown: true,
    hasPermitProcess: false,
    hasFullLogistics: true,
    estimatedTotal: 3850.00,
    specialInstructions: 'Western University will cover internal campus permits. We require formal transport and dynamic layout setup. Must handle lawn protection guidelines.',
    status: 'completed',
    createdAt: '2026-05-12T11:04:00.000Z',
    adminNotes: 'Completed successfully. Western facilities team highly praised the quick teardown within 2 hours.'
  },
  {
    id: 'req-4',
    clientName: 'Chantal Tremblay',
    clientEmail: 'chantal@ottawabusinesses.co',
    clientPhone: '613-555-7734',
    eventDate: '2026-10-10',
    eventLocation: 'Major\'s Hill Park, Ottawa',
    regionId: 'ottawa',
    chairId: 'white-resin',
    chairCount: 400,
    tableId: 'cocktail-highboy',
    tableCount: 40,
    tentId: 'frame-tent-20x20',
    tentCount: 4,
    layoutStyle: 'banquet',
    hasSetupAndTearDown: true,
    hasPermitProcess: true,
    hasFullLogistics: true,
    estimatedTotal: 3450.00,
    specialInstructions: 'Corporate Networking Event. National Capital Commission approvals are tedious, we desperately need you to manage the full permit and safety layout files.',
    status: 'quote_sent',
    createdAt: '2026-07-07T16:45:00.000Z',
    adminNotes: 'Quote sent with full permit planning breakdown. Waiting for client deposit payment.'
  }
];

export const FAQS = [
  {
    question: 'How do municipal permit rules work for outdoor gatherings in Ontario?',
    answer: 'Any outdoor gathering using public property or holding a significant assembly (often 50-100+ guests depending on the city) generally requires a municipal Special Event Permit or Occupancy Permit. Under our Permit Management service, we draft the layout maps, coordinate with local city halls (such as Toronto, Mississauga, Ottawa, etc.), submit structural safety declarations, and secure approvals so you are completely compliant.'
  },
  {
    question: 'What does your Full Logistics Management package cover?',
    answer: 'It is a turnkey solution for large scale outdoor gatherings. In addition to delivering and setting up folding chairs, we perform a site survey, design detailed seating charts following fire and safety egress codes, interface with other event vendors (like audio-visual or staging), oversee transport routes, and provide on-site coordinators to manage crowd flow and seating adjustments.'
  },
  {
    question: 'What is your delivery range and minimum rental size?',
    answer: 'We proudly serve all of Ontario! While our physical depots are strategically situated, our crews regularly travel to the GTA, Ottawa, Golden Horseshoe, Southwestern Ontario, and cottage countries like Muskoka. We specialize in bulk logistics and large-scale gatherings; our minimum order size for chair delivery starts at 50 chairs, with scaling logistics support up to several thousand.'
  },
  {
    question: 'Are your chairs suitable for uneven grass or soft ground?',
    answer: 'Absolutely. Both our resin padded chairs and poly folding chairs are commercially engineered with wide, stable footwells that prevent sinking. For extremely sensitive lawns, golf courses, or wet fields, our logistics planning team can specify protective ground layouts to preserve the terrain.'
  },
  {
    question: 'How do we request setup and teardown services?',
    answer: 'You can toggle the setup and teardown service right inside our Instant Planner. Our professional crew handles rapid unloading, spacing out according to pre-approved layout coordinates, wiping down the chairs, and executing an efficient teardown and reloading immediately after your event concludes.'
  }
];
