export interface DestinationItem {
  slug: string;
  name: string;
  region: string;
  scope: 'Domestic' | 'International';
  tagline: string;
  description: string;
  highlights: string[];
  bestSeason: string;
  image: string | null;
  imageAlt: string;
  imagePosition?: string;
}

export interface ChauffeurServiceCard {
  id: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FleetVehicleItem {
  id: string;
  name: string;
  categoryLabel: string;
  summary: string;
  idealFor: string;
  image: string;
  imageAlt: string;
}

export interface PackageCategory {
  id: string;
  title: string;
  category:
    | 'Domestic Holidays'
    | 'International Holidays'
    | 'Family Trips'
    | 'Honeymoon Trips'
    | 'Weekend Getaways';
  sampleDestinations: string;
  description: string;
  durationPlaceholder: string;
  priceLabel: string;
  image: string | null;
  imageAlt: string;
}

export interface TravelServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
}

export const HERO_VEHICLE_IMAGE = {
  src: '/images/hero_innova_crysta_studio_1796998228359.jpg',
  alt: 'Metallic silver Toyota Innova Crysta MPV in dramatic obsidian studio lighting with champagne gold rim accents',
};

export const CHAUFFEUR_SERVICES: ChauffeurServiceCard[] = [
  {
    id: 'delhi-local-taxi',
    number: '01',
    title: 'Delhi Local Taxi',
    kicker: 'City Chauffeur',
    description:
      'Punctual, well-maintained vehicles with courteous chauffeurs for business meetings, city errands, and full-day Delhi NCR sightseeing.',
    image: '/images/fleet_executive_sedan_1796998227882.jpg',
    imageAlt: 'Silver executive chauffeur sedan parked beneath a luxury hotel portico at dusk',
  },
  {
    id: 'outstation-taxi',
    number: '02',
    title: 'Outstation Taxi',
    kicker: 'Intercity & Hills',
    description:
      'Comfortable highway and mountain travel from Delhi to Shimla, Manali, Amritsar, Jaipur, Udaipur, and neighbouring hill stations.',
    image: '/images/dest_himachal_mountains_1796979910017.jpg',
    imageAlt: 'Scenic mountain road winding through pine ridges in Himachal Pradesh',
  },
  {
    id: 'innova-booking',
    number: '03',
    title: 'Innova Booking',
    kicker: 'Signature MPV',
    description:
      'Travel in spacious legroom and refined ride composure aboard our chauffeur-driven Toyota Innova Crysta for families and executives.',
    image: '/images/hero_innova_crysta_studio_1796998228359.jpg',
    imageAlt: 'Silver Toyota Innova Crysta in studio lighting',
  },
  {
    id: 'tempo-traveller',
    number: '04',
    title: 'Tempo Traveller',
    kicker: 'Group Touring',
    description:
      'Dedicated group coaches designed so extended families, wedding guests, and corporate teams travel together without compromise.',
    image: '/images/fleet_tempo_traveller_1796998227671.jpg',
    imageAlt: 'Modern silver and pearl-white executive Tempo Traveller in an architectural courtyard',
  },
  {
    id: 'airport-transfers',
    number: '05',
    title: 'Airport Transfers',
    kicker: 'Meet & Greet',
    description:
      'Dependable, round-the-clock Indira Gandhi International Airport pickups and drop-offs timed smoothly around your flight schedule.',
    image: '/images/dest_dubai_skyline_1796979909696.jpg',
    imageAlt: 'Modern illuminated waterfront skyline at twilight blue hour',
  },
  {
    id: 'family-group-travel',
    number: '06',
    title: 'Family & Group Travel',
    kicker: 'Custom Tours',
    description:
      'Thoughtfully paced multi-day road journeys and holiday itineraries combining private vehicles, curated stays, and local guidance.',
    image: '/images/dest_rajasthan_palace_1796979910917.jpg',
    imageAlt: 'Lakeside sandstone heritage palace in Rajasthan at golden hour',
  },
];

