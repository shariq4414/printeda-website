"use client";

import {
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Eye,
  Target,
  Printer,
  ShieldCheck,
} from "lucide-react";

import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-white py-20 md:py-28"
    >

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-indigo-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}
        <Reveal>
          <div className="mb-14 text-center">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              GET TO KNOW US
            </div>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
              More Than Printing.
              <br />
              <span className="text-blue-600">
                Built on Trust.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              A legacy of experience meets a vision for the future.
              Discover the people and purpose behind PRINTEDA.
            </p>

          </div>
        </Reveal>

        {/* Heritage and company story */}
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl bg-[#071b3a] shadow-2xl shadow-blue-950/15">

            {/* Decorative elements */}
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

            <div className="relative grid gap-10 p-8 sm:p-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:p-14">

              {/* Left side */}
              <div>

                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-bold tracking-wider text-blue-200">
                  <Award size={15} />
                  OUR JOURNEY
                </div>

                <h3 className="text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
                  A Legacy of Trust.
                  <br />
                  <span className="text-blue-300">
                    A Vision for Tomorrow.
                  </span>
                </h3>

                <p className="mt-6 text-sm leading-7 text-blue-100/80 sm:text-base">
                  Our journey began with Anwar Computer in 2009,
                  building customer relationships through dependable
                  service and a commitment to quality.
                </p>

                <p className="mt-4 text-sm leading-7 text-blue-100/80 sm:text-base">
                  Today, that experience continues through PRINTEDA —
                  bringing printing, branding and digital business
                  solutions together under one modern brand.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">

                  <div className="rounded-xl bg-white px-5 py-3">
                    <p className="text-lg font-black text-slate-950">
                      PRINTEDA
                    </p>
                    <p className="text-[10px] font-semibold tracking-wide text-blue-600">
                      PRINT BEYOND ORDINARY
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-white">
                      Powered by
                    </p>
                    <p className="text-sm font-semibold text-blue-200">
                      Anwar Computer
                    </p>
                  </div>

                </div>

              </div>

              {/* Right side: heritage panel */}
              <div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-9">

                  <p className="text-xs font-bold tracking-[0.2em] text-blue-300">
                    THE FOUNDATION
                  </p>

                  <div className="mt-5 flex items-end gap-3">
                    <span className="text-7xl font-black tracking-tighter text-white sm:text-8xl">
                      2009
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-semibold text-blue-200">
                    Where our journey began.
                  </p>

                  <div className="my-7 h-px bg-white/15" />

                  <div className="space-y-5">

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-400/15 text-blue-300">
                        <Building2 size={20} />
                      </div>

                      <div>
                        <h4 className="font-bold text-white">
                          Anwar Computer
                        </h4>
                        <p className="mt-1 text-xs leading-5 text-blue-100/70">
                          The foundation of our experience and customer trust.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-400/15 text-blue-300">
                        <Printer size={20} />
                      </div>

                      <div>
                        <h4 className="font-bold text-white">
                          PRINTEDA
                        </h4>
                        <p className="mt-1 text-xs leading-5 text-blue-100/70">
                          A modern approach to printing, branding and digital solutions.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-400/15 text-blue-300">
                        <ShieldCheck size={20} />
                      </div>

                      <div>
                        <h4 className="font-bold text-white">
                          One Trusted Partner
                        </h4>
                        <p className="mt-1 text-xs leading-5 text-blue-100/70">
                          Experience, technology and service under one roof.
                        </p>
                      </div>
                    </div>

                  </div>

                </div>

              </div>

            </div>
          </div>
        </Reveal>

        {/* What we do */}
        <Reveal delay={0.15}>
          <div className="mb-8 mt-20 text-center md:mt-24">

            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-blue-600">
              WHAT WE STAND FOR
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Our Purpose. Our Promise.
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Everything we do is guided by a simple belief:
              quality work, honest service and solutions that help our customers move forward.
            </p>

          </div>
        </Reveal>

        {/* Vision and mission */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Vision */}
          <Reveal delay={0.2}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-[#f8faff] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl sm:p-10">

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                <Eye size={27} />
              </div>

              <p className="mb-3 text-xs font-bold tracking-[0.2em] text-blue-600">
                OUR VISION
              </p>

              <h4 className="mb-4 text-2xl font-black text-slate-950">
                Making Quality Accessible.
              </h4>

              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                To become a trusted one-stop printing, branding and
                digital solutions partner where individuals and
                businesses can access professional services easily
                and confidently.
              </p>

              <div className="mt-8 h-1 w-14 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-24" />

            </div>
          </Reveal>

          {/* Mission */}
          <Reveal delay={0.3}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-[#f8faff] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl sm:p-10">

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                <Target size={27} />
              </div>

              <p className="mb-3 text-xs font-bold tracking-[0.2em] text-indigo-600">
                OUR MISSION
              </p>

              <h4 className="mb-4 text-2xl font-black text-slate-950">
                Every Detail Matters.
              </h4>

              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                To deliver dependable printing, branding and digital
                services through modern technology, professional
                execution, timely support and a smooth customer
                experience.
              </p>

              <div className="mt-8 h-1 w-14 rounded-full bg-indigo-600 transition-all duration-300 group-hover:w-24" />

            </div>
          </Reveal>

        </div>

        {/* Our commitment */}
        <Reveal delay={0.2}>
          <div className="mt-12 rounded-2xl border border-blue-100 bg-blue-50/70 px-6 py-7 text-center sm:px-10">

            <div className="mb-3 flex justify-center">
              <CheckCircle2 className="text-blue-600" size={25} />
            </div>

            <h3 className="text-xl font-black text-slate-950 sm:text-2xl">
              Your Ideas. Our Commitment.
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Whether you are building a brand, growing a business
              or looking for a reliable printing partner, we are
              ready to help bring your ideas to life.
            </p>

            <a
              href="/#contact"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
            >
              Get in Touch
              <ArrowUpRight size={19} />
            </a>

          </div>
        </Reveal>

      </div>
    </section>
  );
}