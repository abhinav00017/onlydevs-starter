import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SITE } from "@/lib/site";
import "./globals.css";

/*
 * FONTS. New project: pick the faces from the client's context (.claude/skills/site-design/fonts.md).
 * Four slots exist as plumbing; use only the ones the concept needs. One face can be enough.
 *   --font-sans-face     body text (Tailwind `font-sans`)
 *   --font-display-face  a separate display face, if any (`font-display` utility; falls back to sans)
 *   --font-mono-face     a mono, if any (`font-mono`)
 *   --font-serif-face    a serif, if any (`font-serif`)
 * Add each face's `.variable` to the <html> className below.
 * The starter loads one neutral placeholder face.
 */
const sans = Geist({ variable: "--font-sans-face", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.tagline,
  applicationName: SITE.name,
  openGraph: { type: "website", siteName: SITE.name, url: "/" },
  twitter: { card: "summary" },
};

// New project: the client's background colour (the browser bar on phones).
export const viewport: Viewport = { themeColor: "#fafafa" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} antialiased`}>
      <body className="font-sans">
        {/* Without JavaScript: no intro, and every reveal shown at rest instead of left hidden. */}
        <noscript>
          <style>{"[data-intro]{display:none!important}[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a href="#main" className="sr-only z-[90] rounded bg-paper px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
