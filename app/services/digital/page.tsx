
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Globe,
  Code2,
  ShoppingCart,
  MapPin,
  Search,
  MonitorCog,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Layers3,
  Smartphone,
  Rocket,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Website Development & Digital Solutions in Bulandshahr | PRINTEDA",
  description:
    "PRINTEDA provides professional website development, e-commerce websites, SEO, Google Business Profile, custom billing software and Class 3 DSC services in Bulandshahr.",
  alternates: {
    canonical: "https://printeda.in/services/digital",
  },
};

const whatsappNumber = "7599982088";

const services = [
  {
    number: "01",
    title: "Website Development",
    category: "WEB DEVELOPMENT",
    image: "website.jpg",
    icon: Globe,
    description:
      "Modern, responsive business websites designed to build credibility, showcase your services and convert visitors into customers.",
    features: [
      "Custom-designed business websites",
      "Responsive mobile-first layouts",
      "Contact forms and integrations",
    ],
    message: "I am interested in Website Development.",
  },
  {
    number: "02",
    title: "E-commerce Development",
    category: "ONLINE STORES",
    image: "ecommerce.jpg",
    icon: ShoppingCart,
    description:
      "Launch your online store with a smooth shopping experience, organised product catalogue and convenient order management.",
    features: [
      "Online store development",
      "Product and inventory management",
      "Cart, checkout and payment integration",
    ],
    message: "I am interested in E-commerce Website Development.",
  },
  {
    number: "03",
    title: "Google Business Profile",
    category: "LOCAL PRESENCE",
    image: "google-business.jpg",
    icon: MapPin,
    description:
      "Strengthen your local presence and help nearby customers find your business through Google Search and Maps.",
    features: [
      "Business profile setup",
      "Business information optimisation",
      "Local visibility improvements",
    ],
    message: "I am interested in Google Business Profile services.",
  },
  {
    number: "04",
    title: "SEO & Digital Growth",
    category: "SEARCH VISIBILITY",
    image: "seo.jpg",
    icon: Search,
    description:
      "Improve your website's search visibility with practical SEO strategies that help potential customers discover your business.",
    features: [
      "On-page SEO optimisation",
      "Local SEO improvements",
      "Technical website optimisation",
    ],
    message: "I am interested in SEO and Digital Growth services.",
  },
  {
    number: "05",
    title: "Business Software & Automation",
    category: "CUSTOM SOFTWARE",
    image: "billing-software.jpg",
    icon: MonitorCog,
    description:
      "Simplify daily operations with practical billing software, custom business applications and workflow automation.",
    features: [
      "Custom billing software",
      "Business management solutions",
      "Workflow automation",
    ],
    message: "I am interested in Business Software and Automation.",
  },
  {
    number: "06",
    title: "Class 3 Digital Signature",
    category: "DIGITAL SIGNATURE",
    image: "digital-signature.jpg",
    icon: ShieldCheck,
    description:
      "Get assistance with Class 3 Digital Signature Certificates for business, government portals and online compliance.",
    features: [
      "Class 3 DSC assistance",
      "Application guidance",
      "Digital signing requirements",
    ],
    message: "I am interested in Class 3 DSC.",
    href: "/services/dsc",
  },
];

function getWhatsAppLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello PRINTEDA, ${message}`
  )}`;
}

