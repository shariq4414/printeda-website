
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Printer,
  Globe,
  Sparkles,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";

const slides = [
  {
    image: "/images/visiting-cards.jpg",
    title: "Make Every First Impression Count.",
    category: "BUSINESS & BRANDING",
    description: "Premium visiting cards and professional brand stationery.",
  },
  {
    image: "/images/mug-printing.jpg",
    title: "Make Everyday Moments Special.",
    category: "CUSTOM MERCHANDISE",
    description: "Personalised mugs and memorable promotional products.",
  },
  {
    image: "/images/tshirt-printing.jpg",
    title: "Wear Your Brand With Pride.",
    category: "APPAREL & CUSTOM PRINTS",
    description: "Custom T-shirts for businesses, events and celebrations.",
  },
  {
    image: "/images/wedding-cards.jpg",
    title: "Invitations Worth Remembering.",
    category: "WEDDING & INVITATIONS",
    description: "Beautifully printed invitations for special occasions.",
  },
  {
    image: "/images/flex-banner.jpg",
    title: "Make Your Brand Impossible to Miss.",
    category: "LARGE FORMAT PRINTING",
    description: "Banners and large-format prints that make an impact.",
  },
  {
    image: "/images/custom-stickers.jpg",
    title: "Details That Define Your Brand.",
    category: "STICKERS & LABELS",
    description: "Custom labels and stickers for products and packaging.",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const current = slides[activeSlide];

  return (
    <section
      className="relative isolate overflow-hidden bg-[#f5f3ff]"
      aria-labelledby="hero-heading"
    >
      {/* Refined colourful background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(115deg,#fff7ed_0%,#f4efff_45%,#edf5ff_100%)]" />

      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[480px] w-[480px] rounded-full bg-orange-300/25 blur-[120px]" />

      <div className="pointer-events-none absolute left-[35%] top-0 -z-10 h-[400px] w-[400px] rounded-full bg-purple-300/25 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[480px] w-[480px] rounded-full bg-sky-300/30 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-20 left-[40%] -z-10 h-20 w-20 rounded-full bg-blue-400/15 blur-xl" />

      <div className="pointer-events-none absolute right-[47%] top-16 -z-10 hidden h-14 w-14 rotate-12 rounded-2xl border border-orange-400/30 lg:block" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:py-14 md:grid-cols-2 lg:gap-14 lg:py-16">

        {/* LEFT SIDE */}
        <div className="relative z-10">

          {/* Premium brand identity */}
          <div className="group relative mb-8 overflow-hidden rounded-2xl border border-white/90 bg-white/85 p-4 shadow-[0_12px_35px_rgba(50,50,100,0.07)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(50,50,100,0.12)] sm:p-5">

            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-600 via-purple-500 to-orange-400" />

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-600 text-white shadow-lg shadow-blue-500/20">
                <Sparkles className="h-6 w-6" />
              </div>

              <div className="min-w-0">
                <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-blue-700 sm:text-[10px]">
                  A Legacy of Trust. A Vision for the Future.
                </p>

                <p className="mt-1 text-lg font-black tracking-tight text-slate-950">
                  PRINTEDA
                </p>

                <p className="text-sm font-bold text-slate-700">
                  Powered by Anwar Computer
                </p>

                <p className="mt-1 text-[11px] font-medium text-slate-500">
                  Trusted since 2009 · 15+ Years of Experience
                </p>
              </div>
            </div>
          </div>

          {/* Main headline */}
          <h1
            id="hero-heading"
            className="max-w-xl text-[2.65rem] font-black leading-[1.1] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[3.65rem]"
          >
            Your Ideas.
            <span className="mt-1 block bg-gradient-to-r from-blue-700 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
              Our Creativity.
            </span>
            <span className="mt-1 block text-slate-900">
              Extraordinary
            </span>
            <span className="block text-orange-500">
              Results.
            </span>
          </h1>

          {/* Service labels */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-extrabold tracking-wider text-blue-800">
              PRINTING
            </span>

            <span className="rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-extrabold tracking-wider text-orange-800">
              BRANDING
            </span>

            <span className="rounded-full border border-purple-100 bg-purple-50 px-3 py-1.5 text-xs font-extrabold tracking-wider text-purple-800">
              DIGITAL
            </span>
          </div>

          {/* Description */}
          <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 md:text-lg">
            From stunning prints and custom merchandise to professional
            websites and digital solutions, we help your business stand out
            and make a lasting impression.
          </p>

          {/* Client trust */}
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-green-100 bg-white text-green-600 shadow-sm">
              <CheckCircle2 className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-extrabold text-slate-900">
                10,000+ Happy Clients
              </p>

              <p className="text-xs text-slate-500">
                Serving Bulandshahr and nearby areas
              </p>
            </div>
          </div>

          {/* Main buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services/printing"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-300/40 transition duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
            >
              <Printer className="h-5 w-5" />
              Explore Printing
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/services/digital"
              className="inline-flex items-center gap-2 rounded-xl border border-white bg-white/90 px-6 py-4 text-sm font-extrabold text-slate-800 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
            >
              <Globe className="h-5 w-5 text-purple-600" />
              Explore Digital
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Secondary links */}
          <div className="mt-5 flex flex-wrap gap-6">
            <Link
              href="/services/dsc"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-blue-700"
            >
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              Class 3 DSC
            </Link>

            <a
              href="tel:+917599982088"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-green-700"
            >
              <PhoneCall className="h-4 w-4 text-green-600" />
              Call Us
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: PRODUCT SLIDESHOW */}
        <div className="relative z-10">

          <div className="relative rounded-[2rem] bg-gradient-to-br from-blue-500 via-purple-500 to-orange-400 p-[3px] shadow-2xl shadow-purple-200/50">

            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.85rem] bg-slate-100 sm:aspect-[4/4.1]">

              <div
                key={current.image}
                className="absolute inset-0 animate-product-fade"
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  priority={activeSlide === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-9">
                <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.17em] text-white backdrop-blur-md">
                  {current.category}
                </span>

                <h2 className="mt-4 max-w-md text-2xl font-black leading-tight sm:text-3xl">
                  {current.title}
                </h2>

                <p className="mt-3 max-w-md text-sm leading-6 text-white/85">
                  {current.description}
                </p>
              </div>
            </div>
          </div>

          {/* Slide indicators */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  aria-label={`Show ${slide.category}`}
                  aria-pressed={activeSlide === index}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === index
                      ? "w-9 bg-blue-700"
                      : "w-2 bg-slate-300 hover:bg-purple-400"
                  }`}
                />
              ))}
            </div>

            <span className="text-xs font-semibold text-slate-500">
              Discover our creations
            </span>
          </div>

          {/* Bottom navigation */}
          <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-5">
            <span className="text-sm font-semibold text-slate-500">
              Print · Brand · Create
            </span>

            <Link
              href="/services/printing"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-blue-700 transition hover:text-orange-600"
            >
              Explore Our Work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes productFade {
          from {
            opacity: 0;
            transform: scale(1.02);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-product-fade {
          animation: productFade 700ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-product-fade {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
