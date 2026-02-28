import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ESP32 Interactive Learning Platform",
  description: "Beginner-friendly ESP32 and Arduino lessons with simulator support"
};

export default function RootLayout({
  children
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <footer className="border-t border-text/10 bg-bg py-4">
          <div className="container text-center text-sm text-text/70">
            Copyright by basislab.net | Powered by @mechatronicslab.net
          </div>
        </footer>
        <SpeedInsights />
      </body>
    </html>
  );
}
