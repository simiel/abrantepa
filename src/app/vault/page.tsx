import type { Metadata } from "next";
import Link from "next/link";
import { ARCHIVE_ITEMS } from "@/data/catalog";
import { LivingArchive } from "@/components/LivingArchive";

export const metadata: Metadata = {
  title: "Vault Explorer — ABRANTÉPA",
  description:
    "Search and filter the full Abrantépa archive of 4K/5K stills and 4K/60fps aerial & cinema footage captured on DJI Mini 5 Pro and Pocket 4P.",
};

export default function VaultPage() {
  return (
    <main>
      <section className="chapter-hero">
        <div className="container">
          <span className="eyebrow">ABRANTÉPA ARCHIVE &middot; FULL EXPLORER</span>
          <h1
            className="section-heading"
            style={{ marginTop: "0.65rem", maxWidth: "18ch" }}
          >
            Wander the <em>entire</em> vault.
          </h1>
          <p className="section-lead" style={{ marginTop: "1rem" }}>
            Search by mood, terrain, camera, or format. Save your favorite
            moments to your personal shortlist as you explore—and unlock clean,
            watermark-free 4K/5K masters whenever you&apos;re ready.
          </p>
          <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.75rem" }}>
            <Link href="/#pricing" className="btn btn-forest btn-sm">
              Unlock Full Vault
            </Link>
            <Link href="/" className="btn btn-outline btn-sm">
              &larr; Back Home
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <LivingArchive items={ARCHIVE_ITEMS} showSearch showFilters />
        </div>
      </section>
    </main>
  );
}
