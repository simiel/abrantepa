import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="brand-wordmark">ABRANTÉPA</div>
          <p className="footer-meta">
            Living Wallpapers, 4K Footage &amp; Moments by Simiel Adjei &middot;{" "}
            <a href="mailto:hello@abrantepa.com">hello@abrantepa.com</a>
          </p>
          <p
            className="footer-meta"
            style={{ color: "var(--ink-muted)", fontSize: "0.8rem" }}
          >
            &copy; 2026 Abrantépa (abrantepa.com). Crafted with warmth.
          </p>
        </div>

        <div className="footer-links">
          <Link href="/#collections">Collections</Link>
          <Link href="/vault">Vault Explorer</Link>
          <Link href="/#motion">4K Footage</Link>
          <Link href="/#manifesto">Manifesto</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/#free-gift">3 Free Moments</Link>
          <a href="mailto:hello@abrantepa.com">Custom Inquiry</a>
        </div>
      </div>
    </footer>
  );
}
