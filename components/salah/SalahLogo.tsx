import Image from "next/image";
import { SALAH_LOGO } from "@/components/salah/links";

type SalahLogoProps = {
  size?: number;
  /** Decorative when the product name is already in adjacent text. */
  labeled?: boolean;
  variant?: "hero" | "compact";
};

export default function SalahLogo({ size = 72, labeled = false, variant = "compact" }: SalahLogoProps) {
  return (
    <span className={`su-logo${variant === "hero" ? " is-hero" : ""}`} style={{ width: size, height: size }}>
      <span className="su-logo-glow" aria-hidden="true" />
      <span className="su-logo-ring" aria-hidden="true" />
      <Image
        className="su-logo-img"
        src={SALAH_LOGO}
        alt={labeled ? "Salah Upgrader" : ""}
        width={size}
        height={size}
        unoptimized
      />
    </span>
  );
}
