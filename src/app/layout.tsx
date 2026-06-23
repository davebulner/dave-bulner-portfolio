import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "Dave Bulner | Full-Stack Engineer",
    template: "%s | Dave Bulner",
  },
  description: "Dave Bulner is a Full-Stack Engineer specializing in high-concurrency web systems, scalable backend infrastructure, and enterprise-grade applications.",
  keywords: [
    "Dave Bulner",
    "Full-Stack Engineer",
    "Software Engineer",
    "Backend Developer",
    "React",
    "Next.js",
    "Laravel",
    "TypeScript",
    "Microservices",
    "System Architecture",
    "Portfolio"
  ],
  authors: [{ name: "Dave Bulner", url: "https://github.com/davebulner" }],
  creator: "Dave Bulner",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Dave Bulner | Full-Stack Engineer",
    description: "Full-Stack Engineer specializing in high-concurrency web systems, scalable backend infrastructure, and enterprise-grade applications.",
    siteName: "Dave Bulner Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dave Bulner | Full-Stack Engineer",
    description: "Full-Stack Engineer specializing in high-concurrency web systems, scalable backend infrastructure, and enterprise-grade applications.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground flex flex-col selection:bg-white selection:text-black`}>
        {children}
      </body>
    </html>
  );
}