export const FLEET_VEHICLES: FleetVehicleItem[] = [
  {
    id: 'toyota-innova-crysta',
    name: 'Toyota Innova Crysta',
    categoryLabel: 'Signature Luxury MPV · Outstation & Executive',
    summary:
      'Our flagship highway and hill-station companion—prized for quiet cabin refinement, generous luggage room, and effortless long-distance comfort.',
    idealFor: 'Family holidays, hill routes & VIP transfers',
    image: '/images/hero_innova_crysta_studio_1796998228359.jpg',
    imageAlt: 'Silver Toyota Innova Crysta in luxury obsidian studio lighting',
  },
  {
    id: 'executive-sedan',
    name: 'Executive Chauffeur Sedan',
    categoryLabel: 'City & Airport Class · Local & Point-to-Point',
    summary:
      'Refined city mobility tailored for corporate appointments, hotel transfers, and comfortable urban or intercity commutes.',
    idealFor: 'Airport pickups, Delhi local hire & couples',
    image: '/images/fleet_executive_sedan_1796998227882.jpg',
    imageAlt: 'Polished silver chauffeur sedan parked outside a contemporary hotel portico',
  },
  {
    id: 'luxury-tempo-traveller',
    name: 'Executive Tempo Traveller',
    categoryLabel: 'Group Touring Class · Multi-Family & Events',
    summary:
      'Spacious multi-passenger touring coach ideal for keeping large groups, families, and pilgrimage journeys unified on one itinerary.',
    idealFor: 'Group outstation tours, weddings & retreats',
    image: '/images/fleet_tempo_traveller_1796998227671.jpg',
    imageAlt: 'Executive Tempo Traveller touring vehicle in warm twilight stone courtyard',
  },
];

export const CAMPAIGN_DESTINATIONS: DestinationItem[] = [
  {
    slug: 'shimla',
    name: 'Shimla',
    region: 'Himachal Pradesh',
    scope: 'Domestic',
    tagline: 'Cedar ridges, heritage promenades, and cool Himalayan air.',
    description:
      'An effortless mountain escape from Delhi—winding through pine forests to Mashobra, Kufri, and Shimla’s classic ridge lines.',
    highlights: ['The Ridge & Mall Road', 'Mashobra Cedar Trails', 'Kufri Scenic Overlook', 'Chauffeur Hill Drives'],
    bestSeason: 'March – June & December – January',
    image: '/images/dest_himachal_mountains_1796979910017.jpg',
    imageAlt: 'Deodar pine forest ridges and winding mountain road in Shimla, Himachal Pradesh',
    imagePosition: 'object-right',
  },
  {
    slug: 'manali',
    name: 'Manali',
    region: 'Kullu Valley, Himachal',
    scope: 'Domestic',
    tagline: 'Snow-crowned passes, alpine valleys, and riverside calm.',
    description:
      'Scenic outstation road journeys into the Kullu Valley—exploring Solang’s alpine meadows, Old Manali, and the Atal Tunnel corridor.',
    highlights: ['Solang Valley Meadows', 'Atal Tunnel & Sissu', 'Old Manali Cafes', 'Beas Riverside Stays'],
    bestSeason: 'March – June & October – February',
    image: '/images/dest_himachal_mountains_1796979910017.jpg',
    imageAlt: 'Snow-dusted Himalayan mountain peaks and misty cloud valley near Manali',
    imagePosition: 'object-left',
  },
  {
    slug: 'amritsar',
    name: 'Amritsar',
    region: 'Punjab, India',
    scope: 'Domestic',
    tagline: 'Sacred golden reflections, timeless hospitality, and heritage.',
    description:
      'A deeply moving cultural journey by private chauffeur—from twilight prayers at Harmandir Sahib to heritage walks and Wagah Border.',
    highlights: ['Harmandir Sahib (Golden Temple)', 'Jallianwala Bagh', 'Attari-Wagah Retreat', 'Heritage Food Walks'],
    bestSeason: 'October – March',
    image: '/images/dest_amritsar_golden_1796998227941.jpg',
    imageAlt: 'Golden Temple Harmandir Sahib illuminated at blue hour in Amritsar',
  },
  {
    slug: 'jaipur',
    name: 'Jaipur',
    region: 'Rajasthan, India',
    scope: 'Domestic',
    tagline: 'Rose-sandstone palaces, hilltop forts, and royal avenues.',
    description:
      'An easy luxury drive along the Delhi–Jaipur corridor—discovering Amber Fort, Hawa Mahal, and refined heritage haveli stays.',
    highlights: ['Amber Fort & Maota Lake', 'Hawa Mahal Facade', 'City Palace Courtyards', 'Nahargarh Sunset'],
    bestSeason: 'October – March',
    image: '/images/dest_jaipur_hawa_1796998226281.jpg',
    imageAlt: 'Terracotta-pink sandstone facade of Hawa Mahal in Jaipur at golden hour',
  },
  {
    slug: 'udaipur',
    name: 'Udaipur',
    region: 'Mewar, Rajasthan',
    scope: 'Domestic',
    tagline: 'Marble pavilions, serene lakes, and sunlit palace terraces.',
    description:
      'Multi-day royal Rajasthan circuits centered around Lake Pichola, Fateh Sagar, and Udaipur’s atmospheric lakeside architecture.',
    highlights: ['Lake Pichola Boat Ride', 'City Palace Complex', 'Sajjangarh Monsoon Palace', 'Lakeside Heritage Dining'],
    bestSeason: 'September – March',
    image: '/images/dest_rajasthan_palace_1796979910917.jpg',
    imageAlt: 'Udaipur lakeside sandstone palace pavilions reflecting golden light on calm water',
  },
  {
    slug: 'jaisalmer',
    name: 'Jaisalmer',
    region: 'Thar Desert, Rajasthan',
    scope: 'Domestic',
    tagline: 'Golden fortress walls rising above quiet desert dunes.',
    description:
      'Expansive desert road expeditions to the living Sonar Quila fort, carved havelis, and starlit Sam sand dune camps.',
    highlights: ['Jaisalmer Golden Fort', 'Patwon Ki Haveli', 'Thar Desert Sunset Dunes', 'Gadisar Lake'],
    bestSeason: 'October – March',
    image: '/images/dest_jaisalmer_desert_1796998228236.jpg',
    imageAlt: 'Golden sandstone Jaisalmer Fort above Thar Desert dunes at sunset',
  },
];

