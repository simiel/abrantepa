"use client";

import { useEffect, useState } from "react";
import { MOTION_REELS } from "@/data/catalog";

export function MotionScreeningRoom() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  const active = MOTION_REELS[activeIdx];
  const duration = active.durationSec ?? 18;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => (prev + 0.2) % duration);
    }, 200);
    return () => window.clearInterval(id);
  }, [playing, duration, activeIdx]);

  const selectReel = (idx: number) => {
    setActiveIdx(idx);
    setElapsed(0);
    setPlaying(true);
  };

  const curSec = String(Math.floor(elapsed)).padStart(2, "0");
  const totSec = String(duration).padStart(2, "0");

  return (
    <div>
      <div className="motion-studio">
        <div className={`motion-player ${playing ? "playing" : ""}`}>
          {active.videoUrl ? (
            <video
              key={active.videoUrl}
              src={active.videoUrl}
              poster={active.src}
              autoPlay={playing}
              loop
              muted
              playsInline
            />
          ) : (
            <img
              src={active.src}
              alt={`${active.title} — 4K 60fps preview`}
            />
          )}

          <div className="motion-hud-top">
            <span className="hud-tag">
              {active.title.toUpperCase()} &middot; 4K 60FPS
            </span>
            <span className="hud-tag">{active.gearLabel.toUpperCase()}</span>
          </div>

          <div className="motion-hud-bottom">
            <div className="motion-progress-bar">
              <div
                className="motion-progress-fill"
                style={{ width: `${(elapsed / duration) * 100}%` }}
              />
            </div>
            <div className="motion-controls-row">
              <button
                type="button"
                className="motion-play-btn"
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? "Pause Loop" : "Play Loop"}
              </button>
              <span className="hud-tag">
                00:{curSec} / 00:{totSec}
              </span>
            </div>
          </div>
        </div>

        <div className="motion-playlist" aria-label="Select 4K motion clip">
          {MOTION_REELS.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              className={`reel-item ${idx === activeIdx ? "active" : ""}`}
              onClick={() => selectReel(idx)}
            >
              <img className="reel-thumb" src={reel.src} alt={reel.title} />
              <div className="reel-info">
                <h4>{reel.title}</h4>
                <span>
                  {reel.gearLabel} &middot; {reel.typeLabel}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="motion-usecases">
        <div className="usecase-item">
          <h4>Creators &amp; YouTube</h4>
          <p>
            Cinematic B-roll, chapter transitions, and establishing shots that
            elevate storytelling instantly.
          </p>
        </div>
        <div className="usecase-item">
          <h4>Web &amp; Brand Heroes</h4>
          <p>
            Calm, sunlit background loops that make landing pages feel warm,
            editorial, and unmistakably human.
          </p>
        </div>
        <div className="usecase-item">
          <h4>Ambient TV &amp; Desk</h4>
          <p>
            Turn idle monitors and living-room screens into quiet moving windows
            onto cliffs, mist, and forest canopies.
          </p>
        </div>
        <div className="usecase-item">
          <h4>Royalty-Free Rights</h4>
          <p>
            Clear one-time licensing with zero recurring stock-agency fees or
            copyright headaches.
          </p>
        </div>
      </div>
    </div>
  );
}
