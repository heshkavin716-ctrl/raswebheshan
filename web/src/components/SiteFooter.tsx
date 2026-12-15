import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer style={{ background: "#000", color: "#cfcfcf", padding: "clamp(24px,3.33vw,48px) 0 clamp(25px,3.89vw,56px)", fontSize: "14px" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", gap: "24px", flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          <img src="/img/logo-white.png" alt="RAS of IIT logo" style={{ height: "34px", width: "auto" }} />
          <span style={{ opacity: ".8" }}>IEEE RAS Student Branch Chapter, IIT Colombo</span>
        </div>
        <div style={{ display: "flex", gap: "20px", opacity: ".85" }}>
          <Link href="/competitions/micromaze">Competitions</Link>
          <Link href="/academy/esp32">Academy</Link>
          <Link href="/partner">Partner with us</Link>
          <a href="#">Contact</a>
          <Link href="/sign-in">Team sign-in</Link>
        </div>
      </div>
    </footer>
  );
}
