import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARCHIVE_ITEMS, VOLUMES } from "@/data/catalog";
import { LivingArchive } from "@/components/LivingArchive";

export function generateStaticParams() {
  return VOLUMES.map((vol) => ({ slug: vol.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const volume = VOLUMES.find((v) => v.slug === slug);
  if (!volume) return { title: "Collection — ABRANTÉPA" };
  return {
    title: `${volume.number}: ${volume.title} — ABRANTÉPA`,
    description: volume.description,
  };
}

export default async function CollectionChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const volume = VOLUMES.find((v) => v.slug === slug);
  if (!volume) notFound();

  const items =
    slug === "living-motion-reels"
      ? ARCHIVE_ITEMS.filter((i) => i.type === "motion")
      : ARCHIVE_ITEMS.filter((i) => i.volumeSlug === slug);

  const otherVolumes = VOLUMES.filter((v) => v.slug !== slug);

  return (
    <main>
      <section className="chapter-hero">
        <div className="container chapter-hero-grid">
          <div>
            <Link
              href="/#collections"
              className="eyebrow"
              style={{ marginBottom: "0.9rem" }}
            >
              &larr; All Chapters &middot; {volume.number}
            </Link>
            <h1 className="section-heading" style={{ marginTop: "0.35rem" }}>
              {volume.title}
            </h1>
            <p
              className="section-lead"
              style={{ marginTop: "1rem", fontSize: "1.08rem" }}
            >
              {volume.story}
            </p>
            <p
              style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "0.74rem",
                color: "var(--ink-muted)",
                marginTop: "1.25rem",
              }}
            >
              {volume.locationNote} &middot; {volume.paletteNote}
            </p>
            <div
              style={{
                marginTop: "1.6rem",
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
              }}
            >
              <Link href="/#pricing" className="btn btn-forest btn-sm">
                Unlock This Chapter in Full 4K
              </Link>
              <Link href="/vault" className="btn btn-outline btn-sm">
                Open Full Vault Explorer
              </Link>
            </div>
          </div>

          <div className="chapter-hero-cover">
            <img src={volume.cover} alt={volume.title} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Inside {volume.number}</span>
            <h2 className="section-heading">
              {volume.stillCount} stills &amp; {volume.clipCount} motion clips.
            </h2>
          </div>

          <LivingArchive items={items} showFilters={false} />
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Continue Wandering</span>
            <h2 className="section-heading">Explore other chapters.</h2>
          </div>
          <div
            className="volumes-grid"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
          >
            {otherVolumes.map((v) => (
              <Link
                key={v.slug}
                href={`/collections/${v.slug}`}
                className="volume-card"
              >
                <div className="volume-cover">
                  <img src={v.cover} alt={v.title} loading="lazy" />
                  <span className="volume-num">{v.number}</span>
                </div>
                <div className="volume-body">
                  <h3>{v.title}</h3>
                  <p>{v.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
