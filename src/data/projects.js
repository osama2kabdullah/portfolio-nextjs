const projects = [
  {
    slug: "quantaslide-shopify-theme",
    title: '"Quantaslide" Shopify Theme',
    tagline: "A Custom Shopify Theme, made from scratch with bootstrap.",
    thumbnail: "/images/projects/quantaslide-thumb.jpg",
    category: "Custom Theme",
    client: "",
    duration: "5 months",
    technologies: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "CSS",
      "HTML",
      "Shopify Templates",
    ],
    challenge:
      "The goal was to prove the ability to build a complete Shopify theme from the ground up, starting from the first file and taking it through to a production-ready version 1.0 release. The project required a deep understanding of Shopify's theme architecture, flexible customization options, and marketplace-ready development standards.",
    solution:
      "I developed a fully custom Shopify theme from scratch, focusing on clean architecture, expandable theme settings, and reusable components. The theme was built with Bootstrap CSS, optimized for desktop and mobile performance, and included features like dark mode support, SVG placeholder icons, and easy customization options for different types of online stores. I also documented the development process with a video walkthrough explaining the theme structure and implementation.",
    results:
      "Successfully created a distribution-ready Shopify theme that demonstrates the ability to develop complete themes from zero to marketplace release. The project showcases strong knowledge of Shopify's core structure, theme development workflow, performance optimization, and building flexible solutions suitable for various eCommerce businesses.",
    images: [
      "/images/projects/quantaslide-img-2",
      "/images/projects/quantaslide-img-3",
      "/images/projects/quantaslide-img-4",
      "/images/projects/quantaslide-img-5",
      "/images/projects/quantaslide-img-6",
    ],
    liveUrl: "https://quanta-slide.myshopify.com",
    githubUrl: "https://github.com/osama2kabdullah/Quantaslide",
    featured: false,
  },
  {
    slug: "blazing-fast-cart-drawer",
    title: 'Ultimate Blazing Fast Cart Drawer in Shopify',
    tagline: "A high-performance cart drawer that makes Shopify shopping feel instant.",
    thumbnail: "/images/projects/fast-cart-thumb.jpg",
    category: "Custom Features",
    client: "",
    duration: "2 days",
    technologies: [
      "Shopify",
      "Liquid",
      "JavaScript",
    ],
    challenge:
      "The challenge was to improve the Shopify cart experience by creating an instant cart drawer that removes delays caused by traditional server-dependent cart updates. The goal was to build a smoother shopping experience without relying on Shopify's AJAX cart API during normal cart interactions.",

    solution:
      "I developed a fully custom instant cart drawer for the Shopify Dawn theme using Liquid and JavaScript. Product data was embedded directly into the page through inline Liquid JSON, allowing cart actions like adding products, updating quantities, removing items, and detecting duplicates to happen instantly on the client side. The cart state was managed in JavaScript memory and synchronized with localStorage to maintain cart persistence across page refreshes and navigation. Shopify's AJAX cart API was only used during checkout, where local cart data was securely synced before redirecting customers to checkout.",

    results:
      "Created a high-performance cart experience with zero reloads and minimal server dependency during shopping. The implementation improved perceived speed, provided instant feedback through smooth update animations, and demonstrated advanced understanding of Shopify Liquid, JavaScript state management, and custom eCommerce interactions.",
    images: [
    ],
    featuredVideo: "https://youtu.be/b2rFpybzy24",
    liveUrl: "https://cart-drawer-subscription.myshopify.com/products/black-leather-bag",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "template-development-starter",
    title: 'Shopify Theme development starter template',
    tagline: "A clean, lightweight Shopify theme foundation built for developers.",
    thumbnail: "",
    category: "Theme Development",
    client: "",
    duration: "1 months",
    technologies: [
      "Shopify",
      "Liquid",
      "Git",
    ],
    challenge:
      "The challenge was to create a clean and reliable starting point for Shopify theme development without unnecessary files, components, or complexity. Many themes come with heavy structures that can slow down development, so the goal was to build a minimal foundation that remains fully compatible with Shopify requirements.",

    solution:
      "I developed a lightweight Shopify starter theme from scratch with the minimum required folder structure, templates, sections, and configuration files. The theme was optimized for compatibility with Shopify stores, passed Lighthouse performance checks, and included automated Theme Check validation through GitHub Actions. It provides developers with a clean base that can be extended for custom projects or used as a foundation for new themes.",

    results:
      "Created a production-ready Shopify theme template that balances simplicity, performance, and maintainability. The project provides a clean development environment for building custom Shopify experiences faster while keeping the codebase lightweight and scalable.",
    images: [
    ],
    featuredVideo: "",
    liveUrl: "",
    githubUrl: "https://github.com/osama2kabdullah/shopify-scratch-theme-template",
    featured: false,
  },
  {
    slug: "product-bundling-without-apps",
    title: 'Product bundling without apps in Shopify',
    tagline: "A dynamic bundle system that turns products into complete packages without premium apps.",
    thumbnail: "/images/projects/custom-bundle.jpg",
    category: "Custom Features",
    client: "Nail Polish Brand",
    duration: "1 week",
    technologies: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "Cart ajax API",
    ],
    
    challenge:
    "The challenge was to build a flexible product bundling system that allows merchants to create custom bundle rules while giving customers the freedom to choose complementary products. The solution needed to support required product selections, optional add-ons, collection-based product choices, and merchant-controlled offers.",
    solution:
    "I developed a custom Shopify bundle experience where merchants can define the number of required products for each bundle and configure optional product selections. Customers can choose products through a custom right-side drawer interface that displays products from a merchant-selected collection. The system supports dynamic pricing, discounts, and promotional offers while keeping the bundle logic manageable from the Shopify admin side.",
    results:
    "Created a scalable product bundling solution that improves customer flexibility and helps merchants increase average order value through personalized product combinations. The feature provides a smoother buying experience while giving store owners full control over bundle configuration and promotions.",
    images: [
    ],
    featuredVideo: "https://youtu.be/DAcKe4FbYGE",
    liveUrl: "https://nail-polish-osama.myshopify.com/products/14k-dangling-pendant-earrings",
    githubUrl: "https://github.com/osama2kabdullah/shopify-scratch-theme-template",
    featured: true,
  },
  {
    slug: "dynamic-variant-images-drawer-selection-impulse",
    title: "Dynamic Variant Images & Drawer Variant Selection in Shopify’s Impulse Theme",
    tagline: "Native Shopify variant experience enhanced with dynamic media updates.",
    thumbnail: "/images/projects/dynamic-variant-impulse.jpg",
    category: "Custom Features",
    client: "ALRUG Store",
    duration: "1 week",
    technologies: [
      "Shopify",
      "Liquid",
      "JavaScript",
    ],

    challenge:
      "The challenge was to improve the product variant selection experience in Shopify’s Impulse theme without using third-party apps or breaking the theme’s native structure. The goal was to create a smoother, more dynamic product interaction while keeping everything fully compatible with the existing theme system.",

    solution:
      "I extended the Impulse theme by implementing dynamic variant image updates that instantly change based on customer selection. I also integrated variant selection inside a drawer interface, fully synced with product media. Instead of rebuilding components, I reused and extended the theme’s existing JavaScript logic, sliders, and drawer system to maintain native behavior and performance.",

    results:
      "Delivered a fully native enhancement to the Shopify Impulse theme that improves product interaction speed and usability. The implementation keeps performance intact while providing real-time variant feedback and a more intuitive shopping experience.",

    images: [
    ],

    featuredVideo: "https://youtu.be/rYV9v-KMJFg",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  }
];

export default projects;
