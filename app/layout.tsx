import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/app/shared/providers/SmoothScroll";

const gpn = localFont({
  src: [
    {
      path: "./fonts/GPN_DIN-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/GPN_DIN-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-gpn-family",
  display: "swap",
});

const gpnCondensed = localFont({
  src: "./fonts/GPN_DIN_Condensed-Bold.woff2",
  weight: "700",
  variable: "--font-gpn-condensed-family",
  display: "swap",
});

const title = "Как молодые электромонтеры начинают карьеру в нефтяной отрасли";
const description =
  "Электромонтеры из Муравленко рассказывают, как Муравленковский колледж и «Газпромнефть Энергосистемы» помогают освоить профессию и начать работу на Ямале.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "NEFT",
    locale: "ru_RU",
    type: "article",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${gpn.variable} ${gpnCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-gpn text-black">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
