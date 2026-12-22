import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { siteConfig } from "@/config/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = siteConfig.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Admobitics | Digital Advertising Company in Hyderabad",
    template: `%s | Admobitics Digital Media`,
  },
  description:
    "Admobitics Digital Media Private Limited is redefining outdoor advertising through mobility-based digital media solutions. Ads That Move. Brands That Grow.",
  applicationName: "Admobitics",
  authors: [
    {
      name: "Admobitics Digital Media Private Limited",
      url: siteUrl,
    },
  ],
  generator: "Next.js",
  keywords: [
    "Digital Advertising Company in Hyderabad",
    "Auto Advertising in India",
    "Outdoor Digital Advertising",
    "Mobility-Based Advertising",
    "Digital Advertising Network",
    "in-auto digital screens hyderabad",
    "auto rickshaw advertising hyderabad",
    "admobitics",
    "admobitics digital media",
    "transit DOOH advertising india",
  ],
  referrer: "origin-when-cross-origin",
  creator: "Admobitics Digital Media Private Limited",
  publisher: "Admobitics Digital Media Private Limited",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Admobitics — Ads That Move. Brands That Grow.",
    description:
      "Redefining outdoor advertising through innovative mobility-based digital media solutions across Hyderabad and India.",
    url: siteUrl,
    siteName: "Admobitics Digital Media Private Limited",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/admobitics-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Admobitics Digital Media Private Limited",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Admobitics — Ads That Move. Brands That Grow.",
    description:
      "Next-generation mobility-based digital advertising network redefining outdoor media.",
    images: ["/admobitics-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Advertising & Marketing Technology",
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad",
    "geo.position": "17.3850;78.4867",
    ICBM: "17.3850, 78.4867",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AdvertisingAgency",
        "@id": `${siteUrl}/#organization`,
        name: "Admobitics Digital Media Private Limited",
        alternateName: ["Admobitics", "Admobitics Digital Media"],
        url: siteUrl,
        logo: `${siteUrl}/admobitics-logo.jpg`,
        image: `${siteUrl}/admobitics-logo.jpg`,
        description:
          "Redefining outdoor advertising through innovative mobility-based digital media solutions. Digital Advertising Company in Hyderabad building the future of auto advertising in India.",
        telephone: "+91-7659888483",
        email: "admobitics@gmail.com",
        sameAs: [
          siteConfig.contact.social.instagram,
        ].filter(Boolean),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 17.385,
          longitude: 78.4867,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:30",
            closes: "18:30",
          },
        ],
        founder: [
          {
            "@type": "Person",
            name: "Thrishanth Yadav",
            jobTitle: "Director & Founder",
          },
          {
            "@type": "Person",
            name: "Vivek Gudala",
            jobTitle: "Director & Founder",
          },
          {
            "@type": "Person",
            name: "Madhan Akula",
            jobTitle: "Director & Founder",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Hyderabad" },
          { "@type": "State", name: "Telangana" },
          { "@type": "Country", name: "India" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Admobitics Digital Media Private Limited",
        description:
          "Mobility-Based Digital Advertising Network — Ads That Move. Brands That Grow.",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en" className={jakarta.variable}>
      <head>
        <link rel="icon" href="/icon.png" sizes="32x32" type="image/png" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex flex-col min-h-screen bg-[#FAFAF9] text-[#111318] font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