export default function DigitalSolutionsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#081426] text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-48 left-1/3 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-10 pb-16 md:grid-cols-2 md:pt-14 md:pb-20">
          <div>
            <Link
              href="/services"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
              All Services
            </Link>

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
              <Code2 className="h-4 w-4" />
              Digital & Technology Solutions
            </div>

            <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              We Build Digital
              <span className="block text-blue-400">
                Experiences
              </span>
              That Grow Your Business.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              From professional websites and e-commerce platforms to custom
              business software and digital growth — we turn your ideas into
              practical digital solutions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={getWhatsAppLink(
                  "I would like to discuss a digital project for my business."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                <MessageCircle className="h-5 w-5" />
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                href="#digital-services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-4 font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
              >
                Explore Solutions
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-7">
              <div>
                <p className="text-sm font-bold text-white">Websites</p>
                <p className="mt-1 text-xs text-slate-400">Built for your brand</p>
              </div>
              <div>
                <p className="text-sm font-bold text-white">Technology</p>
                <p className="mt-1 text-xs text-slate-400">Made for your needs</p>
              </div>
              <div>
                <p className="text-sm font-bold text-white">Growth</p>
                <p className="mt-1 text-xs text-slate-400">Focused on results</p>
              </div>
            </div>
          </div>

          {/* DEVELOPMENT VISUAL */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#101f35] p-3 shadow-2xl shadow-black/30">
              <div className="flex items-center justify-between border-b border-white/10 px-3 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-xs font-medium text-slate-400">
                  Digital solutions by PRINTEDA
                </span>
                <Code2 className="h-4 w-4 text-blue-300" />
              </div>

              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
                <Image
                  src="/images/website.jpg"
                  alt="Website design and development by PRINTEDA"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 520px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/90 via-transparent to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                    Your business. Your digital identity.
                  </p>
                  <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                    Designed to make an impact.
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 p-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <Globe className="h-5 w-5 text-blue-400" />
                  <p className="mt-2 text-xs font-bold text-white">Websites</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <ShoppingCart className="h-5 w-5 text-cyan-400" />
                  <p className="mt-2 text-xs font-bold text-white">E-commerce</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <MonitorCog className="h-5 w-5 text-violet-400" />
                  <p className="mt-2 text-xs font-bold text-white">Software</p>
                </div>
              </div>
            </div>

            
          </div>
        </div>
      </section>

      {/* TRUST / CAPABILITIES STRIP */}
      <section className="border-b border-slate-200 bg-white px-5 py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-5 text-sm font-semibold text-slate-600">
          <span className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-blue-600" />
            Website Development
          </span>
          <span className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 text-blue-600" />
            E-commerce Solutions
          </span>
          <span className="flex items-center gap-2">
            <Search className="h-4 w-4 text-blue-600" />
            Search Visibility
          </span>
          <span className="flex items-center gap-2">
            <Workflow className="h-4 w-4 text-blue-600" />
            Business Automation
          </span>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="digital-services"
        className="scroll-mt-24 px-5 py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                What We Do
              </p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-[#0b1728] md:text-5xl">
                Digital Solutions
                <span className="block text-blue-700">Built Around You.</span>
              </h2>
            </div>

            <p className="max-w-xl leading-8 text-slate-600 md:justify-self-end">
              Every business has different goals. We provide digital services
              that help you establish your online presence, connect with
              customers and manage your operations more effectively.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-950/10"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={`/images/${service.image}`}
                      alt={`${service.title} by PRINTEDA`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/75 via-transparent to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                      <span className="text-xs font-bold tracking-[0.15em] text-white/90">
                        {service.category}
                      </span>
                      <span className="text-sm font-bold text-white/80">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="text-lg font-extrabold leading-snug text-[#0b1728]">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-5 min-h-[84px] text-sm leading-7 text-slate-600">
                      {service.description}
                    </p>

                    <div className="my-5 space-y-3 border-t border-slate-100 pt-5">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {service.href ? (
                      <Link
                        href={service.href}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b1728] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
                      >
                        Explore DSC Services
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <a
                        href={getWhatsAppLink(service.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-bold text-[#0b1728] transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700"
                      >
                        Discuss This Service
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="bg-[#f5f8fc] px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              How We Work
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-[#0b1728] md:text-5xl">
              From First Idea to Final Launch.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              A clear and collaborative approach to understanding your
              requirements and building the right digital solution.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "We learn about your business, requirements and goals.",
                icon: MessageCircle,
              },
              {
                number: "02",
                title: "Plan & Design",
                description:
                  "We plan the structure and design around your needs.",
                icon: Layers3,
              },
              {
                number: "03",
                title: "Develop",
                description:
                  "We build and refine your digital solution.",
                icon: Code2,
              },
              {
                number: "04",
                title: "Launch",
                description:
                  "We help you take your solution online.",
                icon: Rocket,
              },
            ].map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-blue-100">
                      {step.number}
                    </span>
                    <Icon className="h-6 w-6 text-blue-700" />
                  </div>
                  <h3 className="mt-7 text-xl font-extrabold text-[#0b1728]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY PRINTEDA */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-[#081426] p-5 shadow-xl sm:p-7">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/seo.jpg"
                alt="Digital technology and online business growth"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/80 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                  PRINTEDA Digital
                </p>
                <p className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  Technology that works for your business.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Why Choose PRINTEDA
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#0b1728] md:text-5xl">
              More Than Just
              <span className="block text-blue-700">
                a Digital Service.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              We understand that technology should solve real business
              problems. Our focus is on creating useful digital solutions
              that fit your requirements and help your business move forward.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Solutions for your business",
                  text: "Services planned around your actual requirements.",
                  icon: MonitorCog,
                },
                {
                  title: "Modern digital experiences",
                  text: "Clean, responsive and user-friendly interfaces.",
                  icon: Smartphone,
                },
                {
                  title: "One place for multiple solutions",
                  text: "Websites, software, local SEO and digital services.",
                  icon: Layers3,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-[#0b1728]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#081426] px-5 py-20 text-center text-white md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[100px]" />

        <div className="relative mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
            Let's Build Something Great
          </p>

          <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
            Have a Digital Project in Mind?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Whether you need a business website, an online store or custom
            software, let's discuss your requirements and find the right
            solution.
          </p>

          <a
            href={getWhatsAppLink(
              "I would like to discuss a digital project for my business."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-1 hover:bg-blue-500"
          >
            <MessageCircle className="h-5 w-5" />
            Let's Talk About Your Project
            <ArrowRight className="h-4 w-4" />
          </a>

          <div className="mt-8">
            <Link
              href="/services/printing"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
            >
              Looking for printing services?
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
