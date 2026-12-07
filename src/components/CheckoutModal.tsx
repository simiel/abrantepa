"use client";

import { FormEvent, useEffect, useState } from "react";
import { useAbrantepa } from "@/context/AbrantepaContext";

export function CheckoutModal() {
  const { checkoutTier, closeCheckout } = useAbrantepa();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setStatusMsg(null);
  }, [checkoutTier]);

  useEffect(() => {
    if (!checkoutTier) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCheckout();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [checkoutTier, closeCheckout]);

  if (!checkoutTier) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tierId: checkoutTier.id,
          name,
          email,
        }),
      });
      const data = await res.json();
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      setStatusMsg(data.message || data.error);
    } catch {
      setStatusMsg("Unable to reach checkout right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkoutModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCheckout();
      }}
    >
      <div className="checkout-dialog">
        <div className="modal-header">
          <div>
            <span className="eyebrow">Instant Digital Access</span>
            <h3
              className="section-heading"
              id="checkoutModalTitle"
              style={{ fontSize: "2rem", marginTop: "0.2rem" }}
            >
              {checkoutTier.name}
            </h3>
          </div>
          <button
            type="button"
            className="lightbox-close"
            onClick={closeCheckout}
          >
            Close [ESC]
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="checkout-summary">
            <div>
              <strong style={{ display: "block" }}>{checkoutTier.name}</strong>
              <span style={{ fontSize: "0.8rem", color: "var(--ink-muted)" }}>
                One-time payment &middot; Instant 4K download
              </span>
            </div>
            <span
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "2rem",
                color: "var(--bg-forest)",
              }}
            >
              {checkoutTier.price}
            </span>
          </div>

          <div className="form-group">
            <label htmlFor="checkoutName">Your Name</label>
            <input
              id="checkoutName"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Mensah"
            />
          </div>

          <div className="form-group">
            <label htmlFor="checkoutEmail">
              Email for Instant Download Portal
            </label>
            <input
              id="checkoutEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
            />
          </div>

          <button
            type="submit"
            className="btn btn-forest"
            style={{ width: "100%", marginTop: "0.4rem" }}
            disabled={loading}
          >
            {loading ? "Preparing Checkout..." : "Continue to Secure Checkout"}
          </button>
        </form>

        {statusMsg && (
          <div className="toast-msg" role="status" aria-live="polite">
            {statusMsg}
          </div>
        )}
      </div>
    </div>
  );
}
