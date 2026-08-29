export interface Activity {
  id: string;
  title: string;
  date: string;
  location: string;
  category: string;
  description: string;
  objective: string;
  action: string;
  impact: string;
  volunteers: number;
  peopleReached: number;
  image: string;
}

export const activities: Activity[] = [
  {
    id: "food-distribution",
    title: "Community Food Distribution",
    date: "2026", // [PLACEHOLDER DATE]
    location: "Morocco",
    category: "Community Support",
    description: "Helped distribute essential food supplies to local families in need.",
    objective: "Help provide food and essential supplies to people in need during challenging times.",
    action: "Organized logistics, packed food boxes, and directly distributed meals to over 50 families in the neighborhood.",
    impact: "Provided temporary food security for multiple households and strengthened community bonds.",
    volunteers: 12,
    peopleReached: 150,
    image: "https://images.unsplash.com/photo-1593113514676-5918bc3a5049?q=80&w=800&auto=format&fit=crop", // [PLACEHOLDER IMAGE]
  },
  {
    id: "neighborhood-cleanup",
    title: "Neighborhood Cleanup Drive",
    date: "2026",
    location: "Morocco",
    category: "Environment",
    description: "Participated in a local initiative to clean public parks and streets.",
    objective: "Create a cleaner, safer, and healthier environment for residents and children.",
    action: "Collected waste, separated recyclables, and planted small trees in communal spaces.",
    impact: "Cleared over 200kg of waste and revitalized a local park for children to play.",
    volunteers: 25,
    peopleReached: 500,
    image: "https://images.unsplash.com/photo-1618477461853-cf6ed80f48f5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "donation-drive",
    title: "Winter Clothing Donation",
    date: "2026",
    location: "Morocco",
    category: "Solidarity",
    description: "Collected and distributed warm clothes for vulnerable individuals during winter.",
    objective: "Ensure that people in remote or underserved areas have adequate clothing for the cold season.",
    action: "Set up collection points, sorted donated clothes by size and type, and delivered them directly to communities.",
    impact: "Distributed warm clothing to over 80 individuals, providing comfort during winter.",
    volunteers: 8,
    peopleReached: 80,
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "youth-mentorship",
    title: "Youth Community Event",
    date: "2026",
    location: "Morocco",
    category: "Education",
    description: "Helped organize an educational and recreational event for local youth.",
    objective: "Provide a safe, engaging space for children to learn and play.",
    action: "Facilitated group games, assisted in educational workshops, and managed event logistics.",
    impact: "Engaged 40+ children in constructive activities and fostered teamwork.",
    volunteers: 15,
    peopleReached: 40,
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop",
  }
  // [ADD REAL ACTIVITIES HERE]
];
