import Image from "next/image";
import Link from "next/link";
import { Crescent, HangingLanterns, IslamicRosette, MihrabArch } from "@/components/salah/MihrabDecor";
import SalahLogo from "@/components/salah/SalahLogo";
import { SALAH_PATH, SALAH_PLAY, SALAH_PRAYER_SCREEN } from "@/components/salah/links";

function PlayGlyph() {
  return (
    <svg width="18" height="20" viewBox="0 0 16 18" aria-hidden="true">
      <path d="M1 1.2 14.2 9 1 16.8V1.2Z" fill="currentColor" />
    </svg>
  );
}

export default function SalahUpgraderShowcase() {
  return (
    <section className="su-flagship" id="salah-upgrader" aria-labelledby="su-showcase-title">
      <div className="su-lattice" aria-hidden="true" />
      <div className="su-rosettes" aria-hidden="true">
        <IslamicRosette className="su-rosette is-lg" />
        <IslamicRosette className="su-rosette is-a is-ccw" />
        <IslamicRosette className="su-rosette is-b" />
      </div>
      <HangingLanterns />
      <div className="su-frame">
        <MihrabArch className="su-frame-arch" />
        <Crescent className="su-crescent" />
        <div className="su-flagship-grid">
          <div className="su-showcase-copy">
            <div className="su-logo-stage">
              <SalahLogo size={148} variant="hero" />
              <p className="su-live">
                <i aria-hidden="true" />
                Live on Google Play · 177 Countries
              </p>
            </div>
            <p className="su-kicker">Flagship · Salah companion</p>
            <h2 id="su-showcase-title">
              Salah <span>Upgrader</span>
            </h2>
            <div className="su-showcase-actions">
              <Link href={SALAH_PATH} className="btn su-btn-gold">
                See Salah Upgrader
              </Link>
              <a className="btn su-btn-ghost" href={SALAH_PLAY} target="_blank" rel="noopener noreferrer">
                <PlayGlyph />
                Get it on Google Play
              </a>
            </div>
            <p>
              Live on Google Play in 177 countries. Today&apos;s five prayers sit under a mosque
              arch, the waqt in progress is highlighted, and a live countdown runs to the next
              salah — with a full-screen reminder when it is time. Free. No ads. English and Bangla.
            </p>
            <div className="su-steps" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="su-phone-rig">
            <div className="su-phone">
              <Image
                src={SALAH_PRAYER_SCREEN}
                alt="Salah Upgrader showing today's prayer times under a mosque arch, with Asr in progress and a countdown to Maghrib"
                width={840}
                height={1867}
                sizes="(max-width: 800px) 72vw, 380px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
