import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import Sidebar from "@/components/nav/Sidebar";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = "https://tyler-teufel.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tyler Teufel — Software Engineer",
    template: "%s | Tyler Teufel",
  },
  description:
    "Software Engineer I (DevOps) at LPL Financial. Auburn CS grad. I build deployment pipelines, feature-flag platforms, and developer tooling.",
  keywords: [
    "Tyler Teufel",
    "Software Engineer",
    "DevOps",
    "LPL Financial",
    "Auburn University",
    "Kubernetes",
    "Terraform",
    "GitHub Actions",
    "LaunchDarkly",
  ],
  authors: [{ name: "Tyler Teufel", url: siteUrl }],
  creator: "Tyler Teufel",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Tyler Teufel — Software Engineer",
    description:
      "Software Engineer I (DevOps) at LPL Financial. Auburn CS grad. Deployment pipelines, feature flags, and developer tooling.",
    siteName: "Tyler Teufel",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tyler Teufel — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tyler Teufel — Software Engineer",
    description:
      "Software Engineer I (DevOps) at LPL Financial. Auburn CS grad.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1117",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-deep text-primary min-h-screen">
        <Sidebar />
        {/* Sidebar offset on desktop; full-width on mobile */}
        <div className="md:pl-[var(--spacing-sidebar)]">
          {children}
        </div>
      </body>
    </html>
  );
}
