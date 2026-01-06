import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { clsx } from "clsx";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lokesh P | Sr. UI/UX Engineer",
  description: "Senior UI/UX Engineer with 11+ years of experience delivering enterprise web and mobile experiences across healthcare, insurance, retail, and finance.",
  openGraph: {
    title: "Lokesh P | Sr. UI/UX Engineer",
    description: "Senior UI/UX Engineer bridging UX design and modern front-end engineering.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-pt-20" suppressHydrationWarning>
      <body
        className={clsx(
          inter.variable,
          "font-sans min-h-screen flex flex-col antialiased"
        )}
      >
        {children}
      </body>
    </html>
  );
}
