
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Printer,
  Sparkles,
  CheckCircle2,
  Palette,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Printing Services in Bulandshahr | PRINTEDA",
  description:
    "Explore flex banners, visiting cards, wedding invitations, calendars, menus, customised T-shirts, mugs, caps and more at PRINTEDA, Bulandshahr.",
  alternates: {
    canonical: "https://printeda.in/services/printing",
  },
};

const whatsappNumber = "7599982088";

const services = [
  { title: "Flex & Banner Printing", image: "flex-banner.jpg", description: "Large-format flex banners and promotional advertising prints." },
  { title: "Visiting Cards", image: "visiting-cards.jpg", description: "Professional business cards for your brand and business." },
  { title: "Brochures & Flyers", image: "pamphlets.jpg", description: "Promotional brochures, flyers and marketing materials." },
  { title: "Stickers & Labels", image: "custom-stickers.jpg", description: "Custom stickers, product labels and branding designs." },
  { title: "Wedding Cards", image: "wedding-cards.jpg", description: "Beautiful wedding invitations for your special occasions." },
  { title: "Calendars", image: "calendars.jpg", description: "Custom wall and desk calendars for businesses and gifting." },
  { title: "Menu Cards", image: "menu-cards.jpg", description: "Attractive menu cards for restaurants, cafes and hotels." },
  { title: "Certificates", image: "certificates.jpg", description: "Professional certificates for institutions and events." },
  { title: "Pamphlets & Leaflets", image: "pamphlets.jpg", description: "Affordable promotional printing for local businesses." },
  { title: "Poster Printing", image: "posters.jpg", description: "Colourful promotional and advertising posters." },
  { title: "Custom T-Shirt Printing", image: "tshirt-printing.jpg", description: "Personalised T-shirts for events, teams and businesses." },
  { title: "Custom Mug Printing", image: "mug-printing.jpg", description: "Personalised photo mugs and customised gifts." },
  { title: "Custom Cap Printing", image: "cap-printing.jpg", description: "Branded and personalised caps for teams and promotions." },
  { title: "Photo Printing & Frames", image: "photo-frames.jpg", description: "Quality photo prints and beautifully personalised photo frames." },
  { title: "Trophies & Medals", image: "trophies.jpg", description: "Recognition awards, trophies and custom medals." },
  { title: "Rubber Stamps", image: "rubber-stamp.jpg", description: "Custom rubber stamps and self-inking stamps." },
  { title: "Commercial & Offset Printing", image: "commercial-printing.jpg", description: "Professional printing for business and bulk requirements." },
  { title: "Large Format & Map Printing", image: "big-print.jpg", description: "Large maps, drawings and document printing." },
  { title: "Glow Sign Boards", image: "flex-banner.jpg", description: "Eye-catching signage solutions for shops and businesses." },
  { title: "Lamination", image: "big-print.jpg", description: "Protective lamination for documents, maps and prints." },
  { title: "ID Cards", image: "certificates.jpg", description: "Custom identity cards for schools, offices and organisations." },
];

