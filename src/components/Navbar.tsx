"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAbrantepa } from "@/context/AbrantepaContext";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { savedIds, setSavedDrawerOpen } = useAbrantepa();

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="site-header" id="top">
      <div className="container nav-inner">
        <Link href="/" className="brand-mark" aria-label="Abrantepa Home">
          <span className="brand-wordmark">ABRANTÉPA</span>
          <span className="brand-sub">Living Moments by Simiel Adjei</span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className={`nav-links ${mobileOpen ? "mobile-open" : ""}`}>
            <li>
              <Link
                href="/#collections"
                className={pathname.startsWith("/collections") ? "active" : ""}
                onClick={closeMenu}
              >
                Collections
              </Link>
            </li>
            <li>
              <Link
                href="/vault"
                className={pathname === "/vault" ? "active" : ""}
                onClick={closeMenu}
              >
                Vault Explorer
              </Link>
            </li>
            <li>
              <Link href="/#motion" onClick={closeMenu}>
                4K Footage
              </Link>
            </li>
            <li>
              <Link href="/#manifesto" onClick={closeMenu}>
                Manifesto
              </Link>
            </li>
            <li>
              <Link href="/#pricing" onClick={closeMenu}>
                Get Access
              </Link>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="saved-trigger-btn"
            onClick={() => setSavedDrawerOpen(true)}
            aria-label="Open saved moments"
          >
            <span aria-hidden="true">&#9825;</span>
            <span>Saved</span>
            {savedIds.length > 0 && (
              <span className="saved-count-badge">{savedIds.length}</span>
            )}
          </button>

          <Link href="/#pricing" className="btn btn-forest btn-sm">
            Explore Vault
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
