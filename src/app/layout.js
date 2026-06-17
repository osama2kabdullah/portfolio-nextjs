import { Inter } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { generateMetadata, generateStructuredData } from "@/utils/seoMetadata";
import siteConfig from "@/data/siteConfig";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export const metadata = {
  ...generateMetadata({
    title: {
      default: `${siteConfig.name} — ${siteConfig.tagline}`,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: [
      "Shopify Developer",
      "Shopify Theme Development",
      "Shopify Expert",
      "eCommerce Developer",
      "Shopify App Development",
      "Liquid Development",
      "Theme Customization",
      "Web Developer",
      "Freelance Developer",
    ],
    url: baseUrl,
  }),
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: siteConfig.name,
  },
  formatDetection: {
    telephone: false,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
};

export default function RootLayout({ children }) {
  const structuredData = generateStructuredData("Person", {
    image: `${baseUrl}/og-image.jpg`,
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  });

  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS Prefetch */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* Additional SEO meta tags */}
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <NextTopLoader
          color="#0ea5e9"
          height={3}
          showSpinner={false}
          shadow="0 0 10px #0ea5e9, 0 0 5px #0ea5e9"
        />
        <Header />
        <main className="flex-1" role="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