function enquiryLink(service: string) {
  const message = `Hello PRINTEDA, I would like to enquire about ${service}. Please share the details.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function PrintingSolutionsPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* BRIGHT, COLOURFUL HERO */}
      <section className="relative overflow-hidden bg-[#fff9f1]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-blue-200/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 md:grid-cols-2 md:py-20">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-blue-700 shadow-sm">
              <Printer className="h-4 w-4" />
              PRINTEDA Printing Solutions
            </div>

            <h1 className="mt-7 text-5xl font-black leading-[1.08] tracking-tight text-slate-950 md:text-6xl lg:text-7xl">
              Let's Make
              <span className="block text-blue-700">Something</span>
              <span className="block text-orange-500">Amazing!</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              From stunning flex banners and premium visiting cards to
              personalised mugs, T-shirts, wedding invitations and much more.
              Whatever you imagine, let's bring it to print!
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={enquiryLink("Printing Services")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#16a34a] px-6 py-4 font-extrabold text-white shadow-lg shadow-green-200 transition hover:-translate-y-1 hover:bg-green-700"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </a>

              <a
                href="#printing-catalogue"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-6 py-4 font-bold text-slate-800 transition hover:border-blue-300 hover:text-blue-700"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-600">
              <span>✓ Business Printing</span>
              <span>✓ Custom Merchandise</span>
              <span>✓ Personalised Gifts</span>
            </div>

            <div className="mt-9 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-extrabold text-slate-900">Print Beyond Ordinary.</p>
                <p className="text-sm text-slate-500">Printing experience since 2009.</p>
              </div>
            </div>
          </div>

          {/* LARGE PRODUCT PHOTO COLLAGE */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl">
                <Image
                  src="/images/flex-banner.jpg"
                  alt="Flex and banner printing"
                  fill
                  priority
                  sizes="(max-width: 768px) 45vw, 280px"
                  className="object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12">
                  <p className="font-extrabold text-white">Flex & Banners</p>
                </div>
              </div>

              <div className="relative mt-9 aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl">
                <Image
                  src="/images/wedding-cards.jpg"
                  alt="Wedding invitation printing"
                  fill
                  priority
                  sizes="(max-width: 768px) 45vw, 280px"
                  className="object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12">
                  <p className="font-extrabold text-white">Wedding Cards</p>
                </div>
              </div>

              <div className="relative -mt-7 aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
                <Image
                  src="/images/mug-printing.jpg"
                  alt="Custom mug printing"
                  fill
                  sizes="(max-width: 768px) 45vw, 280px"
                  className="object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12">
                  <p className="font-extrabold text-white">Custom Mugs</p>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
                <Image
                  src="/images/tshirt-printing.jpg"
                  alt="Custom T-shirt printing"
                  fill
                  sizes="(max-width: 768px) 45vw, 280px"
                  className="object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12">
                  <p className="font-extrabold text-white">Custom T-shirts</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 rounded-2xl bg-blue-700 px-5 py-4 text-white shadow-xl sm:block">
              <Palette className="mb-2 h-6 w-6" />
              <p className="text-sm font-black">Your Ideas</p>
              <p className="text-xs text-blue-100">Made to Print!</p>
            </div>
          </div>
        </div>
      </section>

      {/* SMALL BENEFIT STRIP */}
      <section className="bg-blue-700 px-5 py-5 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-3 text-center text-sm font-bold">
          <span>Business & Commercial Printing</span>
          <span>Customised Merchandise</span>
          <span>Personalised Gifts</span>
          <span>Printing for Every Occasion</span>
        </div>
      </section>

      {/* COMPLETE CATALOGUE */}
      <section
        id="printing-catalogue"
        className="scroll-mt-24 px-5 py-16 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-black uppercase tracking-[0.2em] text-orange-600">
              Made for Your Ideas
            </span>
            <h2 className="mt-4 text-3xl font-black text-slate-950 md:text-5xl">
              Explore Our Printing Services
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              From everyday business printing to customised merchandise,
              discover everything you can create with PRINTEDA.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={`/images/${service.image}`}
                    alt={`${service.title} by PRINTEDA`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-blue-800 shadow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-500">
                    {service.description}
                  </p>

                  <a
                    href={enquiryLink(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-bold text-blue-700 transition hover:text-orange-600"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY PRINTEDA */}
      <section className="bg-[#fff9f1] px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-sm font-black uppercase tracking-wider text-orange-600">
              Why Choose PRINTEDA?
            </span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-slate-950 md:text-5xl">
              Big Ideas Deserve
              <span className="block text-blue-700">Beautiful Prints.</span>
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              From everyday business stationery to personalised gifts and
              large-format advertising, PRINTEDA brings a wide range of
              printing solutions together under one roof in Bulandshahr.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Wide range of printing services",
                "Personalised and business printing",
                "Solutions for individuals and businesses",
                "Printing experience since 2009",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                  <span className="font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/images/calendars.jpg"
              alt="Custom printed calendars"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* FINAL ENQUIRY */}
      <section className="bg-blue-700 px-5 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-black md:text-5xl">
            Have Something in Mind?
          </h2>
          <p className="mt-5 leading-7 text-blue-100">
            Tell us your printing requirement. Let's create something
            beautiful together.
          </p>
          <a
            href={enquiryLink("a custom printing order")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-extrabold text-blue-800 shadow-lg transition hover:-translate-y-1 hover:bg-orange-100"
          >
            <MessageCircle className="h-5 w-5" />
            Contact Us on WhatsApp
          </a>

          <div className="mt-6">
            <Link
              href="/services/digital"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-100 transition hover:text-white"
            >
              Explore Digital Solutions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
