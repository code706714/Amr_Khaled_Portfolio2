import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amr Khaled — Flutter Developer",
  description:
    "Mid-level Flutter developer building cross-platform mobile applications. Skilled in Clean Architecture, Cubit/BLoC, REST API integration, Firebase, and CI/CD.",
  openGraph: {
    title: "Amr Khaled — Flutter Developer",
    description:
      "Mid-level Flutter developer building cross-platform mobile applications with Clean Architecture, BLoC/Cubit, Firebase, and CI/CD.",
    type: "website",
    locale: "en_US",
    siteName: "Amr Khaled Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amr Khaled — Flutter Developer",
    description:
      "Mid-level Flutter developer building cross-platform mobile applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="bg-[#0D0D0D] text-[#D1CEC8] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
