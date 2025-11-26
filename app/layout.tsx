import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BlackMonkey STEM Education | Innovative Learning for Future Innovators",
  description: "Discover cutting-edge STEM education through hands-on courses in robotics, IoT, and advanced technology. Join BlackMonkey's innovative learning journey.",
  keywords: "STEM education, robotics, IoT, coding, engineering, technology courses, hands-on learning",
  authors: [{ name: "BlackMonkey" }],
  openGraph: {
    title: "BlackMonkey STEM Education",
    description: "Innovative STEM education for future innovators",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