export const DESTINATIONS: DestinationItem[] = [
  ...CAMPAIGN_DESTINATIONS,
  {
    slug: 'kashmir',
    name: 'Kashmir',
    region: 'Northern Himalayas, India',
    scope: 'Domestic',
    tagline: 'Still alpine lakes, shikara mornings, and snow-crowned valleys.',
    description:
      'A suggested itinerary direction spanning Srinagar’s tranquil Dal Lake, Gulmarg’s high meadows, and Pahalgam’s cedar valleys—planned around your preferred pace and season.',
    highlights: ['Dal Lake & Houseboats', 'Gulmarg Gondola & Meadows', 'Pahalgam Pine Valleys', 'Mughal Gardens'],
    bestSeason: 'March – October & Winter Snow Season',
    image: '/images/dest_kashmir_valley_1796979909422.jpg',
    imageAlt: 'Wooden shikara gliding across Dal Lake in Kashmir at sunrise with snow-dusted mountains',
  },
  {
    slug: 'goa',
    name: 'Goa',
    region: 'Konkan Coast, India',
    scope: 'Domestic',
    tagline: 'Sunlit palm coves, heritage quarters, and unhurried coastal evenings.',
    description:
      'Suggested coastal escapes blending South Goa’s serene beachfronts with North Goa’s heritage architecture, spice plantations, and coastal dining.',
    highlights: ['South Goa Quiet Beaches', 'Fontainhas Heritage Walk', 'Mandovi River Sunset', 'Boutique Resort Stays'],
    bestSeason: 'November – March',
    image: '/images/dest_goa_coastline_1796979909812.jpg',
    imageAlt: 'Palm-fringed Goa beach cove at sunset along the Arabian Sea',
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    region: 'United Arab Emirates',
    scope: 'International',
    tagline: 'Architectural skylines, waterfront promenades, and desert dunes.',
    description:
      'Suggested international itineraries pairing Dubai Marina twilight cruises and architectural landmarks with desert safaris and family attractions.',
    highlights: ['Dubai Marina & Waterfront', 'Downtown Landmarks', 'Evening Desert Safari', 'Curated City Transfers'],
    bestSeason: 'November – March',
    image: '/images/dest_dubai_skyline_1796979909696.jpg',
    imageAlt: 'Dubai Marina waterfront and modern skyline illuminated at twilight',
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    region: 'Southeast Asia',
    scope: 'International',
    tagline: 'Limestone islands, vibrant street culture, and tranquil bays.',
    description:
      'Suggested Southeast Asian journeys spanning Bangkok’s cultural temples and riverfront with Phuket, Krabi, or Koh Samui coastal retreats.',
    highlights: ['Bangkok Temples & Chao Phraya', 'Phuket & Krabi Islands', 'Andaman Sea Excursions', 'Beachfront Resorts'],
    bestSeason: 'November – April',
    image: '/images/hero_international_destination_1796979908402.jpg',
    imageAlt: 'Coastal limestone cliffside overlooking turquoise waters at golden hour',
  },
];

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  {
    id: 'domestic-holidays',
    title: 'Domestic Holidays',
    category: 'Domestic Holidays',
    sampleDestinations: 'Shimla · Manali · Amritsar · Rajasthan · Kashmir',
    description:
      'Thoughtfully paced itineraries across India’s mountain valleys, heritage cities, and coastal retreats with dedicated chauffeur vehicles and coordinated stays.',
    durationPlaceholder: 'Flexible Duration · Custom Itinerary',
    priceLabel: 'Price on request',
    image: '/images/dest_jaipur_hawa_1796998226281.jpg',
    imageAlt: 'Jaipur royal palace facade in Rajasthan',
  },
  {
    id: 'international-holidays',
    title: 'International Holidays',
    category: 'International Holidays',
    sampleDestinations: 'Dubai · Thailand · Regional Getaways',
    description:
      'Tailored overseas holidays with end-to-end flight coordination, hotel selection, airport transfers, and sightseeing planning.',
    durationPlaceholder: 'Custom Nights · Tailored Schedule',
    priceLabel: 'Price on request',
    image: '/images/dest_dubai_skyline_1796979909696.jpg',
    imageAlt: 'Dubai waterfront skyline at twilight',
  },
  {
    id: 'family-trips',
    title: 'Family Trips',
    category: 'Family Trips',
    sampleDestinations: 'Innova Crysta & Tempo Traveller Circuits',
    description:
      'Multi-generational holiday planning prioritizing spacious seating, comfortable pacing, reliable chauffeurs, and family-friendly stays.',
    durationPlaceholder: 'Custom Duration · All Ages',
    priceLabel: 'Price on request',
    image: '/images/hero_innova_crysta_studio_1796998228359.jpg',
    imageAlt: 'Silver Toyota Innova Crysta prepared for family journeys',
  },
  {
    id: 'honeymoon-trips',
    title: 'Honeymoon Trips',
    category: 'Honeymoon Trips',
    sampleDestinations: 'Udaipur · Kashmir · Goa · Thailand',
    description:
      'Private, unhurried retreats crafted for couples—balancing scenic stays, serene lake or coastal views, and seamless transfers.',
    durationPlaceholder: 'Custom Duration · Private Planning',
    priceLabel: 'Price on request',
    image: '/images/dest_goa_coastline_1796979909812.jpg',
    imageAlt: 'Tranquil sunset shoreline in Goa',
  },
  {
    id: 'weekend-getaways',
    title: 'Weekend Getaways',
    category: 'Weekend Getaways',
    sampleDestinations: 'Jaipur · Amritsar · Shimla',
    description:
      'Short, restorative chauffeur-driven breaks departing from New Delhi—ideal for long weekends when every hour counts.',
    durationPlaceholder: '2–4 Days · Quick Escapes',
    priceLabel: 'Price on request',
    image: '/images/dest_amritsar_golden_1796998227941.jpg',
    imageAlt: 'Harmandir Sahib Golden Temple at twilight in Amritsar',
  },
];

