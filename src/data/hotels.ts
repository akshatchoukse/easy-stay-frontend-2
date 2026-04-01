import castleInn from "@/assets/hotel-castle-inn.jpg";
import azureResort from "@/assets/hotel-azure-resort.jpg";
import alpineRetreat from "@/assets/hotel-alpine-retreat.jpg";
import metropolitan from "@/assets/hotel-metropolitan.jpg";
import roomSuite from "@/assets/room-suite.jpg";
import spa from "@/assets/hotel-spa.jpg";
import restaurant from "@/assets/hotel-restaurant.jpg";
import lobby from "@/assets/hotel-lobby.jpg";

export interface Hotel {
  id: string;
  name: string;
  tagline: string;
  description: string;
  fullDescription: string;
  location: string;
  rating: number;
  priceFrom: number;
  image: string;
  gallery: string[];
  amenities: string[];
  highlights: string[];
  mapUrl: string;
  rooms: { name: string; price: number; description: string }[];
}

export const hotels: Hotel[] = [
  {
    id: "castle-inn",
    name: "Castle Inn",
    tagline: "Where Heritage Meets Luxury",
    description: "A meticulously restored 19th-century castle offering an unparalleled blend of historic grandeur and contemporary comfort, nestled in lush countryside gardens.",
    fullDescription: "Step into a world where centuries of history converge with modern luxury. Castle Inn is a lovingly restored 19th-century fortress, transformed into a boutique hotel that preserves its storied past while offering every conceivable contemporary amenity. Each of our 45 rooms and suites is individually designed, featuring original stone walls, period furnishings, and breathtaking views of the manicured estate gardens. Indulge in world-class dining at our Michelin-starred restaurant, unwind at our subterranean spa carved from the castle's original wine cellars, or explore the 200-acre grounds that surround this magnificent property.",
    location: "Scottish Highlands, United Kingdom",
    rating: 4.9,
    priceFrom: 450,
    image: castleInn,
    gallery: [castleInn, lobby, roomSuite, restaurant, spa],
    amenities: ["WiFi", "Spa", "Fine Dining", "Gardens", "Concierge", "Valet Parking", "Library", "Wine Cellar"],
    highlights: ["45 Luxury Rooms", "Michelin Star Restaurant", "200-Acre Estate", "Historic Castle"],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2187789.8037905395!2d-5.5!3d57.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTfCsDAwJzAwLjAiTiA1wrAzMCcwMC4wIlc!5e0!3m2!1sen!2s!4v1",
    rooms: [
      { name: "Heritage Room", price: 450, description: "Elegant room with original stone features and garden views" },
      { name: "Tower Suite", price: 750, description: "Panoramic views from the castle tower with private terrace" },
      { name: "Royal Suite", price: 1200, description: "Our finest accommodation with grand living area and butler service" },
    ],
  },
  {
    id: "azure-resort",
    name: "Azure Coastal Resort",
    tagline: "Paradise Found",
    description: "An exclusive beachfront sanctuary where crystal-clear waters meet pristine white sands, offering the ultimate tropical luxury escape.",
    fullDescription: "Azure Coastal Resort is the epitome of tropical luxury, situated on a private stretch of powdery white beach with waters so clear they seem painted. Our 60 oceanfront villas and suites are designed to blur the line between indoor and outdoor living, each featuring private plunge pools, outdoor showers, and unobstructed ocean views. From sunrise yoga sessions on the beach to sunset cocktails at our overwater bar, every moment at Azure is crafted to enchant. Our three restaurants celebrate the bounty of the sea with fresh-caught seafood prepared by award-winning chefs, while our Thalassotherapy spa harnesses the healing powers of the ocean.",
    location: "Maldives, Indian Ocean",
    rating: 4.8,
    priceFrom: 680,
    image: azureResort,
    gallery: [azureResort, spa, roomSuite, restaurant, lobby],
    amenities: ["Private Beach", "Infinity Pool", "Spa", "Water Sports", "Fine Dining", "Snorkeling", "Sunset Bar", "Yoga"],
    highlights: ["60 Ocean Villas", "Private Beach", "3 Restaurants", "Water Sports Center"],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4087899.859684!2d72.0!3d3.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwMTInMDAuMCJOIDcywrAwMCcwMC4wIkU!5e0!3m2!1sen!2s!4v1",
    rooms: [
      { name: "Beach Villa", price: 680, description: "Beachfront villa with private plunge pool and direct beach access" },
      { name: "Overwater Bungalow", price: 950, description: "Suspended over turquoise lagoon with glass floor panels" },
      { name: "Presidential Suite", price: 2400, description: "Two-bedroom suite with private infinity pool and personal chef" },
    ],
  },
  {
    id: "alpine-retreat",
    name: "Alpine Retreat & Spa",
    tagline: "Elevated Luxury",
    description: "A breathtaking mountain sanctuary offering world-class skiing, wellness, and culinary experiences amidst dramatic alpine landscapes.",
    fullDescription: "Perched at 2,000 meters in the heart of the most spectacular alpine scenery, Alpine Retreat & Spa is a destination that transforms with the seasons. In winter, step from your door to pristine powder slopes; in summer, explore wildflower meadows and crystal mountain lakes. Our 55 rooms and chalets combine rustic alpine charm with sophisticated luxury—think roaring fireplaces, deep soaking tubs with mountain views, and heated bathroom floors. Our award-winning spa features an outdoor heated infinity pool overlooking the peaks, traditional alpine saunas, and treatments using locally-sourced botanical ingredients. Three restaurants serve everything from refined mountain cuisine to casual fondue evenings.",
    location: "Swiss Alps, Switzerland",
    rating: 4.9,
    priceFrom: 520,
    image: alpineRetreat,
    gallery: [alpineRetreat, roomSuite, spa, restaurant, lobby],
    amenities: ["Ski-in/Ski-out", "Heated Pool", "Spa", "Fine Dining", "Fireplace Lounge", "Ski Concierge", "Mountain Guide", "Helipad"],
    highlights: ["55 Alpine Rooms", "Ski-in/Ski-out", "Infinity Pool", "Mountain Spa"],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d694422.123!2d7.5!3d46.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDbCsDQ4JzAwLjAiTiA3wrAzMCcwMC4wIkU!5e0!3m2!1sen!2s!4v1",
    rooms: [
      { name: "Mountain View Room", price: 520, description: "Cozy alpine room with panoramic mountain views and fireplace" },
      { name: "Chalet Suite", price: 880, description: "Private chalet-style suite with hot tub and ski room" },
      { name: "Penthouse Chalet", price: 1800, description: "Top-floor retreat with wraparound terrace and private sauna" },
    ],
  },
  {
    id: "metropolitan-grand",
    name: "The Metropolitan Grand",
    tagline: "Urban Sophistication Redefined",
    description: "A striking architectural masterpiece in the heart of the city, offering panoramic skyline views and an unrivaled urban luxury experience.",
    fullDescription: "Rising 40 stories above the glittering cityscape, The Metropolitan Grand is a bold statement of contemporary luxury. Our 120 rooms and suites feature floor-to-ceiling windows that frame the city like living art, complemented by bespoke furnishings from leading international designers. The rooftop sky bar, perched on the 40th floor, offers 360-degree views that extend to the horizon, while our ground-floor brasserie has become the city's most coveted dining destination. The Metropolitan Spa occupies an entire floor, offering a full range of treatments, a 25-meter lap pool, and a state-of-the-art fitness center. Our central location places you steps from the finest shopping, cultural institutions, and entertainment the city has to offer.",
    location: "Manhattan, New York",
    rating: 4.7,
    priceFrom: 590,
    image: metropolitan,
    gallery: [metropolitan, lobby, roomSuite, restaurant, spa],
    amenities: ["Rooftop Bar", "Spa", "Fitness Center", "Fine Dining", "Concierge", "Limousine Service", "Business Center", "Valet"],
    highlights: ["120 Luxury Rooms", "40th Floor Sky Bar", "Central Location", "Designer Interiors"],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6044.5!2d-73.97!3d40.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzM2LjAiTiA3M8KwNTgnMTIuMCJX!5e0!3m2!1sen!2s!4v1",
    rooms: [
      { name: "City View Room", price: 590, description: "Stylish room with panoramic city views and designer furnishings" },
      { name: "Executive Suite", price: 980, description: "Spacious suite with separate living area and skyline panorama" },
      { name: "Penthouse Suite", price: 3500, description: "Duplex penthouse with private terrace, butler, and helicopter transfer" },
    ],
  },
];
