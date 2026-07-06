import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Syne } from "next/font/google";
import { ExperienceProvider } from "@/components/experience/experience-provider";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "NexFlow | Engineering Intelligent Software",
  description:
    "NexFlow engineers AI products, enterprise software, and digital experiences that move businesses into the future.",
  metadataBase: new URL("https://nexflow.dev"),
  openGraph: {
    title: "NexFlow | Engineering Intelligent Software",
    description: "A billion-dollar AI company experience. Built for the future.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#faf8f5",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${ibmMono.variable}`} suppressHydrationWarning>
      <body className="font-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-full focus:bg-cyan focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to main content
        </a>
        <ExperienceProvider>{children}</ExperienceProvider>
      </body>
    </html>
  );
}
