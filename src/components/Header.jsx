"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import siteConfig from "@/data/siteConfig";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[calc(100%-2rem)] max-w-7xl rounded-none ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-lg border border-white/20"
          : "bg-white/50 backdrop-blur-md shadow-sm border border-white/10"
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 lg:h-16">
          {/* Logo / Name */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-lg text-foreground hover:text-accent transition-colors"
          >
            <span className="w-8 h-8 rounded-none bg-accent text-white flex items-center justify-center text-sm font-bold">
              {siteConfig.firstName.charAt(0)}
              {siteConfig.lastName.charAt(0)}
            </span>
            <span className="hidden sm:inline">{siteConfig.name}</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-none text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-accent bg-accent-light"
                    : "text-muted hover:text-foreground hover:bg-section-alt"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              Download CV
            </a>
            <Link
              href="/hire"
              className="inline-flex items-center gap-2 px-5 py-2 bg-accent text-white text-sm font-medium rounded-none hover:bg-accent-hover transition-colors shadow-md shadow-accent/20"
            >
              <Image src="/images/upwork-logo.png" alt="Upwork" width={16} height={16} className="object-contain brightness-0 invert" />
              Hire Me
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-none text-muted hover:text-foreground hover:bg-section-alt transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-xl border border-card-border rounded-none shadow-xl overflow-hidden">
          <nav className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-2.5 rounded-none text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-accent bg-accent-light"
                    : "text-muted hover:text-foreground hover:bg-section-alt"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 mt-3 border-t border-card-border space-y-2">
              <a
                href={siteConfig.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2.5 text-sm text-muted hover:text-foreground transition-colors"
              >
                📄 Download CV
              </a>
              <Link
                href="/hire"
                className="block px-4 py-2.5 bg-accent text-white text-sm font-medium rounded-none text-center hover:bg-accent-hover transition-colors shadow-sm shadow-accent/20"
              >
                Hire Me on Upwork
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
