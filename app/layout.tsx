import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Aba. Creation should enable more creation.";
const description = "Aba is a technology and AI research company. Our mission: to build intelligent systems that expand the possibilities of creation.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Aba" },
  description,
  metadataBase: new URL("https://abaxvi.com"),
  openGraph: { type: "website", siteName: "Aba", title, description: "To build intelligent systems that expand the possibilities of creation.", url: "https://abaxvi.com/", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aba. Creation should enable more creation." }] },
  twitter: { card: "summary_large_image", title, description: "To build intelligent systems that expand the possibilities of creation.", images: ["/og.png"] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};
export const viewport: Viewport = { themeColor: "#d5d8de", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/inter-opsz-wght.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
