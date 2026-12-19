declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Dispatches a custom GA4 event safely without breaking if gtag is uninitialized or blocked.
 * Never pass PII (passwords, phone numbers, email addresses, or wallet balances).
 */
export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    try {
      window.gtag("event", eventName, params);
    } catch (e) {
      console.warn("[Analytics] Event dispatch failed:", e);
    }
  }
}

/**
 * Dispatches a Meta Pixel event safely without blocking if fbq is uninitialized or blocked.
 * Never pass PII (passwords, phone numbers, email addresses, or wallet balances).
 */
export function trackMetaEvent(
  eventName: string,
  params?: Record<string, unknown>,
  isCustom = false,
) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    try {
      const command = isCustom ? "trackCustom" : "track";
      if (params) {
        window.fbq(command, eventName, params);
      } else {
        window.fbq(command, eventName);
      }
    } catch (e) {
      console.warn("[Analytics] Meta Pixel dispatch failed:", e);
    }
  }
}

export function trackMetaPageView() {
  trackMetaEvent("PageView");
}

export function trackAppDownload(platform: "android" | "ios" | "unknown", location = "hero") {
  trackEvent("app_download_click", {
    platform,
    location,
    timestamp: new Date().toISOString(),
  });
  trackMetaEvent(
    "AppDownloadClick",
    {
      platform,
      location,
    },
    true,
  );
}

export function trackWebAppClick(sourcePage = "landing", intent = "signup") {
  trackEvent("web_app_click", {
    source_page: sourcePage,
    intent,
    timestamp: new Date().toISOString(),
  });
  trackMetaEvent(
    "WebAppClick",
    {
      source_page: sourcePage,
      intent,
    },
    true,
  );
}

export function trackServiceSelect(serviceName: string, location = "service_page") {
  trackEvent("select_service", {
    service_name: serviceName,
    location,
    timestamp: new Date().toISOString(),
  });
  trackMetaEvent(
    "SelectService",
    {
      service_name: serviceName,
      location,
    },
    true,
  );
}
