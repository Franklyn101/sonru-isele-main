import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Merriweather } from "next/font/google";
import "./globals.css";
import { ContentProvider } from "@/components/site/ContentProvider";
import { SiteChrome } from "@/components/site/SiteChrome";
import { getSiteContent } from "@/lib/content/store";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sonru Isele Charity Foundation",
  description:
    "Sonru Isele Charity Foundation is a Nigerian nonprofit advancing inclusive human development through healthcare, education, enterprise support, infrastructure, accommodation and youth empowerment.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${merriweather.variable}`}>
      <body>
        <ContentProvider content={await getSiteContent()}>
          <SiteChrome>{children}</SiteChrome>
        </ContentProvider>
      </body>
    </html>
  );
}