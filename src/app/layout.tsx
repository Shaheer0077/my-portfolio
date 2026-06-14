import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shaheer Afzaal | Premium Full Stack MERN Developer Portfolio",
  description: "Explore the professional portfolio of Shaheer Afzaal, a skilled Full Stack MERN Developer specializing in high-performance React/Next.js frontends and secure Node.js APIs.",
  keywords: ["MERN Developer", "Full Stack Developer", "Next.js", "TypeScript", "React Developer", "Node.js", "Express.js", "MongoDB", "Shaheer Afzaal Portfolio"],
  authors: [{ name: "Shaheer Afzaal" }],
  creator: "Shaheer Afzaal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shaheer-Afzaal.dev",
    title: "Shaheer Afzaal | Premium Full Stack MERN Developer Portfolio",
    description: "Explore the professional portfolio of Shaheer Afzaal, featuring clean glassmorphism design, custom animations, and interactive web projects.",
    siteName: "Shaheer Afzaal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaheer Afzaal | Premium Full Stack MERN Developer Portfolio",
    description: "Full Stack MERN Developer portfolio of Shaheer Afzaal built with Next.js, Tailwind CSS, and Framer Motion.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#061319",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} bg-[#061319] scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full bg-background-dark text-text-main flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
