import React from 'react';
import { HashRouter, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, Truck, Award, Navigation, 
  Building, Landmark, Phone, Mail 
} from 'lucide-react';

// Location-specific rich data for SEO and user logistics guidance
const LOCATION_DATA = {
  toronto: {
    id: 'toronto',
    name: 'Toronto & GTA',
    title: 'High-Density Urban Logistics & Park Occupancy Permits',
    meta: 'Toronto Wedding Chair Rental, Event Tent Permits, GTA Party Tables',
    telephone: '519-701-8378',
    bgGradient: 'from-slate-900 via-sky-950 to-slate-950',
    permitTitle: 'City of Toronto Chapter 548 Compliance',
    permitDetails: 'Any gathering exceeding 50 guests in high-profile public spots like Trinity Bellwoods, High Park, or Woodbine Beach requires a Special Event Park Permit from Toronto Parks, Forestry & Recreation. If a tent canopy over 60m² (approx 645 sq ft) is pitched, we coordinate Ontario Building Code architectural approvals and structural engineering load ratings.',
    deliveryStrategy: 'Urban narrow street access. Our GTA fleet is equipped with compact flatbeds and lift-gate sprinters ideal for low-clearance underground loading docks, restricted fire lanes in the Financial District, and pedestrian-only cobblestones in the historic Distillery District.',
    terrainStrategy: 'Concrete plazas, cobblestones, and heavily manicured lawns. We specify custom heavy-duty rubberized underlayment protective pads beneath our folding chair feet to prevent marking delicate heritage stones (e.g., at Casa Loma) or damaging municipal park sod.',
    popularVenues: 'Evergreen Brick Works, Casa Loma, Distillery District Plazas, Toronto Island Parks, and Sunnyside Pavilion.'
  },
  ottawa: {
    id: 'ottawa',
    name: 'Ottawa & NCR',
    title: 'Federal NCC Clearance & Diplomatic Event Protocols',
    meta: 'Ottawa Tent Rentals, National Capital Region Wedding Seating, Event Logistics Ottawa',
    telephone: '519-701-8378',
    bgGradient: 'from-slate-900 via-emerald-950 to-slate-950',
    permitTitle: 'National Capital Commission (NCC) & City Clearances',
    permitDetails: 'Events hosted on federal crown lands (such as Major\'s Hill Park, Rockcliffe Park, or along the Rideau Canal) require strict NCC Land Use Permits. We draft and submit detailed CAD seating diagrams detailing safety corridors, crowd control spacing, and quick evacuation exits, which are required for federal clearance.',
    deliveryStrategy: 'High-security government zones. Drivers undergo security clearances allowing seamless entry into restricted embassy districts, Parliament Hill surrounding corridors, and Lansdowne Park sports pavilions.',
    terrainStrategy: 'Sod protection and riverbank weatherproofing. Ottawa riverfront parks are subject to high wind loading. For our high-peak tents, we specify heavy-duty water ballast barrels instead of soil stakes where lawn piercing is prohibited by local archaeological conservation bylaws.',
    popularVenues: 'Lansdowne Park, Major\'s Hill Pavilion, Rockcliffe Pavilion, and National Arts Centre Terraces.'
  },
  muskoka: {
    id: 'muskoka',
    name: 'Muskoka Lakes',
    title: 'Lakeside Terrain Stabilization & Weatherproofing',
    meta: 'Muskoka Wedding Rentals, Cottage Country Tent Setup, Lakefront Seating Hire',
    telephone: '519-701-8378',
    bgGradient: 'from-slate-900 via-amber-950 to-slate-950',
    permitTitle: 'District of Muskoka Bylaw Compliance',
    permitDetails: 'Private cottage estate weddings and public lakefront park assemblies in towns like Bracebridge, Gravenhurst, and Port Carling are subject to noise, parking, and temporary structure regulations. Our team handles local township declarations for temporary outdoor structures and provides compliance certifications for fire-resistant tent canopies.',
    deliveryStrategy: 'Deep cottage gravel roadways. Our specialized off-road support trucks handle winding single-lane lakeside trails, steep gradients, and soft dirt entries. We even coordinate island barge transport logistics for remote private island gatherings on Lake Joseph and Lake Rosseau.',
    terrainStrategy: 'Undulating forest soil, uneven bedrock, and soft turf. We utilize heavy-duty adjustable plywood sub-flooring and leveling platforms to ensure folding chairs and tables remain absolutely level and stable even on the trickiest Precambrian Shield topography.',
    popularVenues: 'Windermere House, Port Carling Lakeside Estates, Taboo Resort Lawns, and Muskoka Bay Club grounds.'
  },
  niagara: {
    id: 'niagara',
    name: 'Niagara Vineyards',
    title: 'Vineyard Layout Alignment & Estate Tenting Clearances',
    meta: 'Niagara Winery Wedding Rentals, Vineyard Event Tables, Niagara Chair Hire',
    telephone: '519-701-8378',
    bgGradient: 'from-slate-900 via-teal-950 to-slate-950',
    permitTitle: 'Agricultural Zone Permits & Escarpment Rules',
    permitDetails: 'Outdoor gatherings hosted on agricultural vineyard lands are regulated by local greenbelt protection acts. We coordinate directly with regional municipalities (such as Niagara-on-the-Lake and Lincoln Townships) to verify parking compliance, temporary toilet assembly requirements, and fire safety lane access widths.',
    deliveryStrategy: 'Soft estate lanes and vine clearance. Our logistics teams are trained to navigate delicate grape trellis rows without disturbing agricultural equipment or vineyard integrity. We utilize wide-track, low-pressure tires on our hand trucks to prevent rutting soft estate soils.',
    terrainStrategy: 'Sloping escarpment grass and dry vineyard fields. We deploy custom leveling blocks and stabilizing tracks for chairs and tables to neutralize slight vineyard slopes, ensuring a seamless, elegant banquet setup for up to 500 guests.',
    popularVenues: 'Niagara-on-the-Lake Estate Wineries, Beamsville Bench Vineyards, Queenston Heights Parks, and Vineland Estates.'
  },
  london: {
    id: 'london',
    name: 'London & SW Ontario',
    title: 'Large-Scale Festival Seating & Exhibition Field Management',
    meta: 'London Ontario Party Rentals, Festival Chairs London, SW Ontario Event Tables',
    telephone: '519-701-8378',
    bgGradient: 'from-slate-900 via-purple-950 to-slate-950',
    permitTitle: 'City of London Outdoor Assembly Codes',
    permitDetails: 'For major festival setups in Victoria Park or Harris Park, we submit comprehensive egress and crowd-flow models. Our setups fully adhere to regional fire marshal requirements, ensuring clear 3-meter safety pathways, accessible ramp corridors, and clearly visible emergency exits.',
    deliveryStrategy: 'High-volume trailer access. Our SW Ontario hub houses our largest flatbed semi-trailers, engineered to transport up to 5,000 folding chairs and 400 banquet tables in a single delivery run directly to university campuses and agricultural fairgrounds.',
    terrainStrategy: 'Manicured grass, university athletic fields, and asphalt fairgrounds. London setups often take place on sensitive turf (e.g., Western University quadrangles). We utilize lightweight grass-protection mats to distribute load weights during assembly and teardown operations.',
    popularVenues: 'Harris Park, Western University Lawns, Bellamere Winery, Victoria Park Festival Grounds, and Western Fair District.'
  }
};

