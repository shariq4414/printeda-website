
"use client";

import {
  Send,
  IndianRupee,
  Truck,
  ArrowRight,
  MessageCircle,
  FileCheck,
  PackageCheck,
} from "lucide-react";

import Reveal from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "Share Your Requirement",
    subtitle: "TELL US WHAT YOU NEED",
    description:
      "Send your design, reference image or project details on WhatsApp. Our team will understand your requirements.",
    icon: Send,
    color: "blue",
  },
  {
    number: "02",
    title: "Get Your Best Quote",
    subtitle: "REVIEW & CONFIRM",
    description:
      "Receive pricing based on your product, quantity, size and specifications. Confirm your order to proceed.",
    icon: IndianRupee,
    color: "cyan",
  },
  {
    number: "03",
    title: "Receive Your Order",
    subtitle: "WE TAKE CARE OF THE REST",
    description:
      "Once confirmed, we process your order and arrange collection or delivery as per the agreed timeline.",
    icon: Truck,
    color: "indigo",
  },
];

export default function QuickOrder() {
  return (
    <section className="relative overflow-hidden bg-[#f4f7fc] py-20 md:py-28">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Heading */}
        <Reveal>
          <div className="mb-16 text-center">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              SIMPLE. QUICK. CONVENIENT.
            </div>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
              Ordering Made
              <br className="sm:hidden" />{" "}
              <span className="text-blue-600">Simple.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              Getting your printing and branding work done shouldn't
              be complicated. Follow three simple steps to get started.
            </p>

          </div>
        </Reveal>

        {/* Process steps */}
        <div className="relative grid gap-6 md:grid-cols-3">

          {/* Connecting line on desktop */}
          <div className="pointer-events-none absolute left-[17%] right-[17%] top-[43px] hidden border-t-2 border-dashed border-blue-200 md:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            const iconColors = {
              blue: "bg-blue-100 text-blue-700",
              cyan: "bg-cyan-100 text-cyan-700",
              indigo: "bg-indigo-100 text-indigo-700",
            };

            return (
              <Reveal key={step.number} delay={0.1 + index * 0.12}>
                <div className="group relative h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl sm:p-9">

                  {/* Number and icon */}
                  <div className="relative z-10 mb-8 flex items-center justify-between">

                    <span className="text-5xl font-black tracking-tighter text-slate-100 transition-colors group-hover:text-blue-100">
                      {step.number}
                    </span>

                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 ${iconColors[step.color as keyof typeof iconColors]}`}
                    >
                      <Icon size={29} strokeWidth={1.8} />
                    </div>

                  </div>

                  {/* Step content */}
                  <p className="mb-3 text-[10px] font-extrabold tracking-[0.2em] text-blue-600">
                    {step.subtitle}
                  </p>

                  <h3 className="mb-4 text-2xl font-black tracking-tight text-slate-950">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>

                  <div className="mt-8 h-1 w-12 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-20 group-hover:bg-blue-600" />

                </div>
              </Reveal>
            );
          })}

        </div>

        {/* Ordering information */}
        <Reveal delay={0.2}>
          <div className="mt-12 overflow-hidden rounded-3xl bg-[#071b3a] shadow-2xl shadow-blue-950/15">

            <div className="relative grid gap-8 p-8 sm:p-10 md:grid-cols-[1fr_auto] md:items-center md:p-12">

              {/* Decorative circles */}
              <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10" />

              <div className="relative">

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-400/15 text-blue-300">
                  <MessageCircle size={24} />
                </div>

                <p className="mb-3 text-xs font-bold tracking-[0.2em] text-blue-300">
                  READY TO GET STARTED?
                </p>

                <h3 className="text-2xl font-black leading-tight text-white sm:text-3xl md:text-4xl">
                  Your Next Project
                  <br />
                  Starts With a Message.
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100/70">
                  Share your requirements with us. Our team will help
                  you with product details, pricing and the next steps.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-blue-100/80">

                  <span className="flex items-center gap-2">
                    <FileCheck size={16} className="text-blue-300" />
                    Share your design
                  </span>

                  <span className="flex items-center gap-2">
                    <IndianRupee size={16} className="text-blue-300" />
                    Get a quotation
                  </span>

                  <span className="flex items-center gap-2">
                    <PackageCheck size={16} className="text-blue-300" />
                    Confirm your order
                  </span>

                </div>

              </div>

              {/* CTA */}
              <div className="relative flex flex-col items-start md:items-center">

                <a
                  href="https://wa.me/917599982088?text=Hi%2C%20I%20want%20to%20place%20a%20printing%20order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-green-500 px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-green-600 hover:shadow-xl sm:w-auto"
                >
                  <MessageCircle size={20} />
                  Start Your Order
                  <ArrowRight size={18} />
                </a>

                <p className="mt-4 text-center text-xs text-blue-200/60">
                  Connect with our team on WhatsApp
                </p>

              </div>

            </div>
          </div>
        </Reveal>

        {/* Closing brand line */}
        <Reveal delay={0.25}>
          <p className="mt-10 text-center text-xs font-semibold tracking-[0.15em] text-slate-400">
            PRINTEDA · POWERED BY ANWAR COMPUTER · TRUSTED SINCE 2009
          </p>
        </Reveal>

      </div>
    </section>
  );
}
