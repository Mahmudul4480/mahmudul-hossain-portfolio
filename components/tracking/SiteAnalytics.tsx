"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { initSiteAnalytics, persistClickIds, trackSalahLandingView } from "@/lib/tracking";

export default function SiteAnalytics() {
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    persistClickIds();
    initSiteAnalytics();
    if (pathname === "/salah-upgrader" || pathname === "/salah-upgrader/") {
      trackSalahLandingView();
    }
  }, [pathname]);

  return null;
}
