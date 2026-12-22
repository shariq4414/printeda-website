
"use client";

import { useState } from "react";
import {
  Phone,
  MapPin,
  Send,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  Clock,
  CheckCircle2,
} from "lucide-react";

import Reveal from "@/components/Reveal";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [selectedService, setSelectedService] = useState("");
  const [customService, setCustomService] = useState("");

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#071b3a] py-16 md:py-20"
    >
      {/* Subtle background effects */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

          {/* LEFT SIDE */}
          <Reveal>
            <div className="flex flex-col">

              {/* Brand identity */}
              <div className="mb-7 inline-flex w-fit items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                  <Building2 size={21} className="text-white" />
                </div>

                <div>
                  <p className="text-base font-black tracking-wide text-white">
                    PRINTEDA
                  </p>

                  <p className="text-[10px] font-medium text-blue-200">
                    Powered by Anwar Computer
                  </p>
                </div>

              </div>

              {/* Heading */}
              <h2 className="text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl">
                Let's Build Your
                <br />
                <span className="text-blue-400">
                  Brand Together.
                </span>
              </h2>

              <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-green-400">
                <Clock size={16} />
                Fast Response · Reliable Service
              </p>

              <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100/70 sm:text-base">
                From printing and branding to websites, e-commerce
                and digital signatures — get professional solutions
                backed by Anwar Computer's experience since 2009.
              </p>

              {/* WhatsApp button */}
              <div className="mt-7">

                <a
                  href="https://wa.me/917599982088?text=Hi%20PRINTEDA%2C%20I%20want%20to%20start%20a%20project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-green-600"
                >
                  <MessageCircle size={19} />
                  Chat on WhatsApp
                  <ArrowUpRight size={16} />
                </a>

              </div>

              {/* Contact information */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">

                {/* Phone */}
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                    <Phone size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-blue-200/60">
                      Call Us
                    </p>

                    <a
                      href="tel:+917599982088"
                      className="block text-xs font-bold text-white hover:text-blue-300"
                    >
                      +91 7599982088
                    </a>

                    <a
                      href="tel:+919719847661"
                      className="mt-1 block text-xs font-bold text-white hover:text-blue-300"
                    >
                      +91 9719847661
                    </a>
                  </div>

                </div>

                {/* Address */}
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-blue-200/60">
                      Visit Us
                    </p>

                    <p className="text-xs font-bold leading-5 text-white">
                      Brahmaputra Complex,
                      <br />
                      DM Road, Kala Aam,
                      <br />
                      Bulandshahr, UP 203001
                    </p>
                  </div>

                </div>

              </div>

              {/* Compact map */}
              <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-white/[0.05]">

                <div className="flex items-center justify-between px-4 py-3">

                  <div className="flex items-center gap-2">
                    <MapPin size={15} className="text-blue-300" />

                    <span className="text-xs font-bold text-white">
                      Find Our Location
                    </span>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Brahmaputra+Complex+DM+Road+Kala+Aam+Bulandshahr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-semibold text-blue-300 hover:text-white"
                  >
                    Open Maps
                    <ArrowUpRight size={13} />
                  </a>

                </div>

                <iframe
                  src="https://www.google.com/maps?q=Brahmaputra+Complex+DM+Road+Kala+Aam+Bulandshahr&output=embed"
                  width="100%"
                  height="175"
                  loading="lazy"
                  title="PRINTEDA Location - Bulandshahr"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />

              </div>

            </div>
          </Reveal>

          {/* RIGHT SIDE: FORM */}
          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-white/10 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">

              {success ? (

                /* Success message */
                <div className="py-12 text-center">

                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 size={35} />
                  </div>

                  <p className="mb-2 text-xs font-bold tracking-widest text-green-600">
                    ENQUIRY RECEIVED
                  </p>

                  <h3 className="text-2xl font-black text-slate-950">
                    Thank You!
                  </h3>

                  <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-600">
                    Your enquiry has been submitted successfully.
                    Our team will get in touch with you shortly.
                  </p>

                  <a
                    href="https://wa.me/917599982088"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 text-sm font-bold text-white hover:bg-green-600"
                  >
                    <MessageCircle size={18} />
                    Chat on WhatsApp
                  </a>

                </div>

              ) : (

                <>

                  {/* Form heading */}
                  <div className="mb-6">

                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Send size={21} />
                    </div>

                    <p className="mb-2 text-[10px] font-extrabold tracking-[0.2em] text-blue-600">
                      LET'S GET STARTED
                    </p>

                    <h3 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                      Send an Enquiry
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Tell us what you need. We'll take it from here.
                    </p>

                  </div>

                  {/* Response note */}
                  <div className="mb-6 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-3 text-xs font-medium text-blue-700">
                    <Clock size={15} className="shrink-0" />
                    We aim to respond to enquiries promptly.
                  </div>

                  {/* Form */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();

                      setLoading(true);
                      setError("");

                      const formData = new FormData(e.currentTarget);

                      const finalService =
                        selectedService === "Other"
                          ? customService.trim()
                          : selectedService;

                      formData.set("service", finalService);

                      try {
                        const res = await fetch(
                          "https://api.web3forms.com/submit",
                          {
                            method: "POST",
                            body: formData,
                          }
                        );

                        const data = await res.json();

                        if (res.ok && data.success) {
                          setSuccess(true);
                        } else {
                          setError(
                            data.message ||
                              "Unable to submit your enquiry. Please try again."
                          );
                        }

                      } catch {
                        setError(
                          "Something went wrong. Please check your internet connection and try again."
                        );

                      } finally {
                        setLoading(false);
                      }
                    }}
                    className="space-y-4"
                  >

                    <input
                      type="hidden"
                      name="access_key"
                      value="ea80bb76-99c7-4936-9ce6-08df99bbd9a1"
                    />

                    <input
                      type="hidden"
                      name="subject"
                      value="New PRINTEDA Website Enquiry"
                    />

                    {/* Full name */}
                    <div>

                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-bold text-slate-800"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                      />

                    </div>

                    {/* Service */}
                    <div>

                      <label
                        htmlFor="contact-service"
                        className="mb-1.5 block text-xs font-bold text-slate-800"
                      >
                        Select Service <span className="text-red-500">*</span>
                      </label>

                      <select
                        id="contact-service"
                        name="service"
                        required
                        value={selectedService}
                        onChange={(e) => {
                          setSelectedService(e.target.value);
                          setCustomService("");
                        }}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="">Choose a service</option>
                        <option value="Visiting Cards">Visiting Cards</option>
                        <option value="Flex Banner">Flex Banner</option>
                        <option value="Class 3 DSC">Class 3 DSC</option>
                        <option value="Custom T-Shirts">Custom T-Shirts</option>
                        <option value="Stickers">Stickers</option>
                        <option value="Rubber Stamp">Rubber Stamp (Mohr)</option>
                        <option value="ID Cards">ID Cards</option>
                        <option value="Trophies">Trophies & Medals</option>
                        <option value="Website Development">Website Development</option>
                        <option value="E-commerce Website">E-commerce Website</option>
                        <option value="Google Business Profile">Google Business Profile</option>
                        <option value="Billing Software">Billing Software</option>
                        <option value="Other">Other Requirement</option>
                      </select>

                    </div>

                    {/* Other requirement */}
                    {selectedService === "Other" && (

                      <div>

                        <label
                          htmlFor="custom-service"
                          className="mb-1.5 block text-xs font-bold text-slate-800"
                        >
                          Your Requirement <span className="text-red-500">*</span>
                        </label>

                        <input
                          id="custom-service"
                          type="text"
                          name="custom_service"
                          placeholder="Describe your requirement"
                          value={customService}
                          onChange={(e) =>
                            setCustomService(e.target.value)
                          }
                          required
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                        />

                      </div>

                    )}

                    {/* Phone */}
                    <div>

                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-bold text-slate-800"
                      >
                        Phone Number <span className="text-red-500">*</span>
                      </label>

                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter your mobile number"
                        autoComplete="tel"
                        inputMode="tel"
                        required
                        pattern="[0-9+\-\s()]{10,18}"
                        title="Please enter a valid phone number."
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                      />

                    </div>

                    {/* Error */}
                    {error && (
                      <p
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-xs font-medium text-red-700"
                      >
                        {error}
                      </p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Inquiry
                          <Send size={17} />
                        </>
                      )}
                    </button>

                    {/* Privacy */}
                    <div className="flex items-center justify-center gap-2 pt-1 text-xs text-slate-500">
                      <ShieldCheck size={14} className="text-green-600" />
                      Your details are safe with us.
                    </div>

                  </form>

                </>
              )}

            </div>
          </Reveal>

        </div>

        {/* Footer brand line */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center">

          <p className="text-xs font-bold tracking-wider text-white">
            PRINTEDA
          </p>

          <p className="mt-2 text-[10px] font-medium tracking-[0.15em] text-blue-200/50">
            POWERED BY ANWAR COMPUTER · TRUSTED SINCE 2009
          </p>

        </div>

      </div>
    </section>
  );
}
