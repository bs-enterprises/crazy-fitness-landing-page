export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

export interface Program {
  id: string;
  icon: string;
  title: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  color: string;
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  image: string;
  certifications: string[];
  instagram?: string;
  bio: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  span?: "normal" | "wide" | "tall";
}

export interface Video {
  id: string;
  videoId: string;
  title: string;
  description: string;
  category: string;
  duration: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  savings?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  image: string;
  role: string;
  rating: number;
  text: string;
  transformation?: string;
  duration: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  hours: WorkingHours[];
}

export interface WorkingHours {
  days: string;
  hours: string;
}
