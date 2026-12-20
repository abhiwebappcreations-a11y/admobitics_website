import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Admobitics Digital Media Private Limited for advertising enquiries, partnerships, and general support in Hyderabad, Telangana.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Admobitics Digital Media Private Limited",
    description:
      "Connect with our leadership team via email, phone, or WhatsApp.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
