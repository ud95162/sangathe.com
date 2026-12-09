import type { NavItem } from "@/lib/types";

export const navItems: NavItem[] = [
  { slug: "home", name: "முகப்பு", href: "/" },
  { slug: "top-news", name: "பிரதான செய்திகள்", href: "/top-news" },
  { slug: "local", name: "உள்ளூர் செய்திகள்", href: "/local" },
  { slug: "sri-lanka", name: "இலங்கை", href: "/sri-lanka" },
  { slug: "india", name: "இந்திய செய்திகள்", href: "/india" },
  { slug: "world", name: "உலகம்", href: "/world" },
  { slug: "politics", name: "அரசியல்", href: "/politics", more: true, drawerMore: true },
  { slug: "business", name: "வணிகம்", href: "/business", more: true, drawerMore: true },
  { slug: "sports", name: "விளையாட்டு", href: "/sports" },
  { slug: "cinema", name: "சினிமா", href: "/cinema", more: true, drawerMore: true },
  { slug: "technology", name: "தொழில்நுட்பம்", href: "/technology", more: true, drawerMore: true },
  { slug: "articles", name: "கட்டுரைகள்", href: "/articles" },
  { slug: "video", name: "காணொளி", href: "/video", more: true },
  { slug: "photos", name: "படங்கள்", href: "/photos", more: true },
  { slug: "advertisements", name: "விளம்பரம்", href: "/advertisements", menuOnly: true, drawerMore: true },
  { slug: "greetings", name: "வாழ்த்துக்கள்", href: "/greetings", menuOnly: true, drawerMore: true },
  { slug: "obituaries", name: "மரண அறிவித்தல்", href: "/obituaries", menuOnly: true, drawerMore: true },
];
