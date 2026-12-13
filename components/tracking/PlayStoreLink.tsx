"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { SALAH_PLAY } from "@/components/salah/links";
import { trackPlayStoreClick } from "@/lib/tracking";

type PlayProps = {
  placement: string;
  className?: string;
  children: ReactNode;
};

export function PlayStoreLink({ placement, className, children }: PlayProps) {
  return (
    <a
      className={className}
      href={SALAH_PLAY}
      target="_blank"
      rel="noopener noreferrer"
      data-su-placement={placement}
      onClick={() => trackPlayStoreClick(placement)}
    >
      {children}
    </a>
  );
}

type PromoProps = PlayProps & { href: string };

/** Internal Salah Upgrader promo. Meta Lead + GooglePlayClick, without a Google Ads conversion. */
export function SalahPromoLink({ href, placement, className, children }: PromoProps) {
  return (
    <Link
      href={href}
      className={className}
      data-su-placement={placement}
      onClick={() => trackPlayStoreClick(placement, { includeAdsConversion: false })}
    >
      {children}
    </Link>
  );
}
