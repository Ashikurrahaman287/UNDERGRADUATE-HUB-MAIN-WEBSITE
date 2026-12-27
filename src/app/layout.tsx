import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://undergraduatehub.com"),
  title: {
    default: "Undergraduate HUB | Building What Comes Next",
    template: "%s | Undergraduate HUB",
  },
  description:
    "Undergraduate HUB is an independent venture group building businesses, platforms, and experiences for the next generation.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Undergraduate HUB",
    title: "Undergraduate HUB | Building What Comes Next",
    description:
      "An independent venture group building businesses, platforms, and experiences for the next generation.",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="site-frame">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
