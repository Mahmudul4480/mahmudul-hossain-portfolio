import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/data/site";
import { compileLegalMdx } from "@/lib/legal-mdx";

const pageUrl = `${siteConfig.url}/salah-upgrader/privacy`;
const lastUpdated = "November 29, 2026";

export const metadata: Metadata = {
  title: "Salah Upgrader Privacy Policy",
  description:
    "Privacy policy for Salah Upgrader by Mahmudul Hossain. You can use the app without an account. Prayer data stays on your phone unless you turn on optional cloud backup.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Salah Upgrader Privacy Policy",
    description: "How Salah Upgrader handles data. Publisher: Mahmudul Hossain.",
    url: pageUrl,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Salah Upgrader Privacy Policy",
    description: "How Salah Upgrader handles data. Publisher: Mahmudul Hossain.",
  },
};

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Salah Upgrader", href: "/salah-upgrader" },
  { label: "Privacy Policy" },
];

export default async function SalahUpgraderPrivacyPage() {
  const source = await readFile(
    path.join(process.cwd(), "content/salah-upgrader/privacy.md"),
    "utf8",
  );
  const content = await compileLegalMdx(source);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(breadcrumbItems, siteConfig.url)),
        }}
      />
      <Link href="#main" className="skip-link">
        Skip to content
      </Link>
      <Nav />
      <main id="main">
        <section className="section">
          <div className="wrap" style={{ maxWidth: 820 }}>
            <Breadcrumb items={breadcrumbItems} />
            <Reveal>
              <p className="eyebrow">Salah Upgrader</p>
              <h1>Privacy Policy</h1>
              <p className="services-hero-lede" style={{ marginTop: 12 }}>
                Last updated: {lastUpdated}
              </p>
            </Reveal>

            <div style={{ marginTop: 36 }}>
              <Reveal className="blog-prose blog-mdx">{content}</Reveal>
              <p style={{ marginTop: 32 }}>
                <Link href="/salah-upgrader">← Back to Salah Upgrader</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
