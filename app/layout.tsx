import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Toaster } from "react-hot-toast";
import { ClerkConditionalProvider } from "@/components/shared/ClerkConditionalProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ArtificAI — AI Image Generation Studio",
    template: "%s | ArtificAI",
  },
  description:
    "Transform your ideas into stunning AI artwork instantly. Generate high-quality images from simple text prompts using advanced AI models.",
  keywords: [
    "AI image generation",
    "text to image",
    "AI art",
    "image generator",
    "artificial intelligence",
    "digital art",
    "Midjourney alternative",
  ],
  authors: [{ name: "ArtificAI" }],
  creator: "ArtificAI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL,
    title: "ArtificAI — AI Image Generation Studio",
    description: "Transform your ideas into stunning AI artwork instantly.",
    siteName: "ArtificAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "ArtificAI — AI Image Generation Studio",
    description: "Transform your ideas into stunning AI artwork instantly.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkConditionalProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${inter.variable} ${outfit.variable} font-sans antialiased`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange={false}
          >
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "hsl(240, 10%, 10%)",
                  color: "hsl(0, 0%, 98%)",
                  border: "1px solid hsl(240, 10%, 18%)",
                  borderRadius: "12px",
                  fontSize: "14px",
                  padding: "12px 16px",
                },
                success: {
                  iconTheme: {
                    primary: "hsl(270, 80%, 60%)",
                    secondary: "hsl(0, 0%, 98%)",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "hsl(0, 72%, 51%)",
                    secondary: "hsl(0, 0%, 98%)",
                  },
                },
              }}
            />
          </ThemeProvider>
        </body>
      </html>
    </ClerkConditionalProvider>
  );
}
