import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./utilities.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Futiana | Tecnología para la gastronomía",
  description:
    "Diseño, desarrollo de software y automatización para negocios gastronómicos.",
  openGraph: {
    title: "Futiana | Tecnología para la gastronomía",
    description:
      "Diseño, desarrollo de software y automatización para negocios gastronómicos.",
    siteName: "Futiana",
    locale: "es_PE",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
