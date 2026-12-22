"use client";

import {
  ShieldCheck,
  Zap,
  Clock,
  Layers,
  ArrowUpRight,
  CheckCircle2,
  Building2,
  Award,
} from "lucide-react";

import Reveal from "@/components/Reveal";

const reasons = [
  {
    number: "01",
    title: "Complete Solutions",
    subtitle: "EVERYTHING UNDER ONE ROOF",
    description:
      "From professional printing and branding to websites, e-commerce and digital signatures — get all your business solutions in one place.",
    icon: Layers,
    accent: "blue",
  },
  {
    number: "02",
    title: "Modern Technology",
    subtitle: "QUALITY MEETS INNOVATION",
    description:
      "We combine modern printing technology, professional design and digital expertise to deliver sharp, consistent and dependable results.",
    icon: Zap,
    accent: "cyan",
  },
  {
    number: "03",
    title: "Anwar Computer Legacy",
    subtitle: "TRUSTED SINCE 2009",
    description:
      "PRINTEDA is powered by Anwar Computer, a trusted name serving Bulandshahr since 2009. We bring years of business experience, customer relationships and dependable service into everything we do.",
    icon: ShieldCheck,
    accent: "indigo",
  },
  {
    number: "04",
    title: "Fast & Reliable",
    subtitle: "YOUR TIME MATTERS",
    description:
      "We understand business deadlines. Our team works to provide timely service and practical solutions for your requirements.",
    icon: Clock,
    accent: "orange",
  },
];

const stats = [
  {
    value: "15+",
    label: "Years of Anwar Computer Experience",
    icon: Award,
  },
  {
    value: "10,000+",
    label: "Customers Served",
    icon: Building2,
  },
  {
    value: "360°",
    label: "Printing & Digital Solutions",
    icon: Layers,
  },
  {
    value: "100%",
    label: "Focus on Quality",
    icon: CheckCircle2,
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative scroll-mt-24 overflow-hidden bg-[#f4f7fc] py-20 md:py-28"
    >

      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-32 h-96 w-96 rounded-full bg-cyan-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}
        <Reveal>
          <div className="mb-14 text-center md:mb-16">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              THE PRINTEDA ADVANTAGE
            </div>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
              Why Businesses
              <br className="sm:hidden" />{" "}
              <span className="text-blue-600">Choose PRINTEDA</span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">
              More than a printing company. We are your complete printing,
              branding and digital solutions partner — helping businesses
              create, grow and stand out.
            </p>

            {/* Brand heritage strip */}
            <div className="mx-auto mt-7 inline-flex flex-col items-center gap-1 rounded-2xl border border-blue-200 bg-white px-6 py-4 shadow-sm sm:flex-row sm:gap-3">

              <span className="text-sm font-black tracking-wide text-slate-900">
                PRINTEDA
              </span>

              <span className="hidden text-slate-300 sm:inline">
                |
              </span>

              <span className="text-sm font-semibold text-blue-700">
                Powered by Anwar Computer
              </span>

              <span className="text-xs font-medium text-slate-500">
                A trusted name since 2009
              </span>

            </div>

          </div>
        </Reveal>

        {/* Statistics panel */}
        <Reveal delay={0.1}>
          <div className="mb-14 overflow-hidden rounded-3xl bg-[#071b3a] shadow-2xl shadow-blue-950/15">

            <div className="grid grid-cols-2 divide-x divide-y divide-white/10 md:grid-cols-4 md:divide-y-0">

              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="group px-5 py-8 text-center transition-colors duration-300 hover:bg-white/5 sm:px-8 md:py-10"
                  >
                    <Icon
                      size={22}
                      className="mx-auto mb-4 text-blue-300"
                    />

                    <div className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                      {stat.value}
                    </div>

                    <p className="mt-2 text-xs font-medium tracking-wide text-blue-100/70 sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                );
              })}

            </div>
          </div>
        </Reveal>

        {/* Reasons heading */}
        <Reveal delay={0.15}>
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">

            <div>
              <p className="mb-2 text-xs font-bold tracking-[0.2em] text-blue-600">
                BUILT AROUND YOUR NEEDS
              </p>

              <h3 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                The difference is in the details.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-6 text-slate-500">
              Professional service, dependable quality and solutions that
              make your work easier.
            </p>

          </div>
        </Reveal>

        {/* Feature panels */}
        <div className="grid gap-5 sm:grid-cols-2">

          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            const accentStyles = {
              blue: "text-blue-600",
              cyan: "text-cyan-600",
              indigo: "text-indigo-600",
              orange: "text-orange-600",
            };

            return (
              <Reveal key={reason.number} delay={0.1 + index * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl sm:p-9">

                  <div className="mb-8 flex items-start justify-between">

                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 transition-all duration-300 group-hover:bg-blue-50 ${accentStyles[reason.accent as keyof typeof accentStyles]}`}
                    >
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    <span className="text-4xl font-black tracking-tighter text-slate-100 transition-colors group-hover:text-blue-100">
                      {reason.number}
                    </span>

                  </div>

                  <p className="mb-3 text-[10px] font-extrabold tracking-[0.2em] text-blue-600">
                    {reason.subtitle}
                  </p>

                  <h4 className="mb-4 text-2xl font-extrabold tracking-tight text-slate-950">
                    {reason.title}
                  </h4>

                  <p className="max-w-lg text-sm leading-7 text-slate-600">
                    {reason.description}
                  </p>

                  <div className="mt-7 h-1 w-12 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-20 group-hover:bg-blue-600" />

                </div>
              </Reveal>
            );
          })}

        </div>

        {/* Brand promise */}
        <Reveal delay={0.2}>
          <div className="relative mt-14 overflow-hidden rounded-3xl bg-gradient-to-br from-[#071b3a] via-[#0b3270] to-blue-600 px-7 py-12 text-center shadow-2xl shadow-blue-950/15 sm:px-12 md:py-16">

            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative">

              <p className="mb-4 text-xs font-bold tracking-[0.25em] text-blue-200">
                ONE PARTNER. EVERY SOLUTION.
              </p>

              <h3 className="text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
                Your Business Deserves
                <br />
                <span className="text-blue-200">
                  Something Extraordinary.
                </span>
              </h3>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100/80 sm:text-base">
                From your first design to your complete brand identity,
                PRINTEDA is here to bring your ideas to life.
              </p>

              {/* Contact page CTA */}
              <a
                href="/#contact"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-blue-800 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
              >
                Let's Work Together
                <ArrowUpRight size={19} />
              </a>

              <p className="mt-6 text-xs font-medium tracking-wide text-blue-200/70">
                PRINTEDA · POWERED BY ANWAR COMPUTER · TRUSTED SINCE 2009
              </p>

            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}