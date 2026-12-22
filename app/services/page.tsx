
import type { Metadata } from "next";
import Link from "next/link";
import {
  Printer,
  Globe,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Printing & Digital Solutions in Bulandshahr | PRINTEDA",
  description:
    "Explore PRINTEDA's printing and digital solutions in Bulandshahr, including commercial printing, branding, Class 3 DSC, website development, e-commerce, SEO and business software.",
  alternates: {
    canonical: "https://printeda.in/services",
  },
};

const categories = [
  {
    number: "01",
    title: "Printing Solutions",
    tagline: "Print. Create. Impress.",
    description:
      "From everyday business stationery to large-format branding and customized merchandise, we help bring your ideas to life through professional printing.",
    icon: Printer,
    href: "/services/printing",
    theme: "printing",
    services: [
      "Flex & Banner Printing",
      "Visiting Cards & Brochures",
      "Stickers & Labels",
      "Custom T-Shirts & Mugs",
      "PVC ID Cards",
      "Trophies & Rubber Stamps",
    ],
  },
  {
    number: "02",
    title: "Digital Solutions",
    tagline: "Build. Connect. Grow.",
    description:
      "Build your digital presence with professional websites, secure digital signatures, online stores and custom technology solutions for your business.",
    icon: Globe,
    href: "/services/digital",
    theme: "digital",
    services: [
      "Class 3 Digital Signature (DSC)",
      "Business Website Development",
      "E-Commerce Websites",
      "Google Business Profile",
      "SEO & Digital Growth",
      "Billing & Custom Software",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#09152D] px-6 pb-20 pt-28 text-center text-white">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet-500/20 blur-[100px]" />

        <div className="relative mx-auto max-w-4xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-200">
            <Sparkles size={14} />
            Discover What We Do
          </span>

          <h1 className="mb-6 text-4xl font-black leading-tight md:text-6xl">
            Complete Solutions.
            <br />
            <span className="bg-gradient-to-r from-blue-300 via-violet-300 to-purple-300 bg-clip-text text-transparent">
              One Trusted Partner.
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Whether you want to promote your business through professional
            printing or grow online with digital technology, PRINTEDA brings
            the right solutions together under one roof in Bulandshahr.
          </p>
        </div>
      </section>

      {/* CATEGORY CARDS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
            Explore Our Expertise
          </p>
          <h2 className="text-3xl font-black text-slate-900 md:text-4xl">
            Choose Your Solution
          </h2>
          <p className="mt-4 text-slate-600">
            Two dedicated divisions. A wide range of business solutions.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">

          {categories.map((category) => {
            const Icon = category.icon;
            const isPrinting = category.theme === "printing";

            return (
              <Link
                href={category.href}
                key={category.number}
                className="group block"
              >
                <article
                  className={`relative h-full overflow-hidden rounded-[2rem] border p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 md:p-10 ${
                    isPrinting
                      ? "border-blue-900 bg-gradient-to-br from-[#08152F] via-[#102B55] to-[#142D50] text-white shadow-blue-200/50"
                      : "border-violet-200 bg-gradient-to-br from-white via-[#F5F1FF] to-[#E9E8FF] text-slate-900 shadow-violet-200/50"
                  }`}
                >
                  <div
                    className={`absolute -right-20 -top-20 h-64 w-64 rounded-full blur-[90px] ${
                      isPrinting ? "bg-blue-400/20" : "bg-violet-400/30"
                    }`}
                  />

                  <div className="relative">

                    <div className="mb-8 flex items-center justify-between">
                      <span
                        className={`text-sm font-black tracking-widest ${
                          isPrinting ? "text-blue-300" : "text-violet-600"
                        }`}
                      >
                        DIVISION {category.number}
                      </span>

                      <div
                        className={`rounded-2xl p-4 ${
                          isPrinting
                            ? "bg-blue-400/15 text-blue-300"
                            : "bg-violet-100 text-violet-700"
                        }`}
                      >
                        <Icon size={36} strokeWidth={1.7} />
                      </div>
                    </div>

                    <h3 className="mb-3 text-3xl font-black md:text-4xl">
                      {category.title}
                    </h3>

                    <p
                      className={`mb-5 font-bold ${
                        isPrinting ? "text-blue-300" : "text-violet-700"
                      }`}
                    >
                      {category.tagline}
                    </p>

                    <p
                      className={`mb-8 max-w-lg leading-7 ${
                        isPrinting ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {category.description}
                    </p>

                    <div
                      className={`mb-8 grid gap-3 sm:grid-cols-2 ${
                        isPrinting ? "text-slate-200" : "text-slate-700"
                      }`}
                    >
                      {category.services.map((service) => (
                        <div
                          key={service}
                          className="flex items-start gap-2 text-sm font-medium"
                        >
                          <CheckCircle2
                            size={17}
                            className={`mt-0.5 shrink-0 ${
                              isPrinting ? "text-blue-300" : "text-violet-600"
                            }`}
                          />
                          {service}
                        </div>
                      ))}
                    </div>

                    <div
                      className={`flex items-center justify-between border-t pt-6 font-bold ${
                        isPrinting
                          ? "border-white/15 text-blue-300"
                          : "border-violet-200 text-violet-700"
                      }`}
                    >
                      <span>Explore {category.title}</span>

                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-2 ${
                          isPrinting
                            ? "bg-blue-400/15"
                            : "bg-violet-100 group-hover:bg-violet-600 group-hover:text-white"
                        }`}
                      >
                        <ArrowRight size={20} />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </section>

      {/* DSC QUICK LINK */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 p-8 md:flex-row md:p-10">
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-green-100 p-4 text-green-700">
              <ShieldCheck size={32} />
            </div>

            <div>
              <h3 className="text-xl font-black text-slate-900">
                Looking for a Class 3 DSC?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Visit our dedicated Digital Signature Certificate page.
              </p>
            </div>
          </div>

          <Link
            href="/services/dsc"
            className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-4 font-bold text-white shadow-lg transition hover:bg-green-700"
          >
            Explore DSC Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}
