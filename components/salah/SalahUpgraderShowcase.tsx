import Image from "next/image";
import Link from "next/link";
import SalahLogo from "@/components/salah/SalahLogo";
import { SALAH_PATH, SALAH_PLAY, SALAH_PRAYER_SCREEN } from "@/components/salah/links";

function PlayGlyph() {
  return (
    <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true">
      <path d="M1 1.2 14.2 9 1 16.8V1.2Z" fill="currentColor" />
    </svg>
  );
}

export default function SalahUpgraderShowcase() {
  return (
    <section className="su-showcase" id="salah-upgrader" aria-labelledby="su-showcase-title">
      <div className="su-showcase-inner">
        <div className="su-showcase-copy">
          <div className="su-logo-stage">
            <SalahLogo size={92} />
            <p className="su-live">
              <i aria-hidden="true" />
              Live on Google Play
            </p>
          </div>
          <h2 id="su-showcase-title">
            Salah <span>Upgrader</span>
          </h2>
          <p>
            Today&apos;s five prayers, set under a mosque arch. The waqt in progress is highlighted,
            a live countdown runs to the next salah, and a full-screen reminder meets you when
            it&apos;s time. Free on Google Play — no ads, in English and Bangla.
          </p>
          <div className="su-showcase-actions">
            <Link href={SALAH_PATH} className="btn su-btn-gold">
              See Salah Upgrader
            </Link>
            <a className="btn su-btn-ghost" href={SALAH_PLAY} target="_blank" rel="noopener noreferrer">
              <PlayGlyph />
              Get it on Google Play
            </a>
          </div>
        </div>
        <div className="su-phone">
          <Image
            src={SALAH_PRAYER_SCREEN}
            alt="Salah Upgrader showing today's prayer times under a mosque arch, with Asr in progress and a countdown to Maghrib"
            width={840}
            height={1867}
            sizes="(max-width: 800px) 200px, 250px"
          />
        </div>
      </div>
    </section>
  );
}
