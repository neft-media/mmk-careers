import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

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

export const metadata: Metadata = {
  title:
    "Первая смена: как молодые электромонтеры начинают карьеру в нефтяной отрасли",
  description:
    "Выпускники Муравленковского колледжа рассказывают, как начинают работу электромонтерами в «Газпромнефть Энергосистемы» и чему учатся у наставников на Ямале.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${gpn.variable} ${gpnCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-gpn text-black pb-25">{children}</body>
    </html>
  );
}
