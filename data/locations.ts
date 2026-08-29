export interface Location {
  id: string;
  name: string;
  coordinates: { x: number; y: number }; // Relative percentage for map positioning
  activitiesCount: number;
  featuredActivity: string;
}

export const locations: Location[] = [
  {
    id: "casablanca",
    name: "Casablanca",
    coordinates: { x: 45, y: 35 },
    activitiesCount: 5,
    featuredActivity: "Community Food Distribution"
  },
  {
    id: "rabat",
    name: "Rabat",
    coordinates: { x: 50, y: 28 },
    activitiesCount: 3,
    featuredActivity: "Environmental Cleanup"
  },
  {
    id: "marrakech",
    name: "Marrakech",
    coordinates: { x: 38, y: 55 },
    activitiesCount: 2,
    featuredActivity: "Youth Mentorship Event"
  },
  {
    id: "beni-mellal",
    name: "Beni Mellal",
    coordinates: { x: 55, y: 48 },
    activitiesCount: 2,
    featuredActivity: "Winter Clothing Drive"
  }
];
// [PLACEHOLDER - UPDATE WITH REAL LOCATIONS]
