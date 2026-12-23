
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";

import WhatsAppButton from "@/components/WhatsAppButton";
import FloatingCallButton from "@/components/FloatingCallButton";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://printeda.in"),

  // Favicon configuration
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    apple: "/favicon.png",
  },

  title: {
    default: "Printing & Digital Solutions in Bulandshahr",
    template: "%s | PRINTEDA",
  },

  description:
    "PRINTEDA offers professional printing, Class 3 DSC assistance, website development, e-commerce websites, billing software and digital business solutions in Bulandshahr. Powered by Anwar Computer since 2009.",

  keywords: [
    "PRINTEDA",
    "Printing services in Bulandshahr",
    "Digital solutions in Bulandshahr",
    "Class 3 DSC in Bulandshahr",
    "Flex banner printing Bulandshahr",
    "Website development Bulandshahr",
    "Billing software Bulandshahr",
    "Google Business Profile services",
    "E-commerce website development",
    "Anwar Computer",
  ],

  openGraph: {
    title: "PRINTEDA | Printing & Digital Solutions",
    description:
      "Printing, digital signatures, website development and business software solutions in Bulandshahr. Powered by Anwar Computer since 2009.",
    url: "https://printeda.in",
    siteName: "PRINTEDA",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PRINTEDA - Printing and Digital Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "PRINTEDA | Printing & Digital Solutions",
    description:
      "Printing and digital business solutions in Bulandshahr.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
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
