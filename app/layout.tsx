import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { LocaleProvider } from "@/i18n/provider";
import { AmbientBackground } from "@/components/ambient-background";
import type { Locale } from "@/i18n/messages";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Echo — A quieter AI space that remembers you",
  description:
    "Echo is a private AI space that remembers the people and moments that matter, untangles your thoughts, and reflects them back — gently and clearly.",
};

export const viewport: Viewport = {
  // viewport-fit=cover lets the translucent header sit under a PWA status bar;
  // the header itself pads for the safe area.
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f6f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Resolve the locale on the server from the cookie so the very first paint
  // is already in the right language. Anything that isn't "en" falls back to
  // Chinese, which is the default for visitors with no saved preference.
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get("locale")?.value === "en" ? "en" : "zh";

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LocaleProvider initialLocale={locale}>
            <AmbientBackground />
            {children}
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