type CityKey = keyof typeof LOCATION_DATA;

function LocationDetail() {
  const { cityId } = useParams<{ cityId: string }>();
  const activeKey = (cityId && cityId in LOCATION_DATA ? cityId : 'toronto') as CityKey;
  const data = LOCATION_DATA[activeKey];

  return (
    <motion.div
      key={data.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8"
    >
      {/* City Hero & SEO Card (Left Column) */}
      <div className={`lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-gradient-to-br ${data.bgGradient} border border-slate-800 flex flex-col justify-between text-white relative overflow-hidden shadow-xl`}>
        
        {/* Abstract graphic accent */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="space-y-4 relative z-10">
          <span className="text-[10px] font-mono tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-full uppercase font-bold inline-block">
            Ontario Local Profile
          </span>
          <h4 className="text-3xl font-extrabold tracking-tight text-white">{data.name}</h4>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">{data.title}</p>
          
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider">Search Keywords / Crawler Tags</span>
            <p className="text-[10px] font-mono text-slate-400 leading-tight bg-slate-950/40 p-2 rounded-lg border border-slate-900">
              {data.meta}
            </p>
          </div>
        </div>

        {/* Local support links */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 space-y-3 font-mono text-xs relative z-10">
          <div className="flex items-center gap-2 text-slate-300">
            <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <span className="text-[11px]">
              Direct Phone: <a href="tel:5197018378" className="text-white hover:text-amber-400 font-bold">{data.telephone}</a>
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <span className="text-[11px]">
              Dispatch Email: <a href="mailto:info@eprentals.ca" className="text-white hover:text-amber-400 font-bold">info@eprentals.ca</a>
            </span>
          </div>
        </div>
      </div>

      {/* Logistics Bento-Details (Right Column) */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Row 1: Permits */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
          <h5 className="font-bold text-slate-900 text-sm flex items-center gap-2 tracking-tight uppercase font-mono text-amber-700">
            <Landmark className="w-4 h-4" /> {data.permitTitle}
          </h5>
          <p className="text-xs text-slate-600 leading-relaxed">
            {data.permitDetails}
          </p>
        </div>

        {/* Row 2: Delivery & Access + Terrain */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-2.5">
            <h5 className="font-bold text-slate-900 text-xs flex items-center gap-2 uppercase font-mono tracking-wider text-slate-500">
              <Navigation className="w-4 h-4 text-slate-400" /> Dispatch & Access Strategy
            </h5>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {data.deliveryStrategy}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-2.5">
            <h5 className="font-bold text-slate-900 text-xs flex items-center gap-2 uppercase font-mono tracking-wider text-slate-500">
              <Award className="w-4 h-4 text-slate-400" /> Terrain & Shoreline Prep
            </h5>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {data.terrainStrategy}
            </p>
          </div>
        </div>

        {/* Row 3: Recommended local locations */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 shadow-sm space-y-3 font-mono">
          <div className="flex justify-between items-center">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-amber-500" /> Local Venue Compatibility Profiles
            </h5>
            <span className="text-[9px] text-emerald-400 border border-emerald-400/30 px-1.5 py-0.5 rounded uppercase">
              100% Fit Rate
            </span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Our delivery crews have certified route safety maps and physical placement experience for events at: <strong className="text-white">{data.popularVenues}</strong>.
          </p>
          <span className="text-[10px] text-slate-500 block">
            *Includes structural safety anchoring points and wind calculations according to local soil parameters.
          </span>
        </div>

      </div>
    </motion.div>
  );
}

export default function ServiceAreas() {
  const location = useLocation();

  // Helper to highlight the active route
  const getActiveClass = (path: string) => {
    // Standard react-router matching. In HashRouter, pathname starts with / (e.g., "/toronto")
    const cleanedPath = location.pathname.replace('/', '') || 'toronto';
    return cleanedPath === path
      ? 'bg-amber-500 text-slate-950 font-extrabold border-amber-600 shadow-sm'
      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900';
  };

  return (
    <section id="service-areas" className="py-20 bg-slate-50 text-slate-900 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-amber-700 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20 uppercase">
            Ontario Local Logistics
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Regional Logistics & Local Permits
          </h2>
          <p className="text-slate-600">
            Explore specific local delivery routes, municipal Special Event permit details, and landscape terrain preparation strategies tailored for your exact municipality.
          </p>
        </div>

        {/* Tab Navigation links via HashRouter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {Object.values(LOCATION_DATA).map((item) => (
            <Link
              key={item.id}
              to={`/${item.id}`}
              className={`px-4 py-2.5 rounded-xl border text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 ${getActiveClass(item.id)}`}
              id={`service-tab-${item.id}`}
            >
              <MapPin className="w-3.5 h-3.5" />
              {item.name.split(' ')[0]}
            </Link>
          ))}
        </div>

        {/* Routing content container */}
        <div className="bg-slate-100 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<LocationDetail />} />
              <Route path="/:cityId" element={<LocationDetail />} />
            </Routes>
          </AnimatePresence>
        </div>

        {/* Local SEO Crawler Metadata Guide */}
        <div className="mt-8 text-center text-[10px] font-mono text-slate-400 max-w-2xl mx-auto">
          🇨🇦 All logistical details comply with the <strong>Ontario Building Code (OBC)</strong> and local fire safety codes. Serving the GTA, Ottawa Valley, Muskoka Lakes, Niagara Escarpment, and Southwestern Ontario.
        </div>

      </div>
    </section>
  );
}

// Sub-export wrapping the component in HashRouter so it can be plugged anywhere
export function ServiceAreasWithRouter() {
  return (
    <HashRouter>
      <ServiceAreas />
    </HashRouter>
  );
}
