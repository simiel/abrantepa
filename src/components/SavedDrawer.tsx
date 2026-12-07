"use client";

import { ARCHIVE_ITEMS } from "@/data/catalog";
import { useAbrantepa } from "@/context/AbrantepaContext";

export function SavedDrawer() {
  const {
    savedIds,
    savedDrawerOpen,
    setSavedDrawerOpen,
    toggleSaved,
    openLightboxById,
    openCheckout,
  } = useAbrantepa();

  if (!savedDrawerOpen) return null;

  const savedItems = ARCHIVE_ITEMS.filter((item) => savedIds.includes(item.id));

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Your saved moments"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSavedDrawerOpen(false);
      }}
    >
      <aside className="saved-drawer">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <span className="eyebrow">Personal Shortlist</span>
            <h3
              className="section-heading"
              style={{ fontSize: "1.8rem", marginTop: "0.15rem" }}
            >
              Saved Moments ({savedItems.length})
            </h3>
          </div>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSavedDrawerOpen(false)}
          >
            Close
          </button>
        </div>

        {savedItems.length === 0 ? (
          <p style={{ color: "var(--ink-secondary)", fontSize: "0.94rem" }}>
            Tap the heart on any still or 4K clip while wandering the archive to
            keep your favorite moments right here.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {savedItems.map((item) => (
              <div key={item.id} className="saved-item-row">
                <img
                  src={item.src}
                  alt={item.title}
                  onClick={() => {
                    setSavedDrawerOpen(false);
                    openLightboxById(item.id);
                  }}
                />
                <div style={{ flex: 1 }}>
                  <strong
                    style={{
                      fontFamily: "var(--font-cormorant), Georgia, serif",
                      fontSize: "1.15rem",
                      display: "block",
                    }}
                  >
                    {item.title}
                  </strong>
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      fontSize: "0.66rem",
                      color: "var(--ink-muted)",
                    }}
                  >
                    {item.gearLabel} &middot; {item.typeLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSaved(item.id)}
                  style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontSize: "0.68rem",
                    color: "var(--ink-muted)",
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: "auto", paddingTop: "1rem" }}>
          <button
            type="button"
            className="btn btn-forest"
            style={{ width: "100%" }}
            onClick={() => {
              setSavedDrawerOpen(false);
              openCheckout("vault");
            }}
          >
            Unlock All in Complete Vault — $29
          </button>
        </div>
      </aside>
    </div>
  );
}
