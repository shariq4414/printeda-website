
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  CheckCircle2,
  ArrowRight,
  Phone,
  MapPin,
  Clock,
  BadgeCheck,
  Building2,
  BriefcaseBusiness,
  FileCheck,
  HelpCircle,
  MessageCircle,
  Fingerprint,
  ClipboardCheck,
  Award,
  Check,
} from "lucide-react";

const SITE_URL = "https://printeda.in";
const PAGE_URL = `${SITE_URL}/services/dsc`;
const WHATSAPP_NUMBER = "919719847661";
const PHONE_NUMBER = "+919719847661";

const BUSINESS_ADDRESS =
  "Brahmaputra Complex, DM Road, Kala Aam, Bulandshahr, Uttar Pradesh 203001";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi PRINTEDA, I am looking for a Class 3 Digital Signature Certificate (DSC) in Bulandshahr. Please share the application process, document requirements and current pricing."
)}`;

export const metadata: Metadata = {
  title: "DSC in Bulandshahr | Class 3 Digital Signature | PRINTEDA",
  description:
    "Looking for a DSC provider in Bulandshahr? Get Class 3 Digital Signature Certificate application, documentation and USB token support from PRINTEDA. Call 9719847661.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "DSC in Bulandshahr | Class 3 Digital Signature | PRINTEDA",
    description:
      "Need a Class 3 DSC in Bulandshahr? Contact PRINTEDA for application guidance, document assistance and USB token installation support.",
    url: PAGE_URL,
    siteName: "PRINTEDA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Class 3 DSC in Bulandshahr | PRINTEDA",
    description:
      "Get assistance with Class 3 Digital Signature Certificate applications in Bulandshahr.",
  },
};

const applications = [
  {
    icon: FileCheck,
    title: "Income Tax",
    description:
      "Digital signing for applicable Income Tax returns and related filings.",
  },
  {
    icon: Building2,
    title: "GST & MCA",
    description:
      "Digital authentication for relevant business and company filings.",
  },
  {
    icon: BriefcaseBusiness,
    title: "e-Tendering",
    description:
      "Digital signatures for eligible government and private tender participation.",
  },
  {
    icon: FileText,
    title: "DGFT",
    description:
      "Digital signing for applicable foreign trade and export-import processes.",
  },
];

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Share Your Requirement",
    description:
      "Contact PRINTEDA and tell us why you need a Digital Signature Certificate.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Document Assistance",
    description:
      "Get guidance regarding the documents and information required for your application.",
  },
  {
    number: "03",
    icon: Fingerprint,
    title: "Identity Verification",
    description:
      "Complete the authentication and verification process required by the certifying authority.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Certificate & Setup",
    description:
      "After issuance, get assistance with the applicable certificate and USB token setup.",
  },
];

const faqs = [
  {
    question: "Where can I get a DSC in Bulandshahr?",
    answer:
      "You can contact PRINTEDA for Class 3 Digital Signature Certificate application guidance in Bulandshahr. Our office is at Brahmaputra Complex, DM Road, Kala Aam, Bulandshahr, Uttar Pradesh 203001.",
  },
  {
    question: "Does PRINTEDA provide Class 3 DSC assistance?",
    answer:
      "PRINTEDA assists customers with Class 3 DSC application guidance, document requirements, identity verification information and applicable USB token installation support.",
  },
  {
    question: "What is a Digital Signature Certificate (DSC)?",
    answer:
      "A Digital Signature Certificate is an electronic credential used to authenticate the identity of an individual or organization and digitally sign documents and online transactions.",
  },
  {
    question: "Where is a Class 3 DSC used?",
    answer:
      "Depending on the certificate type and applicable requirements, DSCs may be used for e-Tendering, GST-related processes, Income Tax, MCA filings, DGFT and other online government or business services.",
  },
  {
    question: "Which documents are required for DSC?",
    answer:
      "Commonly required details include PAN, Aadhaar or other accepted identity and address proof, an email address and a mobile number. Exact requirements depend on the applicant and certificate type.",
  },
  {
    question: "How long does DSC issuance take?",
    answer:
      "Processing time depends on the certifying authority, document verification and applicant authentication. Contact PRINTEDA for current processing information.",
  },
  {
    question: "Does PRINTEDA provide DSC installation support?",
    answer:
      "We can assist with the applicable USB token setup and installation process, subject to your certificate and device requirements.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-blue-600">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-4xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-slate-600">
        {description}
      </p>
    </div>
  );
}

export default function DSCPage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: "PRINTEDA",
    alternateName: "Anwar Computer",
    url: SITE_URL,
    telephone: PHONE_NUMBER,
    description:
      "PRINTEDA provides Class 3 Digital Signature Certificate application assistance and digital services in Bulandshahr, Uttar Pradesh.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Brahmaputra Complex, DM Road, Kala Aam",
      addressLocality: "Bulandshahr",
      addressRegion: "Uttar Pradesh",
      postalCode: "203001",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Bulandshahr",
    },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "Class 3 Digital Signature Certificate Assistance in Bulandshahr",
    serviceType: "Digital Signature Certificate (DSC) Services",
    description:
      "Class 3 Digital Signature Certificate application guidance, document assistance and USB token installation support in Bulandshahr.",
    url: PAGE_URL,
    areaServed: {
      "@type": "City",
      name: "Bulandshahr",
    },
    provider: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "DSC Services",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            localBusinessSchema,
            serviceSchema,
            breadcrumbSchema,
          ]).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#07152f] px-6 pt-10 pb-16 text-white md:pt-16 md:pb-20">
        <div className="absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-blue-500/20 blur-[110px]" />
        <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-indigo-500/20 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/[0.07] px-4 py-2 text-xs font-bold tracking-wide text-blue-100">
              <ShieldCheck size={16} />
              DIGITAL SIGNATURE SERVICES · BULANDSHAHR
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.12] tracking-tight md:text-6xl">
              Class 3 Digital Signature Certificate in{" "}
              <span className="text-blue-300">Bulandshahr</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Looking for a DSC provider in Bulandshahr? Get application
              guidance, documentation assistance and USB token installation
              support for your Digital Signature Certificate from PRINTEDA.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-blue-950 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
              >
                <MessageCircle size={19} />
                Apply for DSC
                <ArrowRight size={18} />
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/[0.07] px-7 py-4 font-bold text-white transition hover:bg-white/15"
              >
                <Phone size={18} />
                Call for Details
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-4 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-400" />
                Application Guidance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-400" />
                Document Assistance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-400" />
                Token Support
              </span>
            </div>

            <div className="mt-12 border-t border-white/10 pt-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                A Trusted Local Business
              </p>
              <p className="mt-2 text-lg font-extrabold">
                PRINTEDA{" "}
                <span className="font-medium text-slate-400">
                  · Powered by Anwar Computer
                </span>
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Serving customers since 2009
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/15 bg-white/[0.09] p-7 shadow-2xl backdrop-blur-xl md:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-lg">
                <ShieldCheck size={36} />
              </div>

              <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-200">
                PRINTEDA · DIGITAL SERVICES
              </p>

              <h2 className="mt-3 text-3xl font-black leading-tight md:text-4xl">
                Your DSC Application Starts Here
              </h2>

              <p className="mt-5 leading-8 text-slate-300">
                Get help understanding your certificate requirements,
                documents, verification and installation process.
              </p>

              <div className="my-8 border-t border-white/15" />

              <div className="space-y-5">
                {[
                  "Class 3 DSC application guidance",
                  "Document requirement assistance",
                  "USB token installation support",
                  "Local assistance in Bulandshahr",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <Check size={14} />
                    </span>
                    <span className="text-sm font-semibold text-white md:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-4 font-bold text-white transition hover:bg-blue-400"
              >
                Enquire on WhatsApp
                <ArrowRight size={19} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-slate-100 bg-white px-6 py-7">
        <div className="mx-auto grid max-w-6xl gap-6 text-center sm:grid-cols-3">
          <div className="flex items-center justify-center gap-3">
            <Award className="text-blue-600" size={25} />
            <div className="text-left">
              <p className="font-extrabold text-slate-900">Since 2009</p>
              <p className="text-xs text-slate-500">Anwar Computer legacy</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <MapPin className="text-blue-600" size={25} />
            <div className="text-left">
              <p className="font-extrabold text-slate-900">Local Assistance</p>
              <p className="text-xs text-slate-500">Bulandshahr, Uttar Pradesh</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <ShieldCheck className="text-blue-600" size={25} />
            <div className="text-left">
              <p className="font-extrabold text-slate-900">Application Support</p>
              <p className="text-xs text-slate-500">Guidance through the process</p>
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="px-6 py-24 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="DSC Applications"
            title="Where Can You Use a Digital Signature Certificate?"
            description="A Digital Signature Certificate can be used across various online government and business processes, depending on the certificate type and applicable requirements."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-slate-100 bg-slate-50 p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY PRINTEDA + DOCUMENTS */}
      <section className="bg-[#f4f7fc] px-6 py-24 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600">
              Why Choose PRINTEDA
            </p>

            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-4xl">
              DSC Assistance Backed by Local Business Experience
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              PRINTEDA, powered by Anwar Computer since 2009, provides
              printing and digital services to individuals and businesses
              in Bulandshahr. We help customers understand the DSC
              application process and get the support they need.
            </p>

            <div className="mt-9 space-y-6">
              {[
                {
                  title: "Application Guidance",
                  text: "Understand the application requirements and process.",
                },
                {
                  title: "Documentation Support",
                  text: "Get assistance with the documents needed for your application.",
                },
                {
                  title: "Installation Assistance",
                  text: "Get help with applicable USB token and certificate setup.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <BadgeCheck size={22} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-100 bg-white p-7 shadow-xl md:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <FileText size={28} />
            </div>

            <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600">
              Before You Apply
            </p>

            <h3 className="mt-2 text-2xl font-black text-slate-950 md:text-3xl">
              Documents Required for DSC
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              The exact documents depend on your applicant category and
              certificate requirements. Commonly requested information
              includes:
            </p>

            <ul className="mt-8 space-y-5">
              {[
                "PAN Card",
                "Aadhaar Card or accepted identity proof",
                "Email Address",
                "Mobile Number for verification",
                "Other documents, if applicable",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Check size={15} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-blue-50 p-5">
              <p className="text-sm leading-7 text-blue-900">
                <strong>Important:</strong> Contact us before applying to
                confirm the exact document requirements for your DSC.
              </p>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Confirm Documents
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-24 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Simple Application Process"
            title="How to Apply for a DSC Through PRINTEDA"
            description="Get guidance through the application journey, from understanding your requirement to certificate setup."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group rounded-3xl border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-black text-blue-100">
                      {step.number}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h3 className="mt-7 text-lg font-extrabold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOCAL CONTACT */}
      <section className="relative overflow-hidden bg-[#071936] pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-blue-500/15 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-300">
              Your Local DSC Assistance
            </p>

            <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
              Need a DSC in{" "}
              <span className="text-blue-300">Bulandshahr?</span>
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-300">
              Visit PRINTEDA for DSC application guidance, documentation
              assistance and digital signature support.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-4 font-bold text-white transition hover:bg-blue-400"
              >
                <MessageCircle size={19} />
                WhatsApp Us
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-4 font-bold text-white transition hover:bg-white/10"
              >
                <Phone size={18} />
                Call Us
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm md:p-9">
            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                <MapPin size={23} />
              </div>
              <div>
                <h3 className="font-extrabold">Visit Our Office</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  PRINTEDA (Anwar Computer)
                  <br />
                  {BUSINESS_ADDRESS}
                </p>
              </div>
            </div>

            <div className="my-7 border-t border-white/10" />

            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                <Phone size={22} />
              </div>
              <div>
                <h3 className="font-extrabold">DSC Enquiries</h3>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="mt-2 block text-sm text-slate-300 transition hover:text-white"
                >
                  +91 97198 47661
                </a>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=PRINTEDA%2C+Brahmaputra+Complex%2C+DM+Road%2C+Kala+Aam%2C+Bulandshahr%2C+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Get Directions
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f4f7fc] px-6 py-24 md:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="DSC Questions Answered"
            description="Find answers to common questions about Digital Signature Certificates and getting DSC assistance in Bulandshahr."
          />

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition open:border-blue-200 open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">
                  <span>{faq.question}</span>
                  <HelpCircle
                    size={21}
                    className="shrink-0 text-blue-600 transition group-open:rotate-12"
                  />
                </summary>

                <p className="mt-5 border-t border-slate-100 pt-5 text-sm leading-8 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-20 md:py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 px-7 py-14 text-center text-white shadow-2xl md:px-16 md:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <ShieldCheck size={34} className="text-white" />
            </div>

            <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.22em] text-blue-100">
              PRINTEDA · Digital Signature Services
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              Ready to Apply for Your DSC?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Contact PRINTEDA for application assistance, current pricing
              and document requirements.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-extrabold text-blue-800 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
            >
              <MessageCircle size={19} />
              Apply on WhatsApp
              <ArrowRight size={18} />
            </a>

            <p className="mt-6 text-sm text-blue-100">
              DSC Enquiry: +91 97198 47661
            </p>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="border-t border-slate-100 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <div>
            <p className="font-extrabold text-slate-900">
              Explore More PRINTEDA Services
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Printing, branding and digital solutions for your business.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 font-bold text-blue-600 transition hover:text-blue-800"
          >
            Explore PRINTEDA
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
