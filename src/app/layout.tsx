import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-66fff027.vercel.app"),
  title: "ChatPT Atlas",
  description:
    "Discover curated prompt techniques, tooling, and workflows to navigate the generative AI landscape.",
  openGraph: {
    title: "ChatPT Atlas",
    description:
      "Discover curated prompt techniques, tooling, and workflows to navigate the generative AI landscape.",
    url: "https://agentic-66fff027.vercel.app",
    siteName: "ChatPT Atlas"
  },
  twitter: {
    card: "summary_large_image",
    title: "ChatPT Atlas",
    description:
      "Discover curated prompt techniques, tooling, and workflows to navigate the generative AI landscape."
  }
};

type RootLayoutProps = Readonly<{ children: React.ReactNode }>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
