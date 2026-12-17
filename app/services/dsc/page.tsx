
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
} from "lucide-react";

const SITE_URL = "https://printeda.in";
const WHATSAPP_NUMBER = "919719847661";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi PRINTEDA, I want to apply for a Class 3 Digital Signature Certificate (DSC) in Bulandshahr. Please share the details and current pricing."
)}`;

export const metadata: Metadata = {
  title: "Class 3 DSC in Bulandshahr | Digital Signature Certificate",
  description:
    "Apply for a Class 3 Digital Signature Certificate (DSC) in Bulandshahr with PRINTEDA. Get assistance with documentation, application and token installation. Contact us on WhatsApp.",
  alternates: {
    canonical: `${SITE_URL}/services/dsc`,
  },
  openGraph: {
    title: "Class 3 DSC in Bulandshahr | PRINTEDA",
    description:
      "Looking for a Digital Signature Certificate in Bulandshahr? Contact PRINTEDA for Class 3 DSC application assistance and support.",
    url: `${SITE_URL}/services/dsc`,
    siteName: "PRINTEDA",
    type: "website",
  },
};

const faqs = [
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
    question: "How can I apply for a DSC in Bulandshahr?",
    answer:
      "Contact PRINTEDA through WhatsApp or visit our office in Brahmaputra Complex, DM Road, Kala Aam, Bulandshahr. Our team can guide you through the application and verification process.",
  },
  {
    question: "How long does DSC issuance take?",
    answer:
      "Processing time depends on the certifying authority, document verification and applicant authentication. Contact us for current processing information.",
  },
  {
    question: "Does PRINTEDA provide DSC installation support?",
    answer:
      "Yes. We can assist with the applicable USB token setup and installation process, subject to your certificate and device requirements.",
  },
];

const applications = [
  {
    icon: FileCheck,
    title: "Income Tax",
    description: "Digital signing for applicable Income Tax filings.",
  },
  {
    icon: Building2,
    title: "GST & MCA",
    description: "Digital authentication for relevant business filings.",
  },
  {
    icon: BriefcaseBusiness,
    title: "e-Tendering",
    description: "Digital signatures for eligible tender participation.",
  },
  {
    icon: FileText,
    title: "DGFT",
    description: "Digital signing for applicable foreign trade processes.",
  },
];

const steps = [
  {
    number: "01",
    title: "Contact PRINTEDA",
    description:
      "Tell us your requirement and the purpose for which you need a DSC.",
  },
  {
    number: "02",
    title: "Document Assistance",
    description:
      "We guide you regarding the documents and information required for your application.",
  },
  {
    number: "03",
    title: "Verification",
    description:
      "Complete the identity verification and authentication required by the certifying authority.",
  },
  {
    number: "04",
    title: "Certificate & Setup",
    description:
      "After issuance, get assistance with the applicable certificate and USB token setup.",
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
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

export default function DSCPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Class 3 Digital Signature Certificate Assistance",
    serviceType: "Digital Signature Certificate (DSC) Services",
    description:
      "Assistance with Class 3 Digital Signature Certificate applications, documentation and token installation in Bulandshahr, Uttar Pradesh.",
    url: `${SITE_URL}/services/dsc`,
    areaServed: {
      "@type": "City",
      name: "Bulandshahr",
    },
    provider: {
      "@type": "Organization",
      name: "PRINTEDA",
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Brahmaputra Complex, DM Road, Kala Aam",
        addressLocality: "Bulandshahr",
        addressRegion: "Uttar Pradesh",
        postalCode: "203001",
        addressCountry: "IN",
      },
    },
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-6 pb-24 pt-32 text-white md:pb-32 md:pt-40">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide text-blue-100">
              <ShieldCheck size={16} />
              DIGITAL SIGNATURE SERVICES · BULANDSHAHR
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
              Class 3 Digital Signature Certificate in{" "}
              <span className="text-blue-300">Bulandshahr</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Looking for a DSC for e-Tendering, GST, Income Tax or business
              filings? Get application guidance, documentation assistance and
              token installation support from PRINTEDA.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-blue-900 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Apply for DSC <ArrowRight size={18} />
              </a>

              <a
                href="tel:+919719847661"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-4 font-bold text-white transition hover:bg-white/20"
              >
                <Phone size={18} /> Call for Details
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} /> Application Assistance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} /> Token Support
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} /> Local Service
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl md:p-9">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-700">
                <ShieldCheck size={38} />
              </div>

              <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">
                PRINTEDA · Digital Services
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Your DSC Application Starts Here
              </h2>

              <p className="mt-4 leading-7 text-blue-100">
                Get help understanding your certificate requirements,
                documents, verification and installation process.
              </p>

              <div className="mt-7 space-y-4 border-t border-white/20 pt-6">
                {[
                  "Class 3 DSC application guidance",
                  "Document requirement assistance",
                  "USB token installation support",
                  "Local assistance in Bulandshahr",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-green-300"
                    />
                    <span className="text-sm font-medium text-white">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="px-6 py-24">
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
                  className="rounded-3xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                    <Icon size={27} />
                  </div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY PRINTEDA */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">
              Why PRINTEDA
            </p>

            <h2 className="text-3xl font-black leading-tight md:text-4xl">
              DSC Assistance Backed by Local Business Experience
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              PRINTEDA, powered by Anwar Computer since 2009, provides
              printing and digital services to individuals and businesses.
              We help customers understand the DSC application process and
              get the support they need.
            </p>

            <div className="mt-8 space-y-5">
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
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <BadgeCheck size={21} />
                  </div>
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl md:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <FileText size={28} />
            </div>

            <h3 className="text-2xl font-black">Documents Required</h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              The exact documents depend on your applicant category and
              certificate requirements. Commonly requested information
              includes:
            </p>

            <ul className="mt-7 space-y-4">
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
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-green-600"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-7 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-800">
              Contact us before applying to confirm the exact document
              requirements for your DSC.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Confirm Documents <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Simple Process"
            title="How to Apply for a DSC Through PRINTEDA"
            description="Get guidance through the application journey, from understanding your requirement to certificate setup."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-slate-100 p-7"
              >
                <p className="text-4xl font-black text-blue-100">
                  {step.number}
                </p>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL CONTACT */}
      <section className="bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-300">
              Visit PRINTEDA
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              Need a DSC in Bulandshahr?
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-slate-300">
              Get in touch with our team for DSC application guidance and
              digital signature support.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <div className="flex gap-4">
              <MapPin className="shrink-0 text-blue-300" size={24} />
              <div>
                <h3 className="font-bold">Our Office</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  PRINTEDA (Anwar Computer)
                  <br />
                  Brahmaputra Complex, DM Road, Kala Aam
                  <br />
                  Bulandshahr, Uttar Pradesh – 203001
                </p>
              </div>
            </div>

            <div className="mt-7 flex gap-4">
              <Phone className="shrink-0 text-blue-300" size={22} />
              <div>
                <h3 className="font-bold">DSC Enquiries</h3>
                <a
                  href="tel:+919719847661"
                  className="mt-2 block text-sm text-slate-300 hover:text-white"
                >
                  +91 97198 47661
                </a>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=PRINTEDA%2C+Brahmaputra+Complex%2C+DM+Road%2C+Kala+Aam%2C+Bulandshahr%2C+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Get Directions <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="DSC Questions Answered"
            description="Find answers to common questions about Digital Signature Certificates and the application process."
          />

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">
                  <span>{faq.question}</span>
                  <HelpCircle
                    size={20}
                    className="shrink-0 text-blue-600 transition group-open:rotate-12"
                  />
                </summary>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-7 py-14 text-center text-white shadow-2xl md:px-14">
          <Clock size={35} className="mx-auto mb-5 text-blue-200" />

          <h2 className="text-3xl font-black md:text-4xl">
            Ready to Apply for Your DSC?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            Contact PRINTEDA for application assistance, current pricing
            and document requirements.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-blue-800 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Apply on WhatsApp <ArrowRight size={18} />
          </a>

          <p className="mt-5 text-sm text-blue-200">
            DSC Enquiry: +91 97198 47661
          </p>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="border-t border-slate-100 px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <div>
            <p className="font-bold text-slate-900">
              Explore more PRINTEDA services
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Printing and digital solutions for your business.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 font-bold text-blue-600 hover:text-blue-800"
          >
            Explore PRINTEDA <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
