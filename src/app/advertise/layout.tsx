import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advertise With Us",
  description:
    "Launch impactful mobility-based digital advertising campaigns with Admobitics Digital Media Private Limited. Submit an enquiry and our team will connect with you on WhatsApp.",
  keywords: [
    "Digital Advertising Company in Hyderabad",
    "Auto Advertising in India",
    "Outdoor Digital Advertising",
    "Mobility-Based Advertising",
    "in-auto digital screen ads",
  ],
  alternates: { canonical: "/advertise" },
  openGraph: {
    title: "Advertise With Us | Admobitics Digital Media",
    description:
      "Connect your brand with urban commuters through eye-level digital screens. Submit a campaign enquiry today.",
    url: "/advertise",
    type: "website",
  },
};

export default function AdvertiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
