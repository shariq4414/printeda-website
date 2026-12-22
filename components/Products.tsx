
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

const products = [
  {
    title: "Visiting Cards",
    price: "Starting ₹199",
    img: "/gallery/card.jpg",
    tag: "BEST SELLER",
  },
  {
    title: "Flex Banners",
    price: "Starting ₹20/sqft",
    img: "/gallery/flex.jpg",
    tag: "POPULAR",
  },
  {
    title: "Custom T-Shirts",
    price: "Starting ₹399",
    img: "/gallery/tshirt.jpg",
    tag: "CUSTOM MADE",
  },
  {
    title: "Mugs Printing",
    price: "Starting ₹249",
    img: "/gallery/mug.jpg",
    tag: "GIFT FAVOURITE",
  },
];

const whatsappNumber = "917599982088";

function getWhatsAppLink(product: string) {
  const message = `Hello PRINTEDA, I would like to enquire about ${product}. Please share the details and ordering process.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function Products() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-24">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/50 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-violet-100/50 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">

        {/* Heading */}
        <div className="mb-10 text-center md:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-blue-700">
            <Sparkles size={14} />
            Customer Favourites
          </div>

          <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
            Our Most Popular{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              Products.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Explore customer favourites, from professional business
            stationery to personalised gifts and promotional products.
          </p>
        </div>

        {/* Four featured products */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {products.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={item.img}
                  alt={`${item.title} by PRINTEDA`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute left-3 top-3 rounded-md border border-white/50 bg-white/95 px-3 py-1.5 text-[9px] font-extrabold tracking-wider text-blue-800 shadow-sm">
                  {item.tag}
                </span>
              </div>

              {/* Product information */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-extrabold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 w-fit rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-extrabold text-blue-700">
                  {item.price}
                </p>

                <p className="mt-3 text-xs leading-5 text-slate-500">
                  Customisation available. Contact us for designs,
                  quantities and bulk pricing.
                </p>

                <a
                  href={getWhatsAppLink(item.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                >
                  <MessageCircle size={16} />
                  Enquire Now
                  <ArrowRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* View all services */}
        <div className="mt-10 text-center md:mt-12">
          <Link
            href="/services/printing"
            className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-3.5 text-sm font-extrabold text-blue-700 shadow-sm transition hover:border-blue-600 hover:bg-blue-50"
          >
            Explore All Printing Services
            <ArrowRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
