import React, { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { trackAppDownload, trackWebAppClick } from "@/lib/analytics";
import {
  Smartphone,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Lock,
  Globe,
  QrCode,
  Star,
  ArrowRight,
  Shield,
  Layers,
  Radio,
} from "lucide-react";

const PLAY_STORE_BASE = "https://play.google.com/store/apps/details?id=com.paymint.app";
const APP_STORE_URL = "https://apps.apple.com/us/app/paymint/id6801909031";
const WEB_APP_URL = "https://app.paymint.com.ng";

export const Route = createFileRoute("/download")({
  validateSearch: (search: Record<string, unknown>) => ({
    store: search.store ? String(search.store) : undefined,
    auto: search.auto ? String(search.auto) : undefined,
    utm_source: search.utm_source ? String(search.utm_source) : undefined,
    utm_medium: search.utm_medium ? String(search.utm_medium) : undefined,
    utm_campaign: search.utm_campaign ? String(search.utm_campaign) : undefined,
    utm_content: search.utm_content ? String(search.utm_content) : undefined,
    utm_term: search.utm_term ? String(search.utm_term) : undefined,
    ref: search.ref ? String(search.ref) : undefined,
    code: search.code ? String(search.code) : undefined,
    src: search.src ? String(search.src) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Download PayMint App — Fast Payments, Cheap Data & Virtual Accounts" },
      {
        name: "description",
        content:
          "Download the official PayMint app for Android and iOS. Fund your wallet instantly, buy discounted data bundles, pay electricity bills, and trade crypto in Nigeria.",
      },
      { property: "og:title", content: "Download PayMint — iOS & Android Mobile App" },
      {
        property: "og:description",
        content:
          "Get the PayMint app on Google Play or Apple App Store. Instant virtual account funding, cheap data bundles, and zero fee transfers.",
      },
      { property: "og:url", content: "https://www.paymint.com.ng/download" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.paymint.com.ng/logo.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Download PayMint App" },
      {
        name: "twitter:description",
        content:
          "Smart wallet for instant airtime, cheap data, and utility bills in Nigeria.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.paymint.com.ng/download" }],
  }),
  component: DownloadPage,
});

function detectClientPlatform(): "android" | "ios" | "desktop" {
  if (typeof window === "undefined") return "desktop";

  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  const maxTouch = navigator.maxTouchPoints || 0;
  const isCoarsePointer =
    typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
  const smallScreen = Math.min(window.screen.width, window.screen.height) <= 1024;

  // 1. Explicit mobile User-Agents
  if (/android/i.test(ua)) return "android";
  if (/iPad|iPhone|iPod/i.test(ua)) return "ios";

  // 2. iOS Desktop Site Mode: Safari / Chrome on iOS reports "MacIntel" with touch points
  if (platform === "MacIntel" && maxTouch > 1) {
    return "ios";
  }

  // 3. Android Desktop Site Mode:
  // Chrome on Android in "Desktop site" mode spoofing X11/Linux, but with touchscreen & mobile screen
  const isTouchMobile = (maxTouch > 1 || isCoarsePointer) && smallScreen;
  if (isTouchMobile) {
    const navUA = navigator as Navigator & {
      userAgentData?: { platform?: string };
    };
    const uaDataPlatform = (navUA.userAgentData?.platform || "").toLowerCase();
    if (uaDataPlatform === "android") {
      return "android";
    }

    if (/linux/i.test(platform) || /x11|linux/i.test(ua)) {
      return "android";
    }

    if (platform !== "MacIntel" && !/macintosh|mac os x/i.test(ua)) {
      return "android";
    }
  }

  return "desktop";
}

function DownloadPage() {
  const search = Route.useSearch();
  const [platform, setPlatform] = useState<"android" | "ios" | "desktop">("desktop");
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Build target Play Store link preserving UTM & referrer
  const playStoreUrl = React.useMemo(() => {
    const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src"];
    const utmParts: string[] = [];
    for (const key of utmKeys) {
      const val = (search as Record<string, string | undefined>)[key];
      if (val) {
        utmParts.push(`${encodeURIComponent(key)}=${encodeURIComponent(val)}`);
      }
    }
    const refCode = search.ref || search.code;
    if (refCode) {
      utmParts.push(`referrer_code=${encodeURIComponent(refCode.trim().toUpperCase())}`);
    }
    if (utmParts.length > 0) {
      return `${PLAY_STORE_BASE}&referrer=${encodeURIComponent(utmParts.join("&"))}`;
    }
    return PLAY_STORE_BASE;
  }, [search]);

  // Client-side detection & SPA / Desktop-mode fallback redirection
  useEffect(() => {
    if (typeof window === "undefined") return;

    const detected = detectClientPlatform();
    setPlatform(detected);

    // If store=1 is specified:
    const shouldRedirect = search.store === "1" || search.store === "true" || search.auto === "1";

    if (shouldRedirect) {
      if (detected === "android") {
        setIsRedirecting(true);
        window.location.href = playStoreUrl;
      } else if (detected === "ios") {
        setIsRedirecting(true);
        window.location.href = APP_STORE_URL;
      }
    }
  }, [search, playStoreUrl]);

  const qrTargetUrl = "https://paymint.com.ng/download?store=1";
  const qrCodeImgSrc = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&format=svg&data=${encodeURIComponent(
    qrTargetUrl,
  )}`;

  return (
    <div className="relative min-h-[85vh] overflow-hidden bg-background">
      {/* Background radial gradient glow */}
      <div className="pointer-events-none absolute inset-0 gradient-brand-radial opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-96 w-96 rounded-full bg-brand-soft/50 blur-3xl" />

      {/* Redirecting Banner if automatic forwarding was triggered */}
      {isRedirecting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md">
          <div className="mx-auto max-w-sm px-6 py-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand shadow-inner animate-pulse">
              <Smartphone className="h-8 w-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Redirecting to App Store...
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Opening the official PayMint app page for your device.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={platform === "android" ? playStoreUrl : APP_STORE_URL}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-brand-deep transition"
              >
                <span>Click here if not redirected</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        {/* Top Hero Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-4 py-1.5 text-xs font-semibold text-brand backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Official Mobile Download &bull; Instant Setup</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            One Wallet. Every Bill. <br className="hidden sm:inline" />
            <span className="text-gradient-brand">In Your Pocket.</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get the official PayMint mobile app for instant airtime, discounted data bundles,
            automated electricity tokens, cable TV, and crypto trading with zero hidden fees.
          </p>

          {/* Social Proof Mini Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-foreground">4.8/5 Rating</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand" />
              <span>Bank-grade 256-bit Security</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-brand" />
              <span>Instant Naira Settlement</span>
            </div>
          </div>
        </div>

        {/* Main Interactive Download Hub */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Store Buttons & Highlights (7 cols) */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            {/* Google Play Card */}
            <div
              className={`relative overflow-hidden rounded-3xl border bg-card p-6 shadow-sm transition-all hover:shadow-md ${
                platform === "android"
                  ? "border-brand ring-2 ring-brand/30 bg-gradient-to-r from-brand/5 to-transparent"
                  : "border-border"
              }`}
            >
              {platform === "android" && (
                <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold text-white shadow">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Detected for your device</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-white shadow-sm">
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden>
                      <path d="M3.6 2.3c-.4.3-.6.8-.6 1.5v16.4c0 .7.2 1.2.6 1.5l9.1-9.6L3.6 2.3zm10.3 10.6l2.5 2.6-11.1 6.3c-.3.2-.6.2-.9.1l9.5-9zm3.6-1.9l3 1.7c.9.5.9 1.4 0 1.9l-3 1.7-2.8-2.7 2.8-2.6zM4.4 1.8c.3-.1.6-.1.9.1l11.1 6.3-2.5 2.6L4.4 1.8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      PayMint for Android
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Available on Google Play &bull; Compatible with Android 8.0+
                    </p>
                  </div>
                </div>

                <a
                  href={playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackAppDownload("android", "download_page")}
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-ink px-6 py-3.5 font-semibold text-white transition hover:opacity-90 active:scale-95 shadow-md"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                    <path d="M3.6 2.3c-.4.3-.6.8-.6 1.5v16.4c0 .7.2 1.2.6 1.5l9.1-9.6L3.6 2.3zm10.3 10.6l2.5 2.6-11.1 6.3c-.3.2-.6.2-.9.1l9.5-9zm3.6-1.9l3 1.7c.9.5.9 1.4 0 1.9l-3 1.7-2.8-2.7 2.8-2.6zM4.4 1.8c.3-.1.6-.1.9.1l11.1 6.3-2.5 2.6L4.4 1.8z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <div className="text-[9px] uppercase tracking-wider opacity-70">Get it on</div>
                    <div className="font-display text-sm font-semibold">Google Play</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Apple App Store Card */}
            <div
              className={`relative overflow-hidden rounded-3xl border bg-card p-6 shadow-sm transition-all hover:shadow-md ${
                platform === "ios"
                  ? "border-brand ring-2 ring-brand/30 bg-gradient-to-r from-brand/5 to-transparent"
                  : "border-border"
              }`}
            >
              {platform === "ios" && (
                <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold text-white shadow">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Detected for your device</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-white shadow-sm">
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden>
                      <path d="M16.365 14.363c-.021-3.155 2.568-4.664 2.686-4.74-1.465-2.145-3.738-2.435-4.549-2.464-1.921-.194-3.754 1.134-4.733 1.134-.977 0-2.5-1.109-4.088-1.077-2.072.031-3.985 1.206-5.048 3.057-2.146 3.722-.549 9.215 1.545 12.247 1.026 1.485 2.235 3.155 3.842 3.093 1.543-.062 2.133-1.002 4.004-1.002 1.869 0 2.401 1.002 4.004.97 1.666-.03 2.697-1.485 3.723-2.969 1.183-1.733 1.671-3.411 1.692-3.497-.037-.014-3.057-1.173-3.078-4.753zm-3.094-8.835c.846-1.026 1.417-2.451 1.261-3.876-1.218.05-2.709.813-3.587 1.838-.787.896-1.468 2.348-1.291 3.752 1.365.105 2.771-.685 3.617-1.714z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      PayMint for iPhone & iPad
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Available on Apple App Store &bull; Requires iOS 14.0+
                    </p>
                  </div>
                </div>

                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackAppDownload("ios", "download_page")}
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-ink px-6 py-3.5 font-semibold text-white transition hover:opacity-90 active:scale-95 shadow-md"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                    <path d="M16.365 14.363c-.021-3.155 2.568-4.664 2.686-4.74-1.465-2.145-3.738-2.435-4.549-2.464-1.921-.194-3.754 1.134-4.733 1.134-.977 0-2.5-1.109-4.088-1.077-2.072.031-3.985 1.206-5.048 3.057-2.146 3.722-.549 9.215 1.545 12.247 1.026 1.485 2.235 3.155 3.842 3.093 1.543-.062 2.133-1.002 4.004-1.002 1.869 0 2.401 1.002 4.004.97 1.666-.03 2.697-1.485 3.723-2.969 1.183-1.733 1.671-3.411 1.692-3.497-.037-.014-3.057-1.173-3.078-4.753zm-3.094-8.835c.846-1.026 1.417-2.451 1.261-3.876-1.218.05-2.709.813-3.587 1.838-.787.896-1.468 2.348-1.291 3.752 1.365.105 2.771-.685 3.617-1.714z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <div className="text-[9px] uppercase tracking-wider opacity-70">
                      Download on the
                    </div>
                    <div className="font-display text-sm font-semibold">App Store</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Web App Card */}
            <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/60 p-5 backdrop-blur-sm transition-all hover:bg-card">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-deep">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-semibold text-foreground">
                      Prefer to use your browser?
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Access all PayMint features directly online without downloading.
                    </p>
                  </div>
                </div>

                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWebAppClick("download_page", "open_web_app")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-xs font-semibold text-foreground transition hover:border-brand hover:bg-secondary/40 shadow-sm"
                >
                  <span>Open Web App</span>
                  <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: QR Code Scanning Box (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border-2 border-brand/20 bg-gradient-to-b from-card to-brand-soft/20 p-6 sm:p-8 text-center shadow-lg shadow-brand/5">
              <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                <QrCode className="h-3.5 w-3.5" />
                <span>Instant Phone Scan</span>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground">
                Scan with Your Phone Camera
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
                Our smart download link automatically detects whether you're on iPhone or Android
                and opens the right store instantly.
              </p>

              {/* QR Code Container */}
              <div className="mx-auto mt-6 flex h-60 w-60 items-center justify-center rounded-3xl border border-border/80 bg-white p-4 shadow-inner">
                <img
                  src={qrCodeImgSrc}
                  alt="Scan to Download PayMint App"
                  width={210}
                  height={210}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-foreground">
                <span className="flex h-2 w-2 rounded-full bg-brand animate-ping" />
                <span>Point your phone camera to download directly</span>
              </div>

              <div className="mt-4 border-t border-border/60 pt-4 text-[11px] text-muted-foreground">
                Direct link:{" "}
                <span className="font-mono text-foreground font-semibold">
                  paymint.com.ng/download?store=1
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-20 border-t border-border pt-14">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              Everything You Need in One Wallet
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Built for speed, reliability, and zero-fee transactions across Nigeria.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-border bg-card p-6 transition hover:border-brand/50 hover:shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-deep mb-4">
                <Zap className="h-5 w-5" />
              </div>
              <h4 className="font-semibold text-foreground text-base">Instant Funding</h4>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                Dedicated virtual accounts for lightning-fast bank transfers with instant wallet
                credit.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 transition hover:border-brand/50 hover:shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-deep mb-4">
                <Radio className="h-5 w-5" />
              </div>
              <h4 className="font-semibold text-foreground text-base">Cheapest Data Rates</h4>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                Enjoy wholesale prices on MTN, Airtel, Glo, and 9mobile SME & corporate gifting
                data.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 transition hover:border-brand/50 hover:shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-deep mb-4">
                <Layers className="h-5 w-5" />
              </div>
              <h4 className="font-semibold text-foreground text-base">Zero Hidden Charges</h4>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                Transparent pricing on electricity tokens, DSTV, GOtv, Startimes, and airtime
                top-ups.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 transition hover:border-brand/50 hover:shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-deep mb-4">
                <Shield className="h-5 w-5" />
              </div>
              <h4 className="font-semibold text-foreground text-base">Bank-Grade Protection</h4>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                Secured by biometric authentication, end-to-end encryption, and licensed payment
                partners.
              </p>
            </div>
          </div>
        </div>

        {/* Security & Verification Footer Strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-border/80 bg-secondary/30 px-6 py-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-brand" />
            <span>Official PayMint Distribution</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-brand" />
            <span>256-bit SSL Protected</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-brand" />
            <span>paymint.com.ng &bull; Verified Production Release</span>
          </div>
        </div>
      </div>
    </div>
  );
}
