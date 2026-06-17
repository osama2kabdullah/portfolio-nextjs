import siteConfig from "@/data/siteConfig";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export const generateMetadata = (pageMetadata = {}) => {
  const defaults = {
    title: siteConfig.name,
    description: siteConfig.description,
    image: `${baseUrl}/og-image.jpg`,
    type: "website",
    ...pageMetadata,
  };

  return {
    title: defaults.title,
    description: defaults.description,
    keywords: defaults.keywords,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    openGraph: {
      title: defaults.title,
      description: defaults.description,
      url: defaults.url || baseUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: defaults.image,
          width: 1200,
          height: 630,
          alt: defaults.title,
          type: "image/jpeg",
        },
      ],
      type: "website", // Always use "website" - "blog" and "article" are not valid OpenGraph types
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: defaults.title,
      description: defaults.description,
      images: [defaults.image],
      creator: "@yourtwitterhandle",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    canonical: defaults.url || baseUrl,
    alternates: {
      canonical: defaults.url || baseUrl,
    },
    icons: {
      icon: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
  };
};

export const generateStructuredData = (type, data = {}) => {
  const baseStructure = {
    "@context": "https://schema.org",
    "@type": type,
  };

  const structures = {
    Person: {
      ...baseStructure,
      name: siteConfig.name,
      url: baseUrl,
      image: `${baseUrl}/og-image.jpg`,
      description: siteConfig.description,
      jobTitle: siteConfig.tagline,
      sameAs: Object.values(siteConfig.social).filter(Boolean),
      location: {
        "@type": "Place",
        name: siteConfig.location,
      },
      email: `mailto:${siteConfig.email}`,
      ...data,
    },
    LocalBusiness: {
      ...baseStructure,
      name: siteConfig.name,
      description: siteConfig.description,
      url: baseUrl,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      image: `${baseUrl}/og-image.jpg`,
      sameAs: Object.values(siteConfig.social).filter(Boolean),
      areaServed: "Worldwide",
      ...data,
    },
    BlogPosting: {
      ...baseStructure,
      headline: data.title,
      description: data.excerpt,
      image: data.image,
      datePublished: data.date,
      author: {
        "@type": "Person",
        name: siteConfig.name,
      },
      ...data,
    },
    CreativeWork: {
      ...baseStructure,
      name: data.title,
      description: data.description,
      image: data.image,
      creator: {
        "@type": "Person",
        name: siteConfig.name,
      },
      ...data,
    },
    BreadcrumbList: {
      ...baseStructure,
      itemListElement: data.items || [],
      ...data,
    },
  };

  return structures[type] || baseStructure;
};
