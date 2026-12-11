import Link from "next/link";
import SalahUpgraderPromo from "@/components/salah/SalahUpgraderPromo";
import { siteConfig } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <SalahUpgraderPromo />
      <footer className="site-footer">
      <div className="wrap">
        <p>
          © {year} {siteConfig.name} · {siteConfig.location.locality}, {siteConfig.location.country}
          . Built and deployed solo.
        </p>
        <div className="foot-links">
          {siteConfig.footerLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
    </>
  );
}
