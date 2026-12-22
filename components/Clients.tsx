
"use client";

import {
  GraduationCap,
  Store,
  CalendarDays,
  HardHat,
  Hospital,
  BriefcaseBusiness,
  ArrowUpRight,
  Building2,
  CheckCircle2,
} from "lucide-react";

import Reveal from "@/components/Reveal";

const clients = [
  {
    name: "Schools & Colleges",
    description: "Institutional printing and branding",
    icon: GraduationCap,
  },
  {
    name: "Retail Businesses",
    description: "Business identity and marketing",
    icon: Store,
  },
  {
    name: "Event Organizers",
    description: "Event merchandise and displays",
    icon: CalendarDays,
  },
  {
    name: "Contractors",
    description: "Professional business materials",
    icon: HardHat,
  },
  {
    name: "Hospitals",
    description: "Cards, signage and stationery",
    icon: Hospital,
  },
  {
    name: "Local Brands",
    description: "Creative branding solutions",
    icon: BriefcaseBusiness,
  },
];

export default function Clients() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-cyan-100/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Heading */}
        <Reveal>
          <div className="mb-14 text-center">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              TRUSTED ACROSS BULANDSHAHR
            </div>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
              Businesses Trust Us.
              <br />
              <span className="text-blue-600">
                We Deliver Together.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              From independent businesses to established organizations,
              we provide printing, branding and digital solutions
              that support businesses across industries.
            </p>

          </div>
        </Reveal>

        {/* Industry heading */}
        <Reveal delay={0.1}>
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <p className="mb-2 text-xs font-bold tracking-[0.2em] text-blue-600">
                WHO WE WORK WITH
              </p>

              <h3 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                Serving diverse industries.
              </h3>
            </div>

            <p className="max-w-sm text-sm leading-6 text-slate-500">
              Solutions designed around different business needs
              and requirements.
            </p>

          </div>
        </Reveal>

        {/* Industry cards */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">

          {clients.map((client, index) => {
            const Icon = client.icon;

            return (
              <Reveal key={client.name} delay={0.1 + index * 0.06}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-[#f8faff] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:bg-white hover:shadow-xl sm:p-6">

                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <h4 className="text-sm font-extrabold leading-5 text-slate-900 sm:text-base">
                    {client.name}
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {client.description}
                  </p>

                  <div className="mt-5 h-1 w-8 rounded-full bg-blue-200 transition-all duration-300 group-hover:w-14 group-hover:bg-blue-600" />

                </div>
              </Reveal>
            );
          })}

        </div>

        {/* Trust panel */}
        <Reveal delay={0.2}>
          <div className="relative mt-12 overflow-hidden rounded-3xl bg-[#071b3a] px-7 py-10 shadow-xl shadow-blue-950/10 sm:px-10 md:py-12">

            <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">

              <div>

                <div className="mb-4 flex items-center gap-2 text-blue-300">
                  <CheckCircle2 size={19} />
                  <span className="text-xs font-bold tracking-[0.18em]">
                    BUILT ON EXPERIENCE & TRUST
                  </span>
                </div>

                <h3 className="text-2xl font-black leading-tight text-white sm:text-3xl">
                  A trusted name since 2009.
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100/75 sm:text-base">
                  PRINTEDA is powered by Anwar Computer, bringing
                  years of business experience, customer relationships
                  and dependable service to every project.
                </p>

              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.07] px-7 py-6 text-center">

                <Building2
                  size={25}
                  className="mx-auto mb-3 text-blue-300"
                />

                <p className="text-2xl font-black text-white">
                  PRINTEDA
                </p>

                <p className="mt-1 text-xs font-semibold text-blue-200">
                  Powered by Anwar Computer
                </p>

                <p className="mt-3 text-[10px] font-bold tracking-wider text-blue-100/50">
                  PRINT BEYOND ORDINARY
                </p>

              </div>

            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={0.25}>
          <div className="mt-12 text-center">

            <p className="mb-5 text-sm text-slate-600 sm:text-base">
              Have a project in mind? Let's make it happen.
            </p>

            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
            >
              Start Your Project
              <ArrowUpRight size={19} />
            </a>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
