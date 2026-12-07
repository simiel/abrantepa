"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function FloatingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`floating-bar ${visible ? "visible" : ""}`}
      aria-label="Quick access"
    >
      <span className="floating-bar-text">
        150+ 4K Stills &middot; 25+ 4K/60fps Clips &middot; One-Time Access
      </span>
      <Link href="/#pricing" className="btn btn-forest btn-sm">
        Explore Vault
      </Link>
    </div>
  );
}
