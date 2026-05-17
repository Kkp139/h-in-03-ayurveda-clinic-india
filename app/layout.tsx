import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vaidyaraj Ayurveda | Panchkarma Center | Kerala Ayurveda Treatment | Ahmedabad",
  description:
    "Authentic Kerala Ayurveda & Panchkarma treatments. BAMS qualified Vaidya. 7-day, 14-day & 21-day packages. NRI consultations available. Heal naturally.",
  keywords:
    "ayurveda center Ahmedabad, panchkarma treatment Gujarat, Kerala ayurveda India, shirodhara treatment, abhyanga massage, ayurveda doctor near me, NRI ayurveda consultation",
  openGraph: {
    title: "Vaidyaraj Ayurveda | Panchkarma Center | Kerala Ayurveda Treatment | Ahmedabad",
    description:
      "Authentic Kerala Ayurveda & Panchkarma treatments. BAMS qualified Vaidya. 7-day, 14-day & 21-day packages. NRI consultations available.",
    locale: "en_IN",
    type: "website",
  },
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Ahmedabad, Gujarat, India",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
