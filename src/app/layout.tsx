import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

/**
 * Two typefaces, no more. A high-contrast didone carries every display line and a
 * tight grotesque carries every piece of data, coordinate and caption. The tension
 * between the two is most of the art direction.
 */
const display = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WILD ALTITUDE — Expeditions into untouched country",
  description:
    "A scroll-driven film through nine environments: mountain, cloud, glacier, waterfall, forest, wildlife, river and summit.",
  openGraph: {
    title: "WILD ALTITUDE",
    description: "Where the air gets thin, everything else disappears.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1315",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The inline script below stamps the root element before paint, which the server
    // cannot know about, so hydration differences on <html> are expected here.
    <html
      lang="en"
      className={`${display.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks the document before paint so pre-animation states never flash
            for users with JavaScript, and never hide content for users without. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js-ready')`,
          }}
        />
      </head>
      <body className="grain bg-ink text-paper antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
