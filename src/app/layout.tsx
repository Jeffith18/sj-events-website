import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SJ Events | Premier Event Management & Manpower Solutions — Chennai",
  description:
    "Established in 2017 in Chennai, SJ Events delivers end-to-end corporate event management, brand activations, weddings, and large-scale manpower solutions across Tamil Nadu, Kerala, and Karnataka.",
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
    <html lang="en" className="scroll-smooth antialiased">
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#D97706]/20 selection:text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
