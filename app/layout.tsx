import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { personal } from "@/lib/data";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(personal.siteUrl),
  title: {
    default: `${personal.name} | Full Stack Developer & AI Developer`,
    template: `%s | ${personal.name}`,
  },
  description: `${personal.name} is a Full Stack Developer and AI Developer based in ${personal.location}, specializing in React, Next.js, FastAPI, and AI-powered web applications.`,
  keywords: [
    "Amul Dhote",
    "Full Stack Developer",
    "AI Developer",
    "Next.js Developer",
    "React Developer",
    "FastAPI Developer",
    "Python Developer",
    "Indore Developer",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: personal.name, url: personal.siteUrl }],
  creator: personal.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: personal.siteUrl,
    title: `${personal.name} | Full Stack Developer & AI Developer`,
    description:
      "Full Stack Developer & AI Developer building scalable web apps, REST APIs, and AI-powered systems.",
    siteName: `${personal.name} Portfolio`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${personal.name} — Full Stack Developer & AI Developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} | Full Stack Developer & AI Developer`,
    description:
      "Full Stack Developer & AI Developer building scalable web apps, REST APIs, and AI-powered systems.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  alternates: {
    canonical: personal.siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a14",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.titles.join(" / "),
  url: personal.siteUrl,
  email: personal.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Indore",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  sameAs: [personal.github, personal.linkedin],
  knowsAbout: [
    "Full Stack Development",
    "Artificial Intelligence",
    "React",
    "Next.js",
    "FastAPI",
    "REST APIs",
    "PostgreSQL",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Prevent flash of incorrect theme before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('theme');
                if (theme === 'light') {
                  document.documentElement.classList.add('light');
                }
              } catch (e) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body`}>
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent-purple focus:px-4 focus:py-2 focus:text-sm focus:text-white"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
