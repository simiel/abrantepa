"use client";

import { useRef, useState } from "react";

type CompareMode = "grade" | "perspective";

export function DualCompareSlider() {
  const [mode, setMode] = useState<CompareMode>("grade");
  const [pct, setPct] = useState(50);
  const draggingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isPerspective = mode === "perspective";

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.max(4, Math.min(96, raw)));
  };

  return (
    <div>
      <div className="compare-mode-tabs" role="tablist" aria-label="Comparison mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "grade"}
          className={`filter-btn ${mode === "grade" ? "active" : ""}`}
          onClick={() => {
            setMode("grade");
            setPct(50);
          }}
        >
          Raw D-Log M vs. Sunlit Master Grade
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "perspective"}
          className={`filter-btn ${mode === "perspective" ? "active" : ""}`}
          onClick={() => {
            setMode("perspective");
            setPct(50);
          }}
        >
          Sky Perspective vs. Ground Detail
        </button>
      </div>

      <div className="compare-shell">
        <div
          ref={containerRef}
          className="compare-container"
          role="slider"
          aria-label="Interactive before and after comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          tabIndex={0}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPct((p) => Math.max(4, p - 5));
            if (e.key === "ArrowRight") setPct((p) => Math.min(96, p + 5));
          }}
        >
          <div className="compare-layer">
            <img
              src="/media/01-atlantic-gold.jpg"
              alt="Master graded coastal aerial photograph"
            />
          </div>
          <div
            className="compare-layer"
            style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
          >
            <img
              src={
                isPerspective
                  ? "/media/04-basalt-tide.jpg"
                  : "/media/09-dlog-before.jpg"
              }
              alt={
                isPerspective
                  ? "Pocket 4P shoreline detail"
                  : "Unedited flat 10-bit D-Log M capture"
              }
            />
          </div>

          <span className="compare-badge left">
            {isPerspective
              ? "Pocket 4P · On the Ground"
              : "Before · Raw 10-Bit D-Log M"}
          </span>
          <span className="compare-badge right">
            {isPerspective
              ? "DJI Mini 5 Pro · 120m Above"
              : "After · Abrantépa Sunlit Master"}
          </span>

          <div className="compare-divider" style={{ left: `${pct}%` }}>
            <div className="compare-handle" aria-hidden="true">
              &#8646;
            </div>
          </div>
        </div>

        <div className="compare-caption">
          <span>
            {isPerspective
              ? "ONE LOCATION · TWO WORLDS (GROUND TEXTURE + AERIAL SCALE)"
              : "10-BIT COLOR SCIENCE · HAND-GRADED FRAME BY FRAME"}
          </span>
          <span>DRAG SLIDER OR USE LEFT / RIGHT ARROW KEYS</span>
        </div>
      </div>
    </div>
  );
}
