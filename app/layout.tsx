import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import Providers from "@/components/providers";
import { createMetadata } from "@/lib/metadata";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@/components/analytics";
import { WebVitals } from "@/components/web-vitals";
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = createMetadata({
  title: "showcase",
  description: "A modern landing page",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            {children}
          </ThemeProvider>
          <Analytics />
          <WebVitals />
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}
