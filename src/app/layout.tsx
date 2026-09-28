import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const jetbrains = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
});

const SITE_URL = "https://23f2003236.github.io";
const TITLE = "Rohan Kumar — AI/ML Engineer & Full-Stack Developer";
const DESCRIPTION =
  "Rohan Kumar is a 3rd-year Data Science student at IIT Madras building intelligent software systems end to end — autonomous LLM agents, transformer ensembles, and full-stack products. Explore selected engineering case studies.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Rohan Kumar",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "IIT Madras",
    "Data Science",
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "LangChain",
    "FastAPI",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Rohan Kumar", url: SITE_URL }],
  creator: "Rohan Kumar",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Rohan Kumar",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Rohan Kumar — AI/ML Engineer & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0e",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rohan Kumar",
  url: SITE_URL,
  email: "mailto:rohanobroy17@gmail.com",
  jobTitle: "AI/ML Engineer & Full-Stack Developer",
  description: DESCRIPTION,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology Madras",
  },
  knowsAbout: [
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "Full-Stack Development",
    "Backend Engineering",
    "Data Science",
  ],
  sameAs: [
    "https://github.com/23f2003236",
    "https://www.linkedin.com/in/rohan-k-066b36410/",
    "https://www.kaggle.com/lukerohan",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable} antialiased bg-background text-foreground font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
