import Link from "next/link";
import { ARCHIVE_ITEMS, CRAFT_PILLARS, VOLUMES } from "@/data/catalog";
import { HeroMarquee } from "@/components/HeroMarquee";
import { LivingArchive } from "@/components/LivingArchive";
import { MotionScreeningRoom } from "@/components/MotionScreeningRoom";
import { DualCompareSlider } from "@/components/DualCompareSlider";
import { WorldPreviewStage } from "@/components/WorldPreviewStage";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="hero" aria-labelledby="heroHeading">
        <div className="container hero-copy">
          <span className="eyebrow">
            ABRANTÉPA.COM &middot; WALLPAPERS, 4K FOOTAGE &amp; LIVING MOMENTS
          </span>
          <h1 className="hero-title" id="heroHeading">
            Bring the <em>quiet beauty</em> of the world into your everyday.
          </h1>
          <p className="hero-subtitle">
            A sunlit home for real-world horizons and moving light. Captured
            from the sky with a DJI Mini 5 Pro and on foot with a Pocket
            4P—turned into 4K/5K wallpapers, royalty-free 4K stock footage, and
            timeless moments you can live with, create with, and return to.
          </p>
        </div>

        <HeroMarquee />

        <div className="container hero-cta-block">
          <p className="hero-cta-note">
            Stay as long as you like. Explore the collections, save the moments
            that move you—and when you&apos;re ready, bring them home in full 4K.
          </p>
          <div className="hero-cta-row">
            <Link href="#pricing" className="btn btn-forest">
              Explore the Vault — From $12
            </Link>
            <Link href="/vault" className="btn btn-outline">
              Browse Full Explorer
            </Link>
          </div>
          <p className="hero-trust">
            4K/5K Stills + 4K/60fps Video Clips &middot; Mac, Windows, iPhone,
            Android &amp; Editorial &middot; One-time payment
          </p>
        </div>
      </section>

      {/* Curated Collections / Volumes */}
      <section
        className="section section-white"
        id="collections"
        aria-labelledby="collectionsHeading"
      >
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Curated Chapters</span>
            <h2 className="section-heading" id="collectionsHeading">
              Four worlds, gathered with <em>care.</em>
            </h2>
            <p className="section-lead">
              Every volume brings together matching high-resolution stills,
              vertical lock screens, and silky 4K motion clips from a single
              mood of the earth. Open any chapter to step inside.
            </p>
          </div>

          <div className="volumes-grid">
            {VOLUMES.map((vol) => (
              <Link
                key={vol.slug}
                href={`/collections/${vol.slug}`}
                className="volume-card"
              >
                <div className="volume-cover">
                  <img src={vol.cover} alt={vol.title} loading="lazy" />
                  <span className="volume-num">{vol.number}</span>
                </div>
                <div className="volume-body">
                  <h3>{vol.title}</h3>
                  <p>{vol.description}</p>
                  <div className="volume-foot">
                    <span>
                      {vol.stillCount} Stills &middot; {vol.clipCount} Clips
                    </span>
                    <span>Open Chapter &rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The Living Archive */}
      <section className="section" id="archive" aria-labelledby="archiveHeading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The Living Archive</span>
            <h2 className="section-heading" id="archiveHeading">
              Stills &amp; motion, side by side.
            </h2>
            <p className="section-lead">
              Wander freely. Tap the heart on any frame to save it to your
              personal shortlist, hover motion cards to feel the drift, or open
              the full searchable{" "}
              <Link
                href="/vault"
                style={{
                  color: "var(--bg-forest)",
                  textDecoration: "underline",
                }}
              >
                Vault Explorer
              </Link>
              .
            </p>
          </div>

          <LivingArchive items={ARCHIVE_ITEMS.slice(0, 8)} />
        </div>
      </section>

      {/* 4K Motion & Stock Footage Screening Room */}
      <section
        className="section section-forest"
        id="motion"
        aria-labelledby="motionHeading"
      >
        <div className="container">
          <div className="section-header">
            <span className="eyebrow" style={{ color: "var(--gold-light)" }}>
              4K / 60FPS Stock &amp; Ambient Footage
            </span>
            <h2 className="section-heading" id="motionHeading">
              Moments that <em>breathe</em> in motion.
            </h2>
            <p className="section-lead">
              Not everything is meant to sit still. Alongside high-resolution
              photography, the Abrantépa Vault includes stabilized 4K/60fps
              aerial sweeps from the DJI Mini 5 Pro and intimate Pocket 4P
              clips—ready for your films, websites, YouTube intros, or peaceful
              ambient screens.
            </p>
          </div>

          <MotionScreeningRoom />
        </div>
      </section>

      {/* Manifesto */}
      <section
        className="section section-white"
        id="manifesto"
        aria-labelledby="manifestoHeading"
      >
        <div className="container manifesto-grid">
          <figure className="manifesto-frame">
            <img
              src="/media/03-serpentine-mist.jpg"
              alt="Top-down view of a quiet winding road through misty forest canopy"
              loading="lazy"
            />
            <figcaption>
              <span>ABOVE THE CANOPY &middot; 02</span>
              <span>CAPTURED BY SIMIEL ADJEI</span>
            </figcaption>
          </figure>

          <div className="manifesto-content">
            <span className="eyebrow">The Manifesto</span>
            <div className="manifesto-num" aria-hidden="true">
              01
            </div>
            <h2 className="manifesto-quote" id="manifestoHeading">
              We spend nine hours a day looking at glass. What lives on your
              screen should make you exhale.
            </h2>
            <p className="manifesto-body">
              <strong>Abrantépa</strong> comes from Ghanaian roots—a word
              carrying warmth, nobility, and quiet pride. This space began as a
              simple personal joy: waking early with a{" "}
              <strong>DJI Mini 5 Pro</strong> to watch fog lift off the ridge,
              or carrying a <strong>Pocket 4P</strong> through golden afternoon
              light to catch the small moments most people walk past.
            </p>
            <p className="manifesto-body">
              Too much of what fills our phones, laptops, and creative timelines
              today feels rushed, synthetic, or recycled. Abrantépa exists as
              the opposite: a warm, unhurried place where real light from the
              sky and the earth is crafted into wallpapers, footage, and prints
              that feel like home.
            </p>

            <div className="manifesto-pillars">
              <div className="pillar-item">
                <h4>From the Sky</h4>
                <p>
                  DJI Mini 5 Pro captures that reveal the hidden geometry of
                  coastlines, valleys, and winding roads.
                </p>
              </div>
              <div className="pillar-item">
                <h4>On the Ground</h4>
                <p>
                  Pocket 4P stills and stabilized motion that hold onto texture,
                  warmth, and human-scale calm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Difference — Dual-Mode Interactive Comparison */}
      <section
        className="section section-linen"
        id="difference"
        aria-labelledby="differenceHeading"
      >
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">The Difference</span>
            <h2 className="section-heading" id="differenceHeading">
              Feel the craft before you <em>ever</em> download.
            </h2>
            <p className="section-lead">
              Switch between our Color Craft comparison and Sky-vs-Ground
              perspective—then drag the slider to see how every Abrantépa frame
              comes to life.
            </p>
          </div>

          <DualCompareSlider />
        </div>
      </section>

      {/* High-Definition Craft */}
      <section
        className="section section-white"
        id="craft"
        aria-labelledby="craftHeading"
      >
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">High-Definition Craft</span>
            <h2 className="section-heading" id="craftHeading">
              Everything inside the vault.
            </h2>
            <p className="section-lead">
              Thoughtfully mastered, cleanly organized by device and purpose,
              and delivered the instant you unlock your collection.
            </p>
          </div>

          <div className="craft-grid">
            {CRAFT_PILLARS.map((pillar) => (
              <article key={pillar.num} className="craft-card">
                <span className="craft-num">{pillar.num}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Live in Your Space */}
      <section className="section" id="preview" aria-labelledby="previewHeading">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Live In Your Space</span>
            <h2 className="section-heading" id="previewHeading">
              Your wall, your desk, your <em>pocket.</em>
            </h2>
            <p className="section-lead">
              Select any capture below—and test different wall paint tones—to
              see how Abrantépa lives across a framed living-room print, your
              laptop, and your phone simultaneously.
            </p>
          </div>

          <WorldPreviewStage />
        </div>
      </section>

      {/* Pricing + Free 3 Moments */}
      <PricingSection />

      {/* FAQ */}
      <section
        className="section section-white"
        id="faq"
        aria-labelledby="faqHeading"
      >
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Questions &amp; Answers</span>
            <h2 className="section-heading" id="faqHeading">
              Good to know before you dive in.
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>
    </main>
  );
}
