
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";

import WhatsAppButton from "@/components/WhatsAppButton";
import FloatingCallButton from "@/components/FloatingCallButton";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://printeda.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  applicationName: "PRINTEDA",

  title: {
    default:
      "Printing Shop & Class 3 DSC Services in Bulandshahr | PRINTEDA",
    template: "%s | PRINTEDA",
  },

  description:
    "PRINTEDA (Anwar Computer) provides printing services, flex banners, visiting cards, Class 3 DSC assistance, website development and billing software in Bulandshahr, Uttar Pradesh. Trusted since 2009.",

  keywords: [
    "PRINTEDA",
    "Anwar Computer",
    "printing shop in Bulandshahr",
    "printing services in Bulandshahr",
    "best printing shop in Bulandshahr",
    "flex banner printing Bulandshahr",
    "visiting card printing Bulandshahr",
    "digital printing Bulandshahr",
    "Class 3 DSC in Bulandshahr",
    "Class 3 Digital Signature Certificate Bulandshahr",
    "DSC provider in Bulandshahr",
    "digital signature services",
    "website development Bulandshahr",
    "e-commerce website development",
    "billing software Bulandshahr",
    "Google Business Profile services",
  ],

  authors: [
    {
      name: "PRINTEDA",
      url: siteUrl,
    },
  ],

  creator: "PRINTEDA",
  publisher: "PRINTEDA",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "PRINTEDA",
    title:
      "PRINTEDA | Printing Shop & Digital Solutions in Bulandshahr",
    description:
      "Explore professional printing, Class 3 DSC assistance, website development, e-commerce and billing software services in Bulandshahr. Powered by Anwar Computer since 2009.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PRINTEDA - Printing and Digital Solutions in Bulandshahr",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "PRINTEDA | Printing & Digital Solutions in Bulandshahr",
    description:
      "Printing services, Class 3 DSC assistance, website development and business software solutions in Bulandshahr.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  verification: {
    google: "f4675ceb6ffd382f",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en-IN">
        <body className={`${inter.className} min-h-full flex flex-col`}>
          <div className="flex-1 pb-20">{children}</div>

          <FloatingCallButton />
          <WhatsAppButton />
        </body>
      </html>
    </ClerkProvider>
  );
}
