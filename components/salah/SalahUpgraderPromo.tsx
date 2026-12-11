import Link from "next/link";
import { IslamicRosette, MihrabArch } from "@/components/salah/MihrabDecor";
import SalahLogo from "@/components/salah/SalahLogo";
import { SALAH_PATH } from "@/components/salah/links";

export default function SalahUpgraderPromo() {
  return (
    <aside className="su-promo-band" aria-label="Salah Upgrader">
      <div className="su-promo">
        <MihrabArch className="su-promo-arch" />
        <IslamicRosette className="su-rosette is-promo is-ccw" />
        <SalahLogo size={72} />
        <div className="su-promo-copy">
          <p className="su-kicker">Play Store app · 177 countries</p>
          <h2>Salah Upgrader</h2>
          <p>Prayer times under a mosque arch, a live countdown, and a full-screen reminder. Free, with no ads.</p>
        </div>
        <Link href={SALAH_PATH} className="btn su-btn-gold">
          Open Salah Upgrader
        </Link>
      </div>
    </aside>
  );
}
