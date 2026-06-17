import { Inter } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Your Name — Shopify Developer & eCommerce Expert",
    template: "%s | Your Name",
  },
  description:
    "Expert Shopify developer specializing in custom themes, store design, complex features, and app development. Available for hire on Upwork.",
  keywords: [
    "Shopify Developer",
    "Shopify Theme Development",
    "Shopify Expert",
    "eCommerce Developer",
    "Shopify App Development",
  ],
  openGraph: {
    title: "Your Name — Shopify Developer & eCommerce Expert",
    description:
      "Expert Shopify developer specializing in custom themes, store design, complex features, and app development.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <NextTopLoader
          color="#0ea5e9"
          height={3}
          showSpinner={false}
          shadow="0 0 10px #0ea5e9, 0 0 5px #0ea5e9"
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
