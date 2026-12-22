import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Printer,
  Globe,
  ShieldCheck,
} from "lucide-react";

const printingServices = [
  { name: "Flex & Banner Printing", href: "/services/printing" },
  { name: "Visiting Cards", href: "/services/printing" },
  { name: "T-Shirts & Merchandise", href: "/services/printing" },
  { name: "Stickers & Labels", href: "/services/printing" },
  { name: "ID Cards & Trophies", href: "/services/printing" },
];

const digitalServices = [
  { name: "Class 3 Digital Signature", href: "/services/dsc" },
  { name: "Website Development", href: "/services/digital" },
  { name: "E-commerce Websites", href: "/services/digital" },
  { name: "Google Business Profile", href: "/services/digital" },
  { name: "Billing Software & SEO", href: "/services/digital" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#06152e] text-white">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 md:pt-20">

        {/* Main footer */}
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-10">

          {/* BRAND */}
          <div>

            <a href="/" className="inline-block">

              <h2 className="text-2xl font-black tracking-wide text-white">
  PRINTEDA
</h2>

            </a>

            <p className="mt-2 text-sm font-semibold text-blue-300">
              Powered by Anwar Computer
            </p>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
              Your complete printing, branding and digital solutions
              partner. Bringing ideas to life with experience,
              creativity and dependable service.
            </p>

            {/* Brand tagline */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-blue-400/20 bg-blue-400/10 px-3 py-2">

              <ShieldCheck size={16} className="text-blue-300" />

              <span className="text-xs font-bold tracking-wide text-blue-200">
                TRUSTED SINCE 2009
              </span>

            </div>

            {/* WhatsApp */}
            <div className="mt-6">

              <a
                href="https://wa.me/917599982088"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-green-400 transition hover:text-green-300"
              >
                <MessageCircle size={17} />
                Chat with us on WhatsApp
                <ArrowUpRight size={15} />
              </a>

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="mb-6 text-sm font-extrabold tracking-wide text-white">
              QUICK LINKS
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">

              <li>
                <a href="/" className="transition hover:text-blue-300">
                  Home
                </a>
              </li>

              <li>
                <a href="/services" className="transition hover:text-blue-300">
                  All Services
                </a>
              </li>

              <li>
                <a href="/about" className="transition hover:text-blue-300">
                  About Us
                </a>
              </li>

              <li>
                <a href="/track" className="transition hover:text-blue-300">
                  Track Your Order
                </a>
              </li>

              <li>
                <a href="/#contact" className="transition hover:text-blue-300">
                  Contact Us
                </a>
              </li>

            </ul>

          </div>

          {/* SERVICES */}
          <div>

            <h3 className="mb-6 text-sm font-extrabold tracking-wide text-white">
              OUR SERVICES
            </h3>

            <div className="mb-5 flex items-center gap-2 text-xs font-bold text-blue-300">
              <Printer size={15} />
              PRINTING & BRANDING
            </div>

            <ul className="space-y-3 text-sm text-slate-400">

              {printingServices.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="transition hover:text-blue-300"
                  >
                    {service.name}
                  </a>
                </li>
              ))}

            </ul>

            <div className="mb-4 mt-8 flex items-center gap-2 text-xs font-bold text-blue-300">
              <Globe size={15} />
              DIGITAL SOLUTIONS
            </div>

            <ul className="space-y-3 text-sm text-slate-400">

              {digitalServices.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="transition hover:text-blue-300"
                  >
                    {service.name}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="mb-6 text-sm font-extrabold tracking-wide text-white">
              GET IN TOUCH
            </h3>

            {/* Address */}
            <div className="mb-6 flex items-start gap-3">

              <MapPin
                size={19}
                className="mt-1 shrink-0 text-blue-400"
              />

              <div>
                <p className="mb-1 text-xs font-semibold text-slate-300">
                  VISIT OUR OFFICE
                </p>

                <p className="text-sm leading-6 text-slate-400">
                  Brahmaputra Complex,
                  <br />
                  DM Road, Kala Aam,
                  <br />
                  Bulandshahr, UP 203001
                </p>

                <a
                  href="https://maps.google.com/?q=Brahmaputra+Complex+DM+Road+Kala+Aam+Bulandshahr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-300 hover:text-white"
                >
                  Get Directions
                  <ArrowUpRight size={13} />
                </a>
              </div>

            </div>

            {/* Phone */}
            <div className="mb-6 flex items-start gap-3">

              <Phone
                size={18}
                className="mt-1 shrink-0 text-blue-400"
              />

              <div>
                <p className="mb-2 text-xs font-semibold text-slate-300">
                  CALL US
                </p>

                <a
                  href="tel:+917599982088"
                  className="block text-sm text-slate-400 transition hover:text-white"
                >
                  +91 7599982088
                </a>

                <a
                  href="tel:+919719847661"
                  className="mt-2 block text-sm text-slate-400 transition hover:text-white"
                >
                  +91 9719847661
                </a>
              </div>

            </div>

            {/* Email / Contact */}
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-white"
            >
              <MessageCircle size={17} />
              Send an Enquiry
              <ArrowUpRight size={14} />
            </a>

          </div>

        </div>

        {/* Trust statement */}
        <div className="flex flex-col items-center justify-between gap-5 border-b border-white/10 py-8 text-center sm:flex-row sm:text-left">

          <div>
            <p className="text-sm font-bold text-white">
              PRINTEDA — Print Beyond Ordinary.
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Powered by Anwar Computer · A trusted name since 2009
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <ShieldCheck size={16} className="text-green-400" />
            Quality. Trust. Reliability.
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center md:flex-row md:text-left">

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} PRINTEDA. All rights reserved.
          </p>

          <p className="text-xs text-slate-500">
            Designed & Developed by{" "}
            <span className="font-semibold text-slate-300">
              Er. Mohd Shariq
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
}
