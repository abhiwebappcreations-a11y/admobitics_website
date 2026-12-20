import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at Admobitics",
  description:
    "Join Admobitics Digital Media Private Limited and help build the future of mobility-based outdoor digital advertising in India.",
  alternates: { canonical: "/careers" },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
