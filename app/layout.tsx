import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans_Arabic, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navigation } from "@/components/Navigation";
import { siteConfig } from "@/data/config";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "Mostafa Khalile — Flutter Engineer, Alexandria",
  description:
    "Flutter products for schools, real estate, food ordering, and service booking. Clean Architecture, flavors, CI/CD, and payments. Alexandria, Egypt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${fraunces.variable} ${outfit.variable} ${arabic.variable}`}
    >
      <body className="bg-bg font-body text-fg antialiased">
        {siteConfig.googleAnalyticsId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.googleAnalyticsId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  window.gtag = gtag;
                  gtag('js', new Date());
                  gtag('config', '${siteConfig.googleAnalyticsId}', {
                    page_path: window.location.pathname,
                    debug_mode: ${process.env.NODE_ENV === "development" ? "true" : "false"}
                  });

                  if (${process.env.NODE_ENV === "development"}) {
                    console.log('[GA] Google Analytics initialized with ID: ${siteConfig.googleAnalyticsId}');
                    console.log('[GA] You can test events in the browser console using: window.gtag("event", "test_event", {test: true})');
                  }
                `,
              }}
            />
          </>
        )}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme') || 'dark';
                document.documentElement.classList.toggle('dark', theme === 'dark');
              })();
            `,
          }}
        />
        <div className="grain" aria-hidden="true" />
        <ThemeProvider>
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
