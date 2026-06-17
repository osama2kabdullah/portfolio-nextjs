import Link from "next/link";
import Image from "next/image";
import { generateMetadata, generateStructuredData } from "@/utils/seoMetadata";
import siteConfig from "@/data/siteConfig";
import Badge from "@/components/Badge";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export const metadata = generateMetadata({
  title: `About ${siteConfig.name}`,
  description: `Learn more about ${siteConfig.name}, a Shopify developer specializing in custom themes, store design, and app development. ${siteConfig.experience[0].description}`,
  url: `${baseUrl}/about`,
  keywords: [
    "About Shopify Developer",
    "Developer Experience",
    "Shopify Expert",
    "Web Development Skills",
    "Professional Developer",
    "Freelance Shopify Developer",
  ],
});

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-light via-background to-section-alt pb-16 lg:pb-20 pt-48 lg:pt-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
              About Me
            </h1>
            <p className="text-xl text-muted">
              Shopify Developer specializing in custom themes, Liquid development,
              and high-performance eCommerce experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Photo + Quick Info */}
            <div className="lg:col-span-2">
              <div className="sticky top-24">
                <div className="w-full aspect-square max-w-sm rounded-none bg-card border border-card-border overflow-hidden mb-6">
                  <Image
                    src="/images/work-station.jpg"
                    alt="Profile Photo"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {siteConfig.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {siteConfig.email}
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <a
                    href={siteConfig.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-none hover:bg-accent-hover transition-colors"
                  >
                    📄 Download CV
                  </a>
                  <a
                    href={siteConfig.upworkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-5 py-2.5 bg-card border border-card-border text-foreground text-sm font-medium rounded-none hover:border-accent-subtle transition-colors"
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </div>

            {/* Bio Content */}
            <div className="lg:col-span-3">
              <div className="prose max-w-none">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Hello! I&apos;m {siteConfig.name}
                </h2>
                <p className="text-muted leading-relaxed mb-4">
                  I have been working as a Shopify theme development expert since 2023. I
                  provide exceptional solutions through custom coding for merchants, helping
                  them build unique, high-performing online stores. I specialize in developing
                  advanced features like cart upsells, custom mega menus, product bundling with
                  add-to-cart functionality, and other solutions that improve the customer
                  experience and business growth.
                </p>

                <p className="text-muted leading-relaxed mb-4">
                  My experience includes building Shopify themes from scratch, designing theme
                  settings, creating reusable code components, optimizing image loading, and
                  following Shopify's official development guidelines. I have worked with
                  popular themes from the Shopify Theme Store, including Impulse and Dawn, as
                  well as premium themes from marketplaces like ThemeForest. This has helped me
                  understand theme architecture, internal code organization, scalability, and
                  performance-focused development practices.
                </p>

                <p className="text-muted leading-relaxed mb-8">
                  I have strong knowledge of Core Web Vitals, frontend optimization, SEO-friendly
                  development, and creating websites that deliver fast performance with fewer
                  resources. I continue improving my skills in software development and
                  engineering concepts, always aiming to build solutions that I can be proud of
                  and that help businesses achieve their goals.
                </p>

                {/* Skills */}
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Skills & Expertise
                </h3>
                <div className="flex flex-wrap gap-2 mb-10">
                  {siteConfig.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>

                {/* Experience */}
                <h3 className="text-xl font-bold text-foreground mb-6">
                  Experience
                </h3>
                <div className="space-y-8">
                  {siteConfig.experience.map((exp, index) => (
                    <div
                      key={index}
                      className="relative pl-6 border-l-2 border-card-border"
                    >
                      <div className="absolute left-0 top-1.5 w-3 h-3 -translate-x-[7px] rounded-none bg-accent border-2 border-white" />
                      <div className="mb-1">
                        <h4 className="text-lg font-semibold text-foreground">
                          {exp.role}
                        </h4>
                        <p className="text-sm text-accent font-medium">
                          {exp.company}
                        </p>
                        <p className="text-xs text-muted-light mt-0.5">
                          {exp.period}
                        </p>
                      </div>
                      <p className="text-sm text-muted leading-relaxed mt-2">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-section-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Interested in Working Together?
          </h2>
          <p className="text-muted mb-6">
            I&apos;m currently available for freelance Shopify development
            projects.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-accent text-white font-medium rounded-none hover:bg-accent-hover transition-colors text-sm"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
