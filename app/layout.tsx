import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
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
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function() {
              try {
                var theme = localStorage.getItem('theme') || 'system';
                var isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                if (isDark) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            })()`,
          }}
        />
      </head>
      <body className="bg-[#F5FBFF] dark:bg-[#081321] text-[#0F172A] dark:text-[#F5FBFF] antialiased selection:bg-[#BCE7FF] dark:selection:bg-[#19334B] selection:text-[#0F172A] dark:selection:text-[#78C6FF] min-h-screen">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
