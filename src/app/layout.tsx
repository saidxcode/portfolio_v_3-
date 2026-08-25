import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";
import { profile } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description:
    "Junior Data Analyst in Alger, Algeria. SQL, Python and Power BI case studies in pharma production, inventory forecasting and machine learning.",
  keywords: [
    "Data Analyst",
    "Junior Data Scientist",
    "SQL",
    "Python",
    "Power BI",
    "Forecasting",
    "Alger",
    "Algeria",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.siteUrl,
    siteName: `${profile.name} — Portfolio`,
    title: `${profile.name} — ${profile.role}`,
    description:
      "SQL, Python and Power BI case studies in pharma production, inventory forecasting and machine learning.",
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — ${profile.role}`,
    description:
      "SQL, Python and Power BI case studies in pharma production, inventory forecasting and machine learning.",
  },
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.targetRoles.join(", "),
  email: `mailto:${profile.email}`,
  telephone: profile.phoneLink,
  address: { "@type": "PostalAddress", addressLocality: "Alger", addressCountry: "DZ" },
  knowsLanguage: ["Arabic", "English", "French"],
  knowsAbout: [
    "SQL",
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Power BI",
    "DAX",
    "Time-series forecasting",
    "Operations research",
  ],
  alumniOf: [{ "@type": "CollegeOrUniversity", name: "USTHB" }],
  url: profile.siteUrl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
