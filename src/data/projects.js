const projects = [
  {
    slug: "luxe-beauty-store",
    title: "Luxe Beauty Store",
    tagline: "A premium Shopify store for a luxury beauty brand",
    thumbnail: "/images/projects/project-1.jpg",
    category: "Store Design",
    client: "Luxe Beauty Co.",
    duration: "6 weeks",
    technologies: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "CSS3",
      "Metafields",
    ],
    challenge:
      "The client needed a high-end, visually stunning Shopify store that reflected their luxury brand identity. Their existing store had poor conversion rates and a dated design that didn't match their premium product line.",
    solution:
      "I designed and developed a completely custom Shopify theme from scratch, focusing on elegant typography, smooth animations, and a streamlined checkout experience. Implemented custom metafields for detailed product information and integrated loyalty program features.",
    results:
      "The new store saw a 45% increase in conversion rate within the first month. Average session duration increased by 60%, and the bounce rate dropped by 35%. The client reported a 2x increase in monthly revenue.",
    images: [
      "/images/projects/project-1.jpg",
      "/images/projects/project-1-detail.jpg",
    ],
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    slug: "organic-food-marketplace",
    title: "Organic Food Marketplace",
    tagline: "Multi-vendor marketplace for organic food products",
    thumbnail: "/images/projects/project-2.jpg",
    category: "Custom Features",
    client: "GreenBasket Foods",
    duration: "10 weeks",
    technologies: [
      "Shopify Plus",
      "Liquid",
      "React",
      "Node.js",
      "Shopify API",
    ],
    challenge:
      "The client wanted to transform their single-vendor Shopify store into a multi-vendor marketplace where organic farmers could list and sell their products directly to consumers.",
    solution:
      "Built a custom multi-vendor solution on Shopify Plus using custom apps and the Shopify Admin API. Developed vendor dashboards, automated commission calculations, and integrated real-time inventory sync across vendors.",
    results:
      "Successfully onboarded 50+ vendors within the first quarter. The marketplace processed over $200K in transactions during the first three months, with a 98% vendor satisfaction rate.",
    images: [
      "/images/projects/project-2.jpg",
      "/images/projects/project-2-detail.jpg",
    ],
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    slug: "fitness-apparel-theme",
    title: "FitGear Custom Theme",
    tagline: "High-performance custom Shopify theme for fitness apparel",
    thumbnail: "/images/projects/project-3.jpg",
    category: "Theme Development",
    client: "FitGear Athletics",
    duration: "8 weeks",
    technologies: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "Tailwind CSS",
      "Alpine.js",
    ],
    challenge:
      "FitGear needed a blazing-fast, mobile-first Shopify theme that could handle their large product catalog (2000+ SKUs) while maintaining sub-2-second page load times.",
    solution:
      "Developed a custom Dawn-based theme optimized for performance. Implemented lazy loading, code splitting, and image optimization. Built a custom mega-menu for easy catalog navigation and integrated dynamic filtering with AJAX.",
    results:
      "Achieved a 95+ Lighthouse performance score. Page load time reduced from 4.5s to 1.8s. Mobile conversion rate increased by 55%, and the overall site speed contributed to a 30% improvement in SEO rankings.",
    images: [
      "/images/projects/project-3.jpg",
      "/images/projects/project-3-detail.jpg",
    ],
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    slug: "subscription-box-app",
    title: "SubBox Manager",
    tagline: "Custom Shopify app for subscription box management",
    thumbnail: "/images/projects/project-4.jpg",
    category: "App Development",
    client: "CrateJoy Supplements",
    duration: "12 weeks",
    technologies: [
      "Shopify App",
      "React",
      "Node.js",
      "GraphQL",
      "Prisma",
      "PostgreSQL",
    ],
    challenge:
      "The client ran a supplement subscription service and needed a custom app to manage recurring orders, allow customers to customize their boxes, and handle complex billing scenarios.",
    solution:
      "Built a full-featured Shopify app using the Remix framework with Polaris UI components. Implemented subscription management, box customization, billing management with Shopify Billing API, and automated email notifications.",
    results:
      "The app now manages 5,000+ active subscriptions with a 92% retention rate. Customer churn decreased by 40% thanks to the easy box customization feature. The client saved $2,000/month by replacing their previous third-party subscription service.",
    images: [
      "/images/projects/project-4.jpg",
      "/images/projects/project-4-detail.jpg",
    ],
    liveUrl: "https://example.com",
    featured: false,
  },
  {
    slug: "fashion-store-migration",
    title: "StyleHouse Migration",
    tagline: "Complete WooCommerce to Shopify migration",
    thumbnail: "/images/projects/project-5.jpg",
    category: "Store Design",
    client: "StyleHouse Fashion",
    duration: "4 weeks",
    technologies: [
      "Shopify",
      "Liquid",
      "Data Migration",
      "SEO",
      "301 Redirects",
    ],
    challenge:
      "StyleHouse was running on WooCommerce and facing constant performance and security issues. They needed a seamless migration to Shopify without losing their SEO rankings or customer data.",
    solution:
      "Executed a comprehensive migration plan including product data, customer accounts, order history, and SEO metadata. Implemented 500+ 301 redirects, redesigned the store on Shopify with a modern theme, and set up automated workflows.",
    results:
      "Zero downtime during migration. SEO rankings were maintained with no loss in organic traffic. Site speed improved by 3x, and the client saved 15 hours per week on store management.",
    images: [
      "/images/projects/project-5.jpg",
      "/images/projects/project-5-detail.jpg",
    ],
    liveUrl: "https://example.com",
    featured: false,
  },
  {
    slug: "wholesale-b2b-portal",
    title: "B2B Wholesale Portal",
    tagline: "Custom B2B wholesale ordering system on Shopify",
    thumbnail: "/images/projects/project-6.jpg",
    category: "Custom Features",
    client: "Metro Wholesale Inc.",
    duration: "8 weeks",
    technologies: [
      "Shopify Plus",
      "Liquid",
      "JavaScript",
      "Shopify Scripts",
      "Custom API",
    ],
    challenge:
      "Metro Wholesale needed a dedicated B2B portal where their retail partners could place bulk orders with tiered pricing, net payment terms, and custom catalogs.",
    solution:
      "Built a B2B wholesale channel on Shopify Plus with custom pricing tiers, minimum order quantities, draft order workflows, and integrated a custom ERP sync. Developed a unique storefront with quick-order forms and bulk cart functionality.",
    results:
      "Wholesale order volume increased by 60% in the first quarter. Order processing time was reduced by 75% through automation. The portal now handles $500K+ in monthly B2B transactions.",
    images: [
      "/images/projects/project-6.jpg",
      "/images/projects/project-6-detail.jpg",
    ],
    liveUrl: "https://example.com",
    featured: false,
  },
];

export default projects;
