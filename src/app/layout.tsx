import { AppShell } from "@/components/layout/AppShell";
import { Toaster } from "@/components/ui/sonner";
import { LOGO_MAIN_COLOR } from "@/constants/constants";
import { AuthProvider } from "@/context/AuthContext";
import { QueryProvider } from "@/context/QueryProvider";
import { ThemeProvider } from "@/context/ThemeProvider";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";

// Self-hosted (OFL-licensed) in place of next/font/google, which needs a
// live fetch to fonts.googleapis.com at build time that this environment
// cannot make. Same family, weights and rendering as before.
const inter = localFont({
  variable: "--font-inter",
  src: [
    { path: "../assets/fonts/inter/Inter-Regular.otf", weight: "400", style: "normal" },
    { path: "../assets/fonts/inter/Inter-Medium.otf", weight: "500", style: "normal" },
    { path: "../assets/fonts/inter/Inter-SemiBold.otf", weight: "600", style: "normal" },
    { path: "../assets/fonts/inter/Inter-Bold.otf", weight: "700", style: "normal" },
  ],
});

const roboto = localFont({
  variable: "--font-roboto",
  src: [{ path: "../assets/fonts/roboto/Roboto-Variable.ttf", weight: "100 900", style: "normal" }],
});

export const metadata: Metadata = {
  title: "NoteOverflow - Past Papers & Study Desk",
  description:
    "Browse Cambridge and Edexcel past papers by topic, annotate question papers and mark schemes side by side, and track your study progress.",
  openGraph: {
    title: "NoteOverflow - Past Papers & Study Desk",
    description:
      "Browse Cambridge and Edexcel past papers by topic, annotate question papers and mark schemes side by side, and track your study progress.",
    url: "https://noteoverflow.com/",
    siteName: "NoteOverflow",
    images: [
      {
        url: "/assets/thumbnail.webp",
        width: 1200,
        height: 627,
        alt: "NoteOverflow - Past Papers & Study Desk",
        type: "image/webp",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    creator: "Mr. Cao Cu Chinh",
    site: "@noteoverflow",
    images: [
      {
        url: "/assets/thumbnail.webp",
        alt: "NoteOverflow - Past Papers & Study Desk",
      },
    ],
  },
  metadataBase: new URL("https://noteoverflow.com"),
  alternates: {
    canonical: "https://noteoverflow.com/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17511343513"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17511343513');
          `}
        </Script>

        <meta
          content="Browse Cambridge and Edexcel past papers by topic, annotate question papers and mark schemes side by side, and track your study progress."
          name="description"
        />
        <meta name="image" content="/assets/thumbnail.webp" />
        <meta name="author" content="Mr. Cao Cu Chinh" />
        <meta name="theme-color" content={LOGO_MAIN_COLOR} />
        <meta name="og:image" content="/assets/thumbnail.webp" />
        <meta name="og:title" content="NoteOverflow - Past Papers & Study Desk" />
        <meta
          name="og:description"
          content="Browse Cambridge and Edexcel past papers by topic, annotate question papers and mark schemes side by side, and track your study progress."
        />
        <meta name="og:url" content="https://noteoverflow.com/" />
        <meta name="og:type" content="website" />
        <meta name="og:locale" content="en_US" />
        <meta name="og:site_name" content="NoteOverflow" />
        <meta name="og:image:width" content="1200" />
        <meta name="og:image:height" content="627" />
        <meta property="article:author" content="Mr. Cao Cu Chinh" />
        <meta property="article:publisher" content="Mr. Cao Cu Chinh" />
        <meta name="twitter:image:alt" content="NoteOverflow - Past Papers & Study Desk" />
        <meta property="og:image:alt" content="NoteOverflow - Past Papers & Study Desk" />
        <link href="/assets/favicon.ico" rel="icon" />
        <link rel="apple-touch-icon" href="/assets/favicon.ico" />
        <link rel="canonical" href="https://noteoverflow.com/" />
      </head>

      <QueryProvider>
        <AuthProvider>
          <body className={`${inter.variable} ${roboto.variable} font-inter antialiased`}>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              disableTransitionOnChange
              enableSystem={false}
            >
              <NextTopLoader color={LOGO_MAIN_COLOR} zIndex={99_999_999} />
              <AppShell />
              {children}
            </ThemeProvider>

            <Toaster />
          </body>
        </AuthProvider>
      </QueryProvider>
    </html>
  );
}
