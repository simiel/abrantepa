"use client";

import { useState } from "react";
import { ArchiveItem } from "@/data/catalog";
import { useAbrantepa } from "@/context/AbrantepaContext";

interface LivingArchiveProps {
  items: ArchiveItem[];
  showSearch?: boolean;
  showFilters?: boolean;
}

const FILTERS = [
  { id: "all", label: "Everything" },
  { id: "still", label: "4K Stills" },
  { id: "motion", label: "4K Motion Clips" },
  { id: "drone", label: "DJI Mini 5 Pro" },
  { id: "pocket", label: "Pocket 4P" },
  { id: "phone", label: "Phone 9:16" },
];

export function LivingArchive({
  items,
  showSearch = false,
  showFilters = true,
}: LivingArchiveProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const { openLightboxById, isSaved, toggleSaved } = useAbrantepa();

  const filtered = items.filter((item) => {
    const matchesFilter =
      activeFilter === "all" ||
      item.type === activeFilter ||
      item.gear === activeFilter ||
      item.format === activeFilter;

    if (!matchesFilter) return false;
    if (!query.trim()) return true;

    const q = query.trim().toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.gearLabel.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      {(showFilters || showSearch) && (
        <div className="gallery-toolbar">
          {showFilters && (
            <div className="filter-tabs" role="tablist" aria-label="Filter archive">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === f.id}
                  className={`filter-btn ${activeFilter === f.id ? "active" : ""}`}
                  onClick={() => setActiveFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}

          {showSearch ? (
            <input
              type="search"
              className="vault-search-bar"
              placeholder="Search cliffs, mist, forest, 4K video..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search vault captures"
            />
          ) : (
            <p className="watermark-notice">
              Web previews are lightly watermarked. Every pack unlocks clean,
              full-bitrate 4K/5K masters.
            </p>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <p style={{ color: "var(--ink-secondary)", padding: "2rem 0" }}>
          No captures match that filter yet — try clearing your search or
          browsing Everything.
        </p>
      ) : (
        <div className="gallery-grid">
          {filtered.map((item) => {
            const isMotion = item.type === "motion";
            const saved = isSaved(item.id);
            return (
              <article
                key={item.id}
                className={`gallery-item ${
                  activeFilter === "all" && !query ? item.layout : ""
                } ${isMotion ? "is-motion" : ""}`}
              >
                <div
                  className="gallery-thumb"
                  onClick={() => openLightboxById(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openLightboxById(item.id);
                    }
                  }}
                >
                  <img
                    src={item.src}
                    alt={`${item.title} — ${item.gearLabel}`}
                    loading="lazy"
                  />
                  <div className="gallery-watermark" aria-hidden="true">
                    ABRANTÉPA
                  </div>
                  <button
                    type="button"
                    className={`save-heart-btn ${saved ? "saved" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSaved(item.id);
                    }}
                    aria-label={
                      saved
                        ? `Remove ${item.title} from saved moments`
                        : `Save ${item.title} to your moments`
                    }
                    title={saved ? "Saved" : "Save moment"}
                  >
                    {saved ? "♥" : "♡"}
                  </button>
                  {isMotion && (
                    <span className="motion-play-badge">
                      &#9654; {item.typeLabel}
                    </span>
                  )}
                </div>

                <div
                  className="gallery-meta"
                  onClick={() => openLightboxById(item.id)}
                >
                  <div>
                    <h3 className="gallery-title">{item.title}</h3>
                    <p className="gallery-exif">
                      {item.gearLabel} &middot; {item.exif.Format}
                    </p>
                  </div>
                  <span
                    className={`format-tag ${isMotion ? "is-motion" : ""}`}
                  >
                    {item.typeLabel}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
