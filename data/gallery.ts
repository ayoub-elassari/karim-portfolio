export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
  date: string;
  location: string;
  width?: number;
  height?: number;
}

export const galleryCategories = ["All", "Community", "Environment", "Solidarity", "Events"];

export const galleryImages: GalleryImage[] = [
  {
    id: "img-1",
    url: "https://picsum.photos/seed/gallery1/800/600",
    title: "Food Distribution Prep",
    category: "Community",
    date: "2026",
    location: "Morocco"
  },
  {
    id: "img-2",
    url: "https://picsum.photos/seed/gallery2/800/600",
    title: "Park Cleanup Team",
    category: "Environment",
    date: "2026",
    location: "Morocco"
  },
  {
    id: "img-3",
    url: "https://picsum.photos/seed/gallery3/800/600",
    title: "Winter Clothing Drive",
    category: "Solidarity",
    date: "2026",
    location: "Morocco"
  },
  {
    id: "img-4",
    url: "https://picsum.photos/seed/gallery4/800/600",
    title: "Youth Workshop",
    category: "Events",
    date: "2026",
    location: "Morocco"
  },
  {
    id: "img-5",
    url: "https://picsum.photos/seed/gallery5/800/600",
    title: "Community Outreach",
    category: "Community",
    date: "2026",
    location: "Morocco"
  },
  {
    id: "img-6",
    url: "https://picsum.photos/seed/gallery6/800/600",
    title: "Environmental Awareness",
    category: "Environment",
    date: "2026",
    location: "Morocco"
  }
];
