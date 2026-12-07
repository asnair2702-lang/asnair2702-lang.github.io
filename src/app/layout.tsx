import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/profile";
import { email, socialLinks } from "@/content/social-links";
import { siteUrl } from "@/content/site";
import { education } from "@/content/education";
import { Providers } from "@/components/Providers";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const title = `${profile.name}: ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.seoDescription,
  authors: [{ name: profile.name }],
  keywords: [
    profile.name,
    "mechanical engineer",
    "fluid and thermal sciences",
    "GATE XE",
    "TKM College of Engineering",
    "technical content review",
    "defence procurement",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title,
    description: profile.seoDescription,
    url: "/",
    siteName: profile.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description: profile.seoDescription },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0d" },
    { media: "(prefers-color-scheme: light)", color: "#f2efe7" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${email}`,
    url: siteUrl,
    image: `${siteUrl}/portrait.jpg`,
    address: { "@type": "PostalAddress", addressLocality: "Kharagpur", addressRegion: "West Bengal", addressCountry: "IN" },
    affiliation: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Kharagpur" },
    alumniOf: education.filter((e) => e.id !== "iitkgp").map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
    knowsAbout: ["Thermodynamics", "Fluid mechanics", "Heat transfer", "Finite element analysis", "Computational fluid dynamics", "Machine design"],
    sameAs: socialLinks.filter((s) => s.href).map((s) => s.href),
  },
};

// Applies the saved theme before first paint (no flash).
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
