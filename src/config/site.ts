export interface NetworkStats {
  totalScreens: number;
  citiesCovered: number;
  monthlyPassengerReach: number;
  activeMobilityPartners: number;
  lastUpdated?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const siteConfig = {
  name: "Admobitics Digital Media Private Limited",
  shortName: "Admobitics",
  tagline: "Ads That Move. Brands That Grow.",
  description:
    "Redefining outdoor advertising through innovative mobility-based digital media solutions. We connect brands with audiences through advertising experiences that move with the city.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://admobitics.vercel.app"),
  operatingStage: "pilot",
  operatingRegion: "Hyderabad, Telangana, India",

  // Default honest, verified pilot statistics.
  // Automatically overridden when updated in Supabase `site_stats` table via the Admin Dashboard.
  defaultStats: {
    totalScreens: 10,
    citiesCovered: 1,
    monthlyPassengerReach: 0, // Set to 0 until verified reporting data is entered in Admin Dashboard
    activeMobilityPartners: 10,
  } as NetworkStats,

  // Only genuine verified testimonials are displayed.
  // While empty, the Testimonials section remains cleanly hidden.
  testimonials: [] as TestimonialItem[],

  targetZones: [
    "Hitec City & Madhapur",
    "Gachibowli & Financial District",
    "Banjara Hills & Jubilee Hills",
    "Secunderabad & Begumpet",
    "Ameerpet & Punjagutta",
    "Dilsukhnagar & LB Nagar",
  ],

  solutions: [
    {
      id: "auto-digital",
      title: "Auto-Rickshaw Digital Advertising",
      shortTitle: "Auto-Rickshaw Displays",
      status: "Flagship — Active",
      isActive: true,
      summary:
        "Passenger-facing Full HD digital displays mounted inside commercial auto-rickshaws, delivering uninterrupted brand recall throughout daily urban commutes.",
      highlights: [
        "Eye-level 16:9 Full HD passenger displays",
        "Captive 15–25 minute average ride attention",
        "Corridor-focused city deployment across Hyderabad",
        "Centrally scheduled campaign playlists",
      ],
    },
    {
      id: "bus-advertising",
      title: "Bus Advertising",
      shortTitle: "Transit Bus Media",
      status: "Future Roadmap",
      isActive: false,
      summary:
        "High-frequency digital and transit media formats designed for intra-city and commuter bus corridors to deliver mass-scale urban visibility.",
      highlights: [
        "High-capacity daily commuter corridors",
        "Planned digital passenger screens",
        "City-wide brand frequency expansion",
      ],
    },
    {
      id: "cab-advertising",
      title: "Cab Advertising",
      shortTitle: "Connected Cab Screens",
      status: "Future Roadmap",
      isActive: false,
      summary:
        "Sleek in-cabin digital displays for ride-hailing and corporate fleet cabs targeting airport travelers, business professionals, and premium urban riders.",
      highlights: [
        "Executive & airport transit audiences",
        "Interactive QR-ready digital formats",
        "Targeted commercial district routes",
      ],
    },
    {
      id: "mobile-digital",
      title: "Mobile Digital Advertising Solutions",
      shortTitle: "Mobile DOOH Network",
      status: "Future Roadmap",
      isActive: false,
      summary:
        "Cloud-connected mobile LED and smart transit display formats combining flexible routing with data-backed urban campaign scheduling.",
      highlights: [
        "Event & product launch corridors",
        "Dynamic time-of-day ad scheduling",
        "Unified analytics & reporting layer",
      ],
    },
    {
      id: "custom-solutions",
      title: "Custom Advertising Solutions",
      shortTitle: "Custom Brand Activations",
      status: "Available on Request",
      isActive: true,
      summary:
        "Tailored multi-corridor mobility campaigns, hyperlocal launch activations, and strategic brand partnerships engineered around your specific business goals.",
      highlights: [
        "Dedicated campaign planning & creative guidance",
        "Custom zone & duration structures",
        "Direct consultation with our leadership team",
      ],
    },
  ],

  founders: [
    {
      name: "Thrishanth Yadav",
      title: "Director & Founder",
      phone: "+91 76598 88483",
      rawPhone: "917659888483",
    },
    {
      name: "Vivek Gudala",
      title: "Director & Founder",
      phone: "+91 93902 75151",
      rawPhone: "919390275151",
    },
    {
      name: "Madhan Akula",
      title: "Director & Founder",
      phone: "+91 95153 23535",
      rawPhone: "919515323535",
    },
  ],

  contact: {
    registeredAddress: "Hyderabad, Telangana, India",
    email: "admobitics@gmail.com",
    phone: "+91 76598 88483",
    whatsapp: "+91 76598 88483",
    whatsappRaw: "917659888483",
    operatingHours: "Monday to Saturday, 9:30 AM – 6:30 PM IST",
    social: {
      linkedin: "",
      instagram: "",
      youtube: "",
      x: "",
    },
  },

  whatsappMessages: {
    advertiser:
      "Hello Admobitics team, I am interested in advertising with your mobility digital media network. Please connect with me to discuss our campaign requirements.",
    partner:
      "Hello Admobitics team, I am interested in partnering with Admobitics Digital Media Private Limited. Please share collaboration details.",
    career:
      "Hello Admobitics team, I would like to enquire about career opportunities at Admobitics.",
    general:
      "Hello Admobitics team, I would like to connect regarding your mobility-based digital advertising network.",
  },

  creativeSpecs: {
    orientation: "Landscape (16:9)",
    resolution: "1920 × 1080 (Full HD)",
    slotDuration: "10 to 15 seconds",
    audioPolicy: "Silent playback (clean typography & captions recommended)",
    supportedFormats: "MP4 (H.264 video), high-resolution PNG / JPG",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Solutions", href: "/solutions" },
    { label: "Our Network", href: "/network" },
    { label: "Partners", href: "/partner" },
    { label: "Careers", href: "/careers" },
    { label: "Contact Us", href: "/contact" },
  ],

  legalLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Cookie Notice", href: "/cookies" },
    { label: "Enquiry Disclaimer", href: "/disclaimer" },
  ],
};
