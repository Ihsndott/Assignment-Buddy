import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { HOME_TITLE, HOME_DESCRIPTION, pageMetadata, siteUrl } from "@/lib/seo.mjs";
import "./globals.css";

export const metadata = {
  ...pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION }),
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  applicationName: "Assignment Buddy",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-700 antialiased font-inter">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
