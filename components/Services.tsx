
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Printer,
  Globe,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import Reveal from "@/components/Reveal";

const printingImages = [
  {
    src: "/images/visiting-cards.jpg",
    title: "Visiting Cards",
    description: "Professional business cards",
  },
  {
    src: "/images/flex-banner.jpg",
    title: "Flex Banners",
    description: "Large-format printing",
  },
  {
    src: "/images/tshirt-printing.jpg",
    title: "Custom T-Shirts",
    description: "Personalised apparel",
  },
  {
    src: "/images/mug-printing.jpg",
    title: "Printed Mugs",
    description: "Custom gifts and merchandise",
  },
  {
    src: "/images/custom-stickers.jpg",
    title: "Stickers & Labels",
    description: "Product branding",
  },
  {
    src: "/images/trophies.jpg",
    title: "Trophies & Medals",
    description: "Awards and recognition",
  },
];

const digitalImages = [
  {
    src: "/images/digital-signature.jpg",
    title: "Class 3 DSC",
    description: "Digital signature assistance",
  },
  {
    src: "/images/website.jpg",
    title: "Website Development",
    description: "Professional business websites",
  },
  {
    src: "/images/ecommerce.jpg",
    title: "E-Commerce",
    description: "Online shopping websites",
  },
  {
    src: "/images/google-business.jpg",
    title: "Google Business Profile",
    description: "Local business visibility",
  },
  {
    src: "/images/billing-software.jpg",
    title: "Billing Software",
    description: "Business management solutions",
  },
  {
    src: "/images/seo.jpg",
    title: "SEO Services",
    description: "Improve online visibility",
  },
];

function ImageTile({
  src,
  title,
  description,
}: {
  src: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group relative aspect-[5/4] overflow-hidden rounded-xl bg-slate-200">
      <Image
        src={src}
        alt={title}
        fill
        sizes="(max-width: 768px) 45vw, 22vw"
        className="object-cover transition duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-3">
        <h4 className="text-xs font-extrabold text-white sm:text-sm">
          {title}
        </h4>
        <p className="mt-1 text-[10px] text-white/75 sm:text-xs">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="overflow-hidden bg-white">

      {/* INTRODUCTION */}
      <div className="px-5 pb-12 pt-20 text-center sm:px-6 md:pb-14 md:pt-24">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-700">
          <Sparkles size={14} />
          Everything Your Business Needs
        </div>

        <h2 className="mx-auto max-w-4xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl md:text-6xl">
          What Can We{" "}
          <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
            Do For You?
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base md:text-lg">
          Need something printed? Want to take your business online?
          Explore our printing and digital services, all under one roof
          in Bulandshahr.
        </p>
      </div>

      {/* PRINTING CATEGORY */}
      <div className="relative bg-gradient-to-br from-[#08152F] via-[#102B55] to-[#101B38] py-16 md:py-20">

        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Printing content */}
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-200">
                <Printer size={15} />
                PRINTING & BRANDING
              </span>

              <h3 className="mt-7 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                Printing, Custom Gifts{" "}
                <span className="text-blue-300">
                  & Branding.
                </span>
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                Get everything printed and customised for your business,
                shop, event or personal use. From visiting cards and
                banners to personalised gifts, we bring your ideas to life.
              </p>

              <ul className="mt-7 space-y-3">
                {[
                  "Visiting Cards & Business Stationery",
                  "Flex Banners, Posters & Pamphlets",
                  "Custom T-Shirts, Mugs & Gifts",
                  "Stickers, Labels & ID Cards",
                  "Trophies, Medals & Rubber Stamps",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-200"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-blue-300"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/services/printing"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                View All Printing Services
                <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>

          {/* Real printing images */}
          <Reveal delay={0.12}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {printingImages.map((item) => (
                <ImageTile
                  key={item.title}
                  src={item.src}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* DIGITAL CATEGORY */}
      <div className="relative bg-gradient-to-br from-[#F5F3FF] via-[#F8F7FF] to-[#EEF2FF] py-16 md:py-20">

        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-violet-300/30 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Digital content */}
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-700">
                <Globe size={15} />
                DIGITAL & BUSINESS SOLUTIONS
              </span>

              <h3 className="mt-7 text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Websites, DSC{" "}
                <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                  & Business Solutions.
                </span>
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
                Take your business online, improve your visibility and
                simplify everyday operations with professional digital
                solutions designed around your business.
              </p>

              <ul className="mt-7 space-y-3">
                {[
                  "Class 3 Digital Signature Certificates",
                  "Business Website Development",
                  "E-Commerce Website Development",
                  "Google Business Profile & SEO",
                  "Billing & Custom Business Software",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-violet-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/services/digital"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-violet-300/30 transition hover:-translate-y-1 hover:shadow-xl"
              >
                View All Digital Services
                <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>

          {/* Real digital images */}
          <Reveal delay={0.12}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {digitalImages.map((item) => (
                <ImageTile
                  key={item.title}
                  src={item.src}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* FEATURED DSC SHORTCUT */}
      <div className="bg-white px-5 py-12 sm:px-6 md:py-16">
        <Reveal>
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-violet-50 p-6 shadow-lg shadow-blue-100/40 sm:p-8 md:flex-row md:items-center">

            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-200">
                <ShieldCheck size={29} />
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
                  Need a Digital Signature?
                </span>

                <h3 className="mt-2 text-xl font-black text-slate-950 sm:text-2xl">
                  Get Assistance with Class 3 DSC
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                  For GST, Income Tax, MCA, government portals and
                  e-Tendering requirements.
                </p>
              </div>
            </div>

            <Link
              href="/services/dsc"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-700 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-800"
            >
              Explore DSC Services
              <ArrowRight size={18} />
            </Link>

          </div>
        </Reveal>
      </div>

    </section>
  );
}
