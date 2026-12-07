"use client";

import { ARCHIVE_ITEMS } from "@/data/catalog";
import { useAbrantepa } from "@/context/AbrantepaContext";

export function HeroMarquee() {
  const { openLightboxById } = useAbrantepa();
  const doubled = [...ARCHIVE_ITEMS, ...ARCHIVE_ITEMS];

  return (
    <div
      className="hero-marquee-wrap"
      aria-label="Featured stills and 4K motion loops"
    >
      <div className="marquee-track">
        {doubled.map((item, idx) => {
          const isVert = item.format === "phone";
          const isMotion = item.type === "motion";
          return (
            <div
              key={`${item.id}-${idx}`}
              className={`marquee-card ${isVert ? "is-vertical" : ""} ${
                isMotion ? "is-motion" : ""
              }`}
              role="button"
              tabIndex={0}
              onClick={() => openLightboxById(item.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openLightboxById(item.id);
                }
              }}
              aria-label={`Inspect ${item.title}`}
            >
              <span className={`media-pill ${item.type}`}>
                {isMotion ? "▶ 4K Motion" : "4K Still"}
              </span>
              <img src={item.src} alt={`${item.title} — ${item.gearLabel}`} />
              <div className="marquee-caption">
                <div className="marquee-caption-title">{item.title}</div>
                <div className="marquee-caption-meta">
                  {item.gearLabel} &middot; {item.typeLabel}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
