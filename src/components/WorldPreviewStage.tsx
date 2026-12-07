"use client";

import { useState } from "react";
import { ARCHIVE_ITEMS, WALL_SWATCHES } from "@/data/catalog";

const PREVIEW_SET = [
  ARCHIVE_ITEMS[0],
  ARCHIVE_ITEMS[2],
  ARCHIVE_ITEMS[3],
  ARCHIVE_ITEMS[5],
  ARCHIVE_ITEMS[7],
];

export function WorldPreviewStage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [wallIdx, setWallIdx] = useState(0);

  const active = PREVIEW_SET[selectedIdx];
  const wall = WALL_SWATCHES[wallIdx];

  return (
    <div>
      <div className="world-stage">
        {/* Archival Wall Print with Live Wall Paint Swatches */}
        <div className="wall-frame-wrap">
          <div
            className="wall-backdrop-card"
            style={{ backgroundColor: wall.color, borderColor: wall.border }}
          >
            <div className="wall-frame">
              <img
                src={active.src}
                alt={`${active.title} archival wall print preview`}
              />
            </div>
            <div className="wall-swatches" aria-label="Change wall color">
              {WALL_SWATCHES.map((swatch, idx) => (
                <button
                  key={swatch.id}
                  type="button"
                  className={`swatch-btn ${idx === wallIdx ? "active" : ""}`}
                  style={{
                    backgroundColor: swatch.color,
                    borderColor: swatch.border,
                  }}
                  onClick={() => setWallIdx(idx)}
                  aria-label={`Preview on ${swatch.name} wall`}
                  title={`Wall tone: ${swatch.name}`}
                />
              ))}
            </div>
          </div>
          <span className="stage-label">
            Archival Wall Print &middot; {wall.name}
          </span>
        </div>

        {/* MacBook Desktop */}
        <div className="laptop-mockup">
          <div className="laptop-bezel">
            <div className="laptop-screen">
              <img
                src={active.src}
                alt={`${active.title} 4K desktop wallpaper preview`}
              />
              <div className="laptop-menubar" aria-hidden="true">
                <span>ABRANTÉPA</span>
                <span>Sun 4:30 PM &middot; 100%</span>
              </div>
            </div>
          </div>
          <div className="laptop-base" aria-hidden="true" />
          <span className="stage-label">4K Desktop &amp; Ambient Loop</span>
        </div>

        {/* Phone Lock Screen */}
        <div className="phone-wrap">
          <div className="phone-mockup">
            <div className="phone-screen">
              <img
                src={active.phoneSrc}
                alt={`${active.title} phone lock screen preview`}
              />
              <div className="phone-lock-overlay" aria-hidden="true">
                <div className="phone-date">Sunday, December 6</div>
                <div className="phone-time">09:41</div>
              </div>
            </div>
          </div>
          <span className="stage-label">9:16 Lock Screen</span>
        </div>
      </div>

      <div className="device-switcher" aria-label="Switch preview artwork">
        {PREVIEW_SET.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`device-thumb-btn ${idx === selectedIdx ? "active" : ""}`}
            onClick={() => setSelectedIdx(idx)}
            aria-label={`Preview ${item.title} across wall, laptop, and phone`}
          >
            <img src={item.src} alt={item.title} />
          </button>
        ))}
      </div>
    </div>
  );
}
