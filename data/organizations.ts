export interface Organization {
  id: string;
  name: string;
  location: string;
  role: string;
  date: string;
  logoUrl?: string;
}

export const organizations: Organization[] = [
  {
    id: "org-1",
    name: "Community Action NGO",
    location: "Morocco",
    role: "Volunteer",
    date: "2026"
  },
  {
    id: "org-2",
    name: "Local Solidarity Group",
    location: "Morocco",
    role: "Event Assistant",
    date: "2026"
  },
  {
    id: "org-3",
    name: "Environmental Alliance",
    location: "Morocco",
    role: "Participant",
    date: "2026"
  }
];
// [PLACEHOLDER - UPDATE WITH REAL ORGANIZATIONS]
