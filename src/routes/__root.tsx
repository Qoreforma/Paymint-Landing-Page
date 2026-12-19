import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { trackMetaPageView } from "../lib/analytics";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-background px-4 py-16 text-center">
      <div className="max-w-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-2xl font-bold text-brand-deep mb-4 shadow-sm">
          404
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          The page you're looking for doesn't exist or may have been moved. Try one of our most popular services below:
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs">
          <Link
            to="/services/data"
            className="rounded-full border border-border bg-card px-3.5 py-1.5 font-medium transition hover:border-brand hover:text-brand-deep"
          >
            Cheap Data
          </Link>
          <Link
            to="/services/airtime"
            className="rounded-full border border-border bg-card px-3.5 py-1.5 font-medium transition hover:border-brand hover:text-brand-deep"
          >
            Airtime Top-Up
          </Link>
          <Link
            to="/services/electricity"
            className="rounded-full border border-border bg-card px-3.5 py-1.5 font-medium transition hover:border-brand hover:text-brand-deep"
          >
            Prepaid Electricity
          </Link>
          <Link
            to="/services/cable-tv"
            className="rounded-full border border-border bg-card px-3.5 py-1.5 font-medium transition hover:border-brand hover:text-brand-deep"
          >
            Cable TV
          </Link>
          <Link
            to="/blog"
            className="rounded-full border border-border bg-card px-3.5 py-1.5 font-medium transition hover:border-brand hover:text-brand-deep"
          >
            Guides & Blog
          </Link>
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
          >
            ← Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: any; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5" },
      { title: "PayMint — Fund your wallet. Pay every bill. Instantly." },
      {
        name: "description",
        content:
          "PayMint is Nigeria's mobile-first wallet for airtime, cheap data bundles, electricity tokens, and cable TV. Fund via instant virtual accounts.",
      },
      {
        name: "keywords",
        content:
          "PayMint, buy data online, cheap data bundle nigeria, airtime recharge, electricity token, dstv subscription, gotv, startimes, virtual account nigeria, fintech nigeria, pay bills whatsapp",
      },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        name: "googlebot",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "author", content: "PayMint" },
      { name: "publisher", content: "PayMint" },
      { name: "application-name", content: "PayMint" },
      { name: "apple-mobile-web-app-title", content: "PayMint" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "theme-color", content: "#00C37B" },
      { property: "og:site_name", content: "PayMint" },
      { property: "og:title", content: "PayMint — Fund your wallet. Pay every bill. Instantly." },
      {
        property: "og:description",
        content:
          "One wallet for airtime, cheap data, electricity, and cable TV. Fund via instant virtual account and pay in seconds.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.paymint.com.ng" },
      { property: "og:locale", content: "en_NG" },
      { property: "og:image", content: "https://www.paymint.com.ng/logo.png" },
      { property: "og:image:alt", content: "PayMint — Fund your wallet. Pay every bill." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "PayMint — Fund your wallet. Pay every bill." },
      {
        name: "twitter:description",
        content:
          "One wallet for airtime, data, electricity, and cable TV. Pay from the mobile app or web.",
      },
      { name: "twitter:image", content: "https://www.paymint.com.ng/logo.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.jpeg", type: "image/jpeg" },
      { rel: "apple-touch-icon", href: "/favicon.jpeg" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.paymint.com.ng/#organization",
        name: "PayMint",
        url: "https://www.paymint.com.ng",
        logo: "https://www.paymint.com.ng/logo.png",
        sameAs: [
          "https://play.google.com/store/apps/details?id=com.paymint.app",
          "https://apps.apple.com/us/app/paymint/id6801909031",
          "https://app.paymint.com.ng",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          email: "paymint485@gmail.com",
          contactType: "customer support",
          areaServed: "NG",
          availableLanguage: ["en"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://www.paymint.com.ng/#website",
        name: "PayMint",
        url: "https://www.paymint.com.ng",
        publisher: {
          "@id": "https://www.paymint.com.ng/#organization",
        },
        description:
          "Smart wallet for instant airtime, data bundles, electricity tokens, and cable TV in Nigeria.",
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.paymint.com.ng/#app",
        name: "PayMint",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Android, iOS, Web",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "NGN",
        },
        installUrl: "https://play.google.com/store/apps/details?id=com.paymint.app",
        downloadUrl: "https://apps.apple.com/us/app/paymint/id6801909031",
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {gaId ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}');
                `,
              }}
            />
          </>
        ) : null}
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1027253297709501');fbq('track','PageView');`,
          }}
        />
      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1027253297709501&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";
import { Toaster } from "../components/ui/sonner";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const locationHref = useRouterState({ select: (s) => s.location.href });
  const lastTrackedHrefRef = useRef<string | null>(null);

  useEffect(() => {
    if (lastTrackedHrefRef.current === null) {
      lastTrackedHrefRef.current = locationHref;
      return;
    }
    if (lastTrackedHrefRef.current === locationHref) {
      return;
    }
    lastTrackedHrefRef.current = locationHref;
    trackMetaPageView();
  }, [locationHref]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Nav />
        <main className="flex-1">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        <Footer />
        <Toaster richColors position="top-right" />
      </div>
    </QueryClientProvider>
  );
}