export const TRAVEL_SERVICES: TravelServiceItem[] = [
  {
    id: 'delhi-local-taxi',
    number: '01',
    title: 'Delhi Local Taxi',
    summary: 'Executive sedans and MPVs with attentive chauffeurs for Delhi NCR travel.',
    details:
      'Ideal for corporate engagements, family visits, diplomatic errands, and curated full-day sightseeing across New Delhi.',
  },
  {
    id: 'outstation-taxi',
    number: '02',
    title: 'Outstation Taxi',
    summary: 'Reliable intercity highway and mountain journeys departing New Delhi.',
    details:
      'Point-to-point or multi-day round trips across Himachal, Punjab, Uttarakhand, and Rajasthan with experienced highway drivers.',
  },
  {
    id: 'innova-booking',
    number: '03',
    title: 'Innova Booking',
    summary: 'Chauffeur-driven Toyota Innova Crysta for refined long-distance comfort.',
    details:
      'Clean, well-appointed cabin spaces ideal for executive travel, airport meets, and multi-day family hill trips.',
  },
  {
    id: 'tempo-traveller',
    number: '04',
    title: 'Tempo Traveller',
    summary: 'Spacious group transport for extended families, events, and team tours.',
    details:
      'Coordinated group seating and luggage capacity so large parties travel comfortably in one vehicle.',
  },
  {
    id: 'airport-transfers',
    number: '05',
    title: 'Airport Transfers',
    summary: 'Punctual Indira Gandhi International Airport pickups and departures.',
    details:
      'Flight-aligned scheduling, courteous meet-and-greet assistance, and smooth luggage handling day or night.',
  },
  {
    id: 'family-group-travel',
    number: '06',
    title: 'Family & Group Travel',
    summary: 'Customized holiday tours combining private transport, hotels, and flight assistance.',
    details:
      'End-to-end itinerary planning for domestic circuits and international escapes shaped around your group dates.',
  },
];

