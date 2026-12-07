"use client";

import { useEffect } from "react";
import { useAbrantepa } from "@/context/AbrantepaContext";

export function LightboxModal() {
  const {
    activeLightboxItem,
    closeLightbox,
    stepLightbox,
    isSaved,
    toggleSaved,
    openCheckout,
  } = useAbrantepa();

  useEffect(() => {
    if (!activeLightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeLightboxItem, closeLightbox, stepLightbox]);

  if (!activeLightboxItem) return null;

  const saved = isSaved(activeLightboxItem.id);
  const isMotion = activeLightboxItem.type === "motion";

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightboxTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLightbox();
      }}
    >
      <div className="lightbox-dialog">
        <div className={`lightbox-media ${isMotion ? "is-motion" : ""}`}>
          {activeLightboxItem.videoUrl ? (
            <video
              src={activeLightboxItem.videoUrl}
              poster={activeLightboxItem.src}
              autoPlay
              loop
              muted
              playsInline
              controls
            />
          ) : (
            <img
              src={activeLightboxItem.src}
              alt={activeLightboxItem.title}
            />
          )}
        </div>

        <div className="lightbox-info">
          <div>
            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
            >
              Close [ESC]
            </button>
            <span className="eyebrow" style={{ marginTop: "0.75rem" }}>
              {activeLightboxItem.gearLabel} &middot;{" "}
              {activeLightboxItem.typeLabel}
            </span>
            <h3
              className="section-heading"
              id="lightboxTitle"
              style={{ fontSize: "2rem", marginTop: "0.25rem" }}
            >
              {activeLightboxItem.title}
            </h3>
            <p
              style={{
                color: "var(--ink-secondary)",
                fontSize: "0.92rem",
                marginTop: "0.7rem",
                lineHeight: 1.65,
              }}
            >
              {activeLightboxItem.description}
            </p>
            <ul className="exif-list">
              {Object.entries(activeLightboxItem.exif).map(([k, v]) => (
                <li key={k}>
                  <span>{k}</span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            <button
              type="button"
              className="btn btn-forest"
              onClick={() => {
                closeLightbox();
                openCheckout("vault");
              }}
            >
              Unlock Full 4K Master
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => toggleSaved(activeLightboxItem.id)}
            >
              {saved ? "♥ Saved in Your Moments" : "♡ Save to Your Moments"}
            </button>
            <div style={{ display: "flex", gap: "0.65rem" }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ flex: 1 }}
                onClick={() => stepLightbox(-1)}
              >
                &larr; Prev
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ flex: 1 }}
                onClick={() => stepLightbox(1)}
              >
                Next &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
