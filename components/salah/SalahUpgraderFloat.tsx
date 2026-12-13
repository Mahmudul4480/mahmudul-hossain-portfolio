"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SalahLogo from "@/components/salah/SalahLogo";
import { SALAH_PATH } from "@/components/salah/links";
import { trackPlayStoreClick } from "@/lib/tracking";

const STORAGE_KEY = "su-float";

function hiddenOn(pathname: string) {
  if (pathname === SALAH_PATH || pathname === `${SALAH_PATH}/`) return true;
  if (pathname.startsWith("/admin")) return true;
  return false;
}

export default function SalahUpgraderFloat() {
  const pathname = usePathname() ?? "/";
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    try {
      setMinimized(sessionStorage.getItem(STORAGE_KEY) === "min");
    } catch {
      /* private mode */
    }
  }, []);

  if (hiddenOn(pathname)) return null;

  function minimize() {
    setMinimized(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "min");
    } catch {
      /* private mode */
    }
  }

  return (
    <div className={`su-float${minimized ? " is-min" : ""}`}>
      <Link
        href={SALAH_PATH}
        className="su-float-link"
        aria-label="Salah Upgrader, Play Store app"
        data-su-placement="floating_card"
        onClick={() => trackPlayStoreClick("floating_card", { includeAdsConversion: false })}
      >
        <SalahLogo size={minimized ? 48 : 52} />
        <span className="su-float-copy">
          <strong>Salah Upgrader</strong>
          <em>Play · 177 countries</em>
        </span>
      </Link>
      {minimized ? null : (
        <button type="button" className="su-float-x" onClick={minimize} aria-label="Minimize Salah Upgrader card">
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}
