import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SJ Events | Premier Event Management & Manpower Solutions — Chennai",
  description:
    "Established in 2017 in Chennai, SJ Events delivers end-to-end event management and large-scale manpower solutions across Tamil Nadu, Kerala, and Karnataka.",
  keywords: [
    "SJ Events",
    "Event Management Chennai",
    "Event Manpower Solutions South India",
    "Corporate Events Tamil Nadu",
    "Exam Manpower NEET CBSE",
    "Brand Activations Chennai",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F7F6FB] font-sans text-[#261E47] antialiased selection:bg-[#56C5C5]/25 selection:text-[#261E47]">
        {children}
      </body>
    </html>
  );
}
