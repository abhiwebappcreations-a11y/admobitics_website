import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partners & Collaborations",
  description:
    "Partner with Admobitics Digital Media Private Limited for franchise opportunities, fleet collaborations, agency partnerships, and strategic growth.",
  alternates: { canonical: "/partner" },
  openGraph: {
    title: "Partner With Admobitics | Mobility Digital Media",
    description:
      "Collaborate with Admobitics to expand the future of mobility-based outdoor digital advertising.",
    url: "/partner",
    type: "website",
  },
};

export default function PartnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
