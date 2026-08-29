export interface Document {
  id: string;
  title: string;
  organization: string;
  date: string;
  type: "Certificate" | "Letter" | "Recommendation";
  status: "Placeholder" | "Available";
  url?: string;
}

export const documents: Document[] = [
  {
    id: "doc-1",
    title: "Volunteer Training Certificate",
    organization: "Local NGO",
    date: "2026",
    type: "Certificate",
    status: "Placeholder"
  },
  {
    id: "doc-2",
    title: "Participation Letter",
    organization: "Community Center",
    date: "2026",
    type: "Letter",
    status: "Placeholder"
  },
  {
    id: "doc-3",
    title: "Recommendation",
    organization: "Volunteer Coordinator",
    date: "2026",
    type: "Recommendation",
    status: "Placeholder"
  }
];
// [PLACEHOLDER - UPDATE WITH REAL DOCUMENTS]
