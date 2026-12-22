
"use client";

import {
  Star,
  Quote,
  ShieldCheck,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import Reveal from "@/components/Reveal";

const reviews = [
  {
    name: "Rahul Sharma",
    company: "School Manager",
    text: "School sports day ke liye trophies aur banners ka bulk order diya tha. Sab kaam time par deliver hua aur quality bhi excellent thi. Team ka support bhi bahut achha tha.",
    initials: "RS",
  },
  {
    name: "Neha Aggarwal",
    company: "Tax Consultant",
    text: "Main pichle 5 saal se Anwar Computer se judi hui hoon. DSC aur printing dono services fast aur reliable hain. Same-day DSC mil gaya, highly professional service.",
    initials: "NA",
  },
  {
    name: "Amit Verma",
    company: "Event Organizer",
    text: "Event ke liye T-shirts, stickers aur banners print karwaye. Design se delivery tak sab smooth raha. 'Under One Roof' service concept sach me time bachata hai.",
    initials: "AV",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#071b3a] py-20 text-white md:py-28">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Header */}
        <Reveal>
          <div className="mb-14 text-center">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-200">
              <ShieldCheck size={15} />
              CUSTOMER EXPERIENCES
            </div>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Trusted Since
              <br className="sm:hidden" />{" "}
              <span className="text-blue-300">
                2009.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-blue-100/70 md:text-lg">
              The relationships we build matter as much as
              the work we deliver. Here's what our customers say.
            </p>

            {/* Trust information */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-xs font-semibold text-blue-100/80">

              <div className="flex items-center gap-2">
                <Star size={15} className="fill-yellow-400 text-yellow-400" />
                <span>4.9 Rating</span>
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-blue-300" />
                <span>10,000+ Clients Served</span>
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-blue-300" />
                <span>Bulandshahr</span>
              </div>

            </div>

          </div>
        </Reveal>

        {/* Review cards */}
        <div className="grid gap-6 md:grid-cols-3">

          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={0.1 + index * 0.12}>

              <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.07] p-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-blue-300/40 hover:bg-white/[0.11] hover:shadow-2xl sm:p-8">

                {/* Quote decoration */}
                <div className="absolute right-6 top-5 text-white/[0.06] transition-colors group-hover:text-blue-300/10">
                  <Quote size={65} fill="currentColor" />
                </div>

                {/* Stars */}
                <div className="relative mb-6 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill="currentColor"
                      className="text-yellow-400"
                    />
                  ))}
                </div>

                {/* Review text */}
                <p className="relative flex-1 text-sm leading-8 text-blue-50/90 sm:text-[15px]">
                  "{review.text}"
                </p>

                {/* Divider */}
                <div className="my-7 h-px bg-white/10" />

                {/* Customer information */}
                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-blue-300/20 bg-blue-500/20 text-sm font-black text-blue-200">
                    {review.initials}
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      {review.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-blue-300">
                      {review.company}
                    </p>
                  </div>

                </div>

              </div>

            </Reveal>
          ))}

        </div>

        {/* Bottom brand statement */}
        <Reveal delay={0.25}>
          <div className="mt-14 border-t border-white/10 pt-9 text-center">

            <p className="text-sm font-semibold text-blue-100">
              Every project is an opportunity to earn your trust.
            </p>

            <p className="mt-3 text-xs font-medium tracking-[0.15em] text-blue-300/60">
              PRINTEDA · POWERED BY ANWAR COMPUTER · SINCE 2009
            </p>

            <a
              href="/#contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-blue-300"
            >
              Work With Us
              <ArrowUpRight size={17} />
            </a>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
