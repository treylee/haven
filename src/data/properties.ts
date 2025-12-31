// Mock data for properties
export interface Property {
  id: string;
  name: string;
  neighborhood: string;
  city: string;
  state: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  amenities: string[];
  features: string[];
  pricePerNight: number;
  serviceFee: number;
  images: string[];
  description: string;
  workspace: {
    hasDedicatedDesk: boolean;
    wifiSpeed: number;
    hasMonitor: boolean;
  };
  building: string[];
  houseRules: string[];
  checkIn: string;
  checkOut: string;
  walkScore: number;
  bikeScore: number;
  nearbyHighlights: string;
}

export const properties: Property[] = [
  {
    id: "eastside-lofts-1",
    name: "The Eastside Lofts",
    neighborhood: "East Austin",
    city: "Austin",
    state: "TX",
    type: "1 bedroom loft",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 650,
    amenities: ["Workspace", "Parking", "Pet-friendly"],
    features: ["Exposed brick", "12ft ceilings", "Floor-to-ceiling windows"],
    pricePerNight: 85,
    serviceFee: 150,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&h=800&fit=crop",
    ],
    description: "Modern loft conversion in a restored 1920s warehouse. Walking distance to acclaimed restaurants, coffee shops, and the best of East Austin's creative scene. Perfect for remote workers who want character and convenience.",
    workspace: {
      hasDedicatedDesk: true,
      wifiSpeed: 245,
      hasMonitor: true,
    },
    building: ["Fitness center", "Rooftop deck", "Package lockers", "Bike storage"],
    houseRules: ["No smoking", "No parties or events", "Quiet hours: 10pm - 8am"],
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    walkScore: 85,
    bikeScore: 90,
    nearbyHighlights: "5 min walk to coffee, groceries, restaurants",
  },
  {
    id: "domain-tower-studio",
    name: "Domain Tower",
    neighborhood: "North Austin",
    city: "Austin",
    state: "TX",
    type: "Studio",
    bedrooms: 0,
    bathrooms: 1,
    sqft: 480,
    amenities: ["Gym", "Pool", "Concierge"],
    features: ["Modern finishes", "City views", "Smart home"],
    pricePerNight: 70,
    serviceFee: 120,
    images: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1200&h=800&fit=crop",
    ],
    description: "Sleek studio in the heart of the Domain, Austin's premier mixed-use district. Steps from Apple, Amazon, and Meta offices. Ideal for tech professionals on extended assignments.",
    workspace: {
      hasDedicatedDesk: true,
      wifiSpeed: 500,
      hasMonitor: false,
    },
    building: ["24/7 gym", "Resort-style pool", "Co-working lounge", "Pet spa"],
    houseRules: ["No smoking", "No parties or events", "Quiet hours: 10pm - 8am"],
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    walkScore: 92,
    bikeScore: 75,
    nearbyHighlights: "Walking distance to shops, dining, and tech offices",
  },
  {
    id: "south-congress-2br",
    name: "South Congress Retreat",
    neighborhood: "78704",
    city: "Austin",
    state: "TX",
    type: "2 bedroom house",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1100,
    amenities: ["Patio", "Parking", "Pet-friendly", "Workspace"],
    features: ["Private backyard", "Original hardwoods", "Designer kitchen"],
    pricePerNight: 115,
    serviceFee: 180,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&h=800&fit=crop",
    ],
    description: "Charming bungalow on a tree-lined street in Austin's most beloved neighborhood. Walk to SoCo's famous shops, food trailers, and live music venues. A true Austin experience.",
    workspace: {
      hasDedicatedDesk: true,
      wifiSpeed: 300,
      hasMonitor: true,
    },
    building: ["Private entrance", "Covered parking", "Fenced backyard"],
    houseRules: ["No smoking", "No parties or events", "Quiet hours: 10pm - 8am", "Max 4 guests"],
    checkIn: "4:00 PM",
    checkOut: "11:00 AM",
    walkScore: 88,
    bikeScore: 95,
    nearbyHighlights: "3 min walk to South Congress Ave",
  },
  {
    id: "downtown-highrise",
    name: "The Austonian",
    neighborhood: "Downtown",
    city: "Austin",
    state: "TX",
    type: "1 bedroom",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 780,
    amenities: ["Gym", "Pool", "Concierge", "Workspace"],
    features: ["Floor-to-ceiling windows", "Skyline views", "Luxury finishes"],
    pricePerNight: 135,
    serviceFee: 200,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?w=1200&h=800&fit=crop",
    ],
    description: "Premium high-rise living in Austin's tallest residential building. Sweeping views of Lady Bird Lake and the Hill Country. Walking distance to everything downtown offers.",
    workspace: {
      hasDedicatedDesk: true,
      wifiSpeed: 1000,
      hasMonitor: true,
    },
    building: ["Valet parking", "Infinity pool", "Full-service spa", "Private dining room"],
    houseRules: ["No smoking", "No parties or events", "Quiet hours: 10pm - 8am"],
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    walkScore: 98,
    bikeScore: 85,
    nearbyHighlights: "Steps to Lady Bird Lake, Rainey Street, 6th Street",
  },
  {
    id: "mueller-modern",
    name: "Mueller Modern",
    neighborhood: "Mueller",
    city: "Austin",
    state: "TX",
    type: "2 bedroom townhome",
    bedrooms: 2,
    bathrooms: 2.5,
    sqft: 1350,
    amenities: ["Garage", "Patio", "Pet-friendly", "Workspace"],
    features: ["Rooftop deck", "Smart home", "Energy efficient"],
    pricePerNight: 105,
    serviceFee: 170,
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&h=800&fit=crop",
    ],
    description: "Contemporary townhome in Austin's award-winning Mueller development. Family-friendly neighborhood with parks, trails, and a farmers market. Perfect for those wanting space and community.",
    workspace: {
      hasDedicatedDesk: true,
      wifiSpeed: 400,
      hasMonitor: true,
    },
    building: ["2-car garage", "Private rooftop", "Community pool"],
    houseRules: ["No smoking", "No parties or events", "Quiet hours: 10pm - 8am"],
    checkIn: "4:00 PM",
    checkOut: "11:00 AM",
    walkScore: 72,
    bikeScore: 88,
    nearbyHighlights: "Walk to Thinkery, Alamo Drafthouse, HEB",
  },
  {
    id: "rainey-studio",
    name: "Rainey Street Lofts",
    neighborhood: "Rainey Street",
    city: "Austin",
    state: "TX",
    type: "Studio",
    bedrooms: 0,
    bathrooms: 1,
    sqft: 520,
    amenities: ["Gym", "Pool", "Rooftop"],
    features: ["Industrial design", "Walk-in shower", "Custom closet"],
    pricePerNight: 95,
    serviceFee: 140,
    images: [
      "https://images.unsplash.com/photo-1560448075-bb485b067938?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1560449752-3fd4bdbe7df0?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1560185009-dddeb820c7b7?w=1200&h=800&fit=crop",
    ],
    description: "Urban studio in the heart of Austin's famous Rainey Street district. Surrounded by historic bungalow bars and restaurants. For those who want to be where the action is.",
    workspace: {
      hasDedicatedDesk: false,
      wifiSpeed: 300,
      hasMonitor: false,
    },
    building: ["Rooftop lounge", "Fitness center", "Dog park"],
    houseRules: ["No smoking", "No parties or events", "Quiet hours: 11pm - 7am"],
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    walkScore: 96,
    bikeScore: 90,
    nearbyHighlights: "Steps to Rainey Street bars and Lady Bird Lake",
  },
];

export const cities = [
  { name: "Austin", state: "TX", propertyCount: 47 },
  { name: "Denver", state: "CO", propertyCount: 32 },
  { name: "Nashville", state: "TN", propertyCount: 28 },
  { name: "Portland", state: "OR", propertyCount: 24 },
  { name: "Seattle", state: "WA", propertyCount: 41 },
  { name: "Miami", state: "FL", propertyCount: 38 },
  { name: "San Diego", state: "CA", propertyCount: 35 },
  { name: "Charlotte", state: "NC", propertyCount: 22 },
];

export const stayLengths = [
  { value: 14, label: "2 weeks" },
  { value: 30, label: "1 month", popular: true },
  { value: 60, label: "2 months" },
  { value: 90, label: "3 months" },
  { value: 180, label: "6 months" },
];
