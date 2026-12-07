"use client";

import { FormEvent, useState } from "react";
import { PRICING_TIERS } from "@/data/catalog";
import { useAbrantepa } from "@/context/AbrantepaContext";

export function PricingSection() {
  const { openCheckout } = useAbrantepa();
  const [giftEmail, setGiftEmail] = useState("");
  const [giftMessage, setGiftMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleGiftSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setGiftMessage(null);
    try {
      const res = await fetch("/api/gift", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: giftEmail }),
      });
      const data = await res.json();
      setGiftMessage(data.message || data.error);
      if (res.ok) setGiftEmail("");
    } catch {
      setGiftMessage("Could not connect right now—please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="section section-linen"
      id="pricing"
      aria-labelledby="pricingHeading"
    >
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow">Bring Abrantépa Home</span>
          <h2 className="section-heading" id="pricingHeading">
            Simple access. Yours <em>for life.</em>
          </h2>
          <p className="section-lead">
            One-time payment with instant digital delivery and zero monthly
            subscriptions. Pick the pack that fits how you live and create.
          </p>
        </div>

        <div className="pricing-grid">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`pricing-card ${tier.featured ? "featured" : ""}`}
            >
              <div>
                <span className="tier-tag">{tier.tag}</span>
                <h3 className="tier-name">{tier.name}</h3>
                <p className="tier-desc">{tier.description}</p>
                <div className="tier-price-row">
                  <span className="tier-price">{tier.price}</span>
                  <span className="tier-period">one-time</span>
                </div>
                <ul className="tier-features">
                  {tier.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`btn ${
                  tier.featured
                    ? "btn-gold"
                    : tier.id === "studio"
                    ? "btn-forest"
                    : "btn-outline"
                }`}
                onClick={() => openCheckout(tier.id)}
              >
                {tier.ctaLabel}
              </button>
            </article>
          ))}
        </div>

        {/* Free 3-Moment Welcome Gift */}
        <div className="homely-gift-banner" id="free-gift">
          <div>
            <span className="eyebrow">Stay Awhile &middot; Free Gift</span>
            <h3>Just browsing? Take 3 free 4K moments on the house.</h3>
            <p>
              Not ready to unlock the full vault yet? Leave your email and
              Simiel will send three watermark-free 4K wallpapers straight to
              your inbox—plus a quiet note whenever a new volume arrives.
            </p>
          </div>
          <div>
            <form className="gift-form" onSubmit={handleGiftSubmit}>
              <input
                type="email"
                required
                value={giftEmail}
                onChange={(e) => setGiftEmail(e.target.value)}
                placeholder="your@email.com"
                aria-label="Email address for 3 free 4K moments"
              />
              <button
                type="submit"
                className="btn btn-forest"
                disabled={submitting}
              >
                {submitting ? "Sending..." : "Send My 3 Moments"}
              </button>
            </form>
            {giftMessage && (
              <div className="toast-msg" role="status" aria-live="polite">
                {giftMessage}
              </div>
            )}
          </div>
        </div>

        <p className="guarantee-strip">
          100% secure checkout &middot; Instant download link via email &middot;
          Unconditional satisfaction guarantee
        </p>
      </div>
    </section>
  );
}
