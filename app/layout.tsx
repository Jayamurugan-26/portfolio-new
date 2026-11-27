import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jayamurugan Balaji — Aspiring Full Stack Developer",
  description:
    "Personal portfolio of Jayamurugan Balaji, an IT student at KIOT (2025–2029) passionate about full stack web development, React, Next.js, and building practical applications.",
  keywords: [
    "Jayamurugan Balaji",
    "Full Stack Developer",
    "React Developer",
    "Next.js",
    "IT Student",
    "KIOT",
    "Portfolio",
    "Web Developer",
  ],
  authors: [{ name: "Jayamurugan Balaji" }],
  creator: "Jayamurugan Balaji",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://jayamurugan.dev",
    title: "Jayamurugan Balaji — Aspiring Full Stack Developer",
    description:
      "IT student at KIOT building practical full-stack web applications. Explore my projects, journey, and skills.",
    siteName: "Jayamurugan Balaji Portfolio",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jayamurugan Balaji — Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayamurugan Balaji — Aspiring Full Stack Developer",
    description:
      "IT student at KIOT building practical full-stack web applications.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#F5FBFF] text-[#0F172A] antialiased selection:bg-[#BCE7FF] selection:text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