export const TRUST_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Chauffeur Punctuality',
    description:
      'Dependable pickups across Delhi NCR and IGI Airport timed carefully around your departure or arrival.',
  },
  {
    number: '02',
    title: 'Refined Fleet Care',
    description:
      'Clean, comfortable Toyota Innova Crysta, sedans, and Tempo Travellers inspected for every journey.',
  },
  {
    number: '03',
    title: 'Personalized Tour Planning',
    description:
      'Road trips, hill circuits, and international holidays tailored around your dates and travel pace.',
  },
  {
    number: '04',
    title: 'Dedicated Delhi Desk',
    description:
      'Direct assistance from our Janakpuri, New Delhi office—open until 11 PM for consultations and bookings.',
  },
];

export const GALLERY_ITEMS = [
  {
    title: 'Studio Innova Crysta',
    location: 'Chauffeur Fleet',
    src: '/images/hero_innova_crysta_studio_1796998228359.jpg',
    alt: 'Silver Toyota Innova Crysta under dramatic studio lighting',
    aspect: 'wide',
  },
  {
    title: 'Harmandir Sahib Dusk',
    location: 'Amritsar, Punjab',
    src: '/images/dest_amritsar_golden_1796998227941.jpg',
    alt: 'Golden Temple illuminated at twilight in Amritsar',
    aspect: 'standard',
  },
  {
    title: 'Hawa Mahal Sandstone',
    location: 'Jaipur, Rajasthan',
    src: '/images/dest_jaipur_hawa_1796998226281.jpg',
    alt: 'Jaipur Hawa Mahal facade at golden hour',
    aspect: 'standard',
  },
  {
    title: 'Thar Desert Horizons',
    location: 'Jaisalmer, Rajasthan',
    src: '/images/dest_jaisalmer_desert_1796998228236.jpg',
    alt: 'Jaisalmer Fort overlooking Thar desert dunes at sunset',
    aspect: 'standard',
  },
  {
    title: 'Executive Hotel Portico',
    location: 'Delhi Chauffeur Service',
    src: '/images/fleet_executive_sedan_1796998227882.jpg',
    alt: 'Executive silver sedan parked under a luxury hotel portico',
    aspect: 'standard',
  },
  {
    title: 'Lake Pichola Palaces',
    location: 'Udaipur, Rajasthan',
    src: '/images/dest_rajasthan_palace_1796979910917.jpg',
    alt: 'Udaipur lakeside sandstone palace reflecting evening sunlight',
    aspect: 'wide',
  },
] as const;
