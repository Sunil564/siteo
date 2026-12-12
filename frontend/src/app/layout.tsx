import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree, Mukta, Poppins } from "next/font/google";
import "./globals.css";
import { Preloader } from "@/components/brand/preloader";
import { MotionRoot } from "@/components/motion/motion-root";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { SITE } from "@/lib/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const hindi = Mukta({ subsets: ["devanagari", "latin"], weight: ["400", "600", "700"], variable: "--font-hindi", display: "swap" });
const logo = Poppins({ subsets: ["latin"], weight: ["600"], variable: "--font-logo", display: "swap" });

const description =
  "SITEO is the Seervi community's platform for education, trade, employment and service, across India and worldwide. It grew out of Seervi Business Expo 2026.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "SITEO | Seervi International Trade & Education Organization", template: "%s | SITEO" },
  description,
  openGraph: { title: "SITEO", description, url: SITE.url, siteName: "SITEO", locale: "en_IN", type: "website", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title: "SITEO", description, images: ["/og.jpg"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

// Hide reveal targets before first paint, only when motion is allowed.
// Also set <html lang> for Hindi pages before paint, so the Devanagari font applies at once.
const motionScript = `try{var d=document.documentElement;if(/^\\/hi(\\/|$)/.test(location.pathname))d.lang='hi';if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('js-motion')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${hindi.variable} ${logo.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content / सामग्री पर जाएँ</a>
        <Preloader />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MotionRoot />
      </body>
    </html>
  );
}
