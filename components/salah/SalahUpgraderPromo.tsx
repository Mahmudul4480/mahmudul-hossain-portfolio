import { IslamicRosette } from "@/components/salah/MihrabDecor";
import SalahLogo from "@/components/salah/SalahLogo";
import { SALAH_PATH } from "@/components/salah/links";
import { SalahPromoLink } from "@/components/tracking/PlayStoreLink";

export default function SalahUpgraderPromo() {
  return (
    <aside className="su-promo-band" aria-label="Salah Upgrader">
      <div className="su-promo">
        <IslamicRosette className="su-rosette is-promo is-ccw" />
        <SalahLogo size={72} />
        <div className="su-promo-copy">
          <p className="su-kicker">Play Store app · 177 countries</p>
          <h2>Salah Upgrader</h2>
          <p>Prayer times under a mosque arch, a live countdown, and a full-screen reminder. Free, with no ads.</p>
        </div>
        <SalahPromoLink href={SALAH_PATH} placement="inline_promo" className="btn su-btn-gold">
          Open Salah Upgrader
        </SalahPromoLink>
      </div>
    </aside>
  );
}
