"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Menu,
  X,
  PackageSearch,
  ChevronDown,
  Printer,
  Globe,
  ShieldCheck,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link href="/" onClick={closeMenu} className="flex items-center">
          <Image
            src="/printedalogo.png"
            alt="PRINTEDA - Printing and Digital Solutions"
            width={260}
            height={80}
            priority
            className="object-contain transition duration-300 hover:scale-105"
          />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-7 font-semibold text-slate-700 md:flex">

          <Link href="/" className="transition hover:text-blue-600">
            Home
          </Link>

          {/* ABOUT US */}
          <Link
            href="/#about"
            className="transition hover:text-blue-600"
          >
            About Us
          </Link>

          {/* WHY US */}
          <Link
            href="/#why-us"
            className="transition hover:text-blue-600"
          >
            Why Us?
          </Link>

          {/* SERVICES DROPDOWN */}
          <div
            className="group relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              onClick={() => setServicesOpen(false)}
              className="flex items-center gap-1 transition hover:text-blue-600"
            >
              Services
              <ChevronDown
                size={16}
                className="transition-transform group-hover:rotate-180"
              />
            </Link>

            <div
              className={`absolute left-0 top-full w-64 pt-4 transition-all duration-200 ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl">

                <Link
                  href="/services/printing"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-blue-50"
                >
                  <span className="rounded-lg bg-blue-100 p-2 text-blue-700">
                    <Printer size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900">
                      Printing Solutions
                    </span>
                    <span className="text-xs text-slate-500">
                      Printing & branding
                    </span>
                  </span>
                </Link>

                <Link
                  href="/services/digital"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-violet-50"
                >
                  <span className="rounded-lg bg-violet-100 p-2 text-violet-700">
                    <Globe size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900">
                      Digital Solutions
                    </span>
                    <span className="text-xs text-slate-500">
                      Websites & technology
                    </span>
                  </span>
                </Link>

                <div className="my-1 border-t border-slate-100" />

                <Link
                  href="/services/dsc"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-green-50"
                >
                  <span className="rounded-lg bg-green-100 p-2 text-green-700">
                    <ShieldCheck size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900">
                      Class 3 DSC
                    </span>
                    <span className="text-xs text-slate-500">
                      Digital signature services
                    </span>
                  </span>
                </Link>

              </div>
            </div>
          </div>

          {/* TRACK ORDER */}
          <Link href="/track" className="transition hover:text-blue-600">
            Track Order
          </Link>

          {/* CONTACT */}
          <Link
            href="/#contact"
            className="rounded-2xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg transition hover:scale-105 hover:bg-blue-700 hover:shadow-xl"
          >
            Contact Us
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-xl bg-slate-100 p-2 transition hover:bg-slate-200 md:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="space-y-5 border-t border-slate-200 bg-white px-6 py-6 shadow-xl md:hidden">

          <Link
            href="/"
            onClick={closeMenu}
            className="block font-semibold text-slate-700"
          >
            Home
          </Link>

          <Link
            href="/#about"
            onClick={closeMenu}
            className="block font-semibold text-slate-700"
          >
            About Us
          </Link>

          <Link
            href="/#why-us"
            onClick={closeMenu}
            className="block font-semibold text-slate-700"
          >
            Why Us?
          </Link>

          <Link
            href="/services"
            onClick={closeMenu}
            className="block font-semibold text-blue-600"
          >
            All Services
          </Link>

          <div className="space-y-3 border-l-2 border-slate-200 pl-4">

            <Link
              href="/services/printing"
              onClick={closeMenu}
              className="flex items-center gap-2 font-medium text-slate-700"
            >
              <Printer size={18} className="text-blue-600" />
              Printing Solutions
            </Link>

            <Link
              href="/services/digital"
              onClick={closeMenu}
              className="flex items-center gap-2 font-medium text-slate-700"
            >
              <Globe size={18} className="text-violet-600" />
              Digital Solutions
            </Link>

            <Link
              href="/services/dsc"
              onClick={closeMenu}
              className="flex items-center gap-2 font-medium text-slate-700"
            >
              <ShieldCheck size={18} className="text-green-600" />
              Class 3 DSC
            </Link>

          </div>

          <Link
            href="/track"
            onClick={closeMenu}
            className="flex items-center justify-center gap-2 rounded-2xl bg-black py-3 font-bold text-white shadow-lg"
          >
            <PackageSearch size={20} />
            Track Order
          </Link>

          <Link
            href="/#contact"
            onClick={closeMenu}
            className="block rounded-2xl bg-blue-600 py-3 text-center font-bold text-white shadow-lg transition hover:bg-blue-700"
          >
            Contact Us
          </Link>

        </div>
      )}
    </nav>
  );
}