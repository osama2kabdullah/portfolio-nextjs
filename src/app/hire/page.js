import { generateMetadata, generateStructuredData } from "@/utils/seoMetadata";
import Image from "next/image";
import CalendlyWidget from "@/components/CalendlyWidget";
import siteConfig from "@/data/siteConfig";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export const metadata = generateMetadata({
  title: "Hire — Get a Shopify Developer for Your Project",
  description:
    "Ready to hire a Shopify developer? Learn about my availability, process, and how we can work together to bring your eCommerce vision to life.",
  url: `${baseUrl}/hire`,
  keywords: [
    "Hire Developer",
    "Shopify Services",
    "Freelance Developer",
    "Web Development Services",
    "eCommerce Solutions",
    "Hire Shopify Developer",
  ],
  type: "website",
});

export default function HirePage() {
  const schema = generateStructuredData("LocalBusiness", {
    url: baseUrl,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    priceRange: "$$",
    areaServed: "Worldwide",
    knowsAbout: siteConfig.skills,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden pt-48 pb-16 bg-gradient-to-br from-accent-light via-background to-section-alt">
        <div className="max-w-5xl mx-auto px-4 text-center">

          <h1 className="text-5xl font-bold text-foreground mb-5">
            Let&apos;s Build Your Shopify Store
          </h1>

          <p className="text-lg text-muted max-w-2xl mx-auto">
            Choose the best way to start. We can discuss your project directly
            or you can hire me through Upwork.
          </p>

        </div>
      </section>


      {/* Hire Options */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-8">


          {/* Direct Meeting */}
          <div className="bg-card border border-card-border p-8">

            <div className="w-12 h-12 bg-accent-light text-accent flex items-center justify-center mb-6">
              📅
            </div>

            <h2 className="text-2xl font-bold mb-3">
              Book a Consultation
            </h2>

            <p className="text-muted mb-6">
              Discuss your requirements, timeline, and goals directly.
              Recommended for custom Shopify projects.
            </p>


            <CalendlyWidget url={siteConfig.calendlyUrl}/>

          </div>



          {/* Upwork */}
          <div className="bg-card border border-card-border p-8 flex flex-col">

            <div className="w-12 h-12 bg-green-500/10 flex items-center justify-center mb-6">
              <Image
                src="/images/upwork-logo.png"
                alt="Upwork"
                width={28}
                height={28}
              />
            </div>


            <h2 className="text-2xl font-bold mb-3">
              Hire Through Upwork
            </h2>


            <p className="text-muted mb-6">
              Prefer Upwork contracts and payment protection?
              You can invite me directly to your project.
            </p>


            <ul className="space-y-3 text-sm text-muted mb-8">
              <li>✓ Secure contract management</li>
              <li>✓ Milestone-based workflow</li>
              <li>✓ Clear project communication</li>
            </ul>


            <a
              href={siteConfig.social.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center px-7 py-3.5 bg-[#14a800] text-white font-semibold hover:bg-[#108a00] transition"
            >

              <Image
                src="/images/upwork-logo.png"
                alt="Upwork"
                width={20}
                height={20}
                className="mr-2"
              />

              Hire Me on Upwork

            </a>


          </div>

        </div>
      </section>



      {/* Process */}
      <section className="pb-24">

        <div className="max-w-4xl mx-auto px-4 text-center">

          <h2 className="text-3xl font-bold mb-10">
            Simple Working Process
          </h2>


          <div className="grid sm:grid-cols-3 gap-6">

            {[
              "Discuss your requirements",
              "Plan the best solution",
              "Build and optimize your store"
            ].map((item)=>(
              <div
                key={item}
                className="border border-card-border bg-card p-6"
              >
                <p className="text-muted text-sm">
                  {item}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

    </>
  );
}