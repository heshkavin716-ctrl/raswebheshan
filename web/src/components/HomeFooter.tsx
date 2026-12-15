import Link from 'next/link';

export function HomeFooter() {
  return (
    <footer style={{ background: "#000", color: "#cfcfcf", padding: "clamp(29px,4.44vw,64px) 0 clamp(32px,5.0vw,72px)", fontSize: "14px" }}>
      <div className="wrap g4" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "clamp(24px,2.78vw,40px)" }}>
        <div>
          <img src="/img/logo-white.png" alt="RAS of IIT logo" style={{ height: "40px", width: "auto" }} />
          <p style={{ lineHeight: "1.6", opacity: ".8" }}>IEEE RAS Student Branch Chapter, Informatics Institute of Technology, Colombo. IEEE Sri Lanka Section, Region 10.</p>
        </div>
        <div>
          <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", opacity: ".55", marginBottom: "14px" }}>Explore</div>
          <Link href="/competitions/micromaze" style={{ display: "block", marginBottom: "8px" }}>Competitions</Link>
          <Link href="/events" style={{ display: "block", marginBottom: "8px" }}>Events</Link>
          <Link href="/academy/esp32" style={{ display: "block", marginBottom: "8px" }}>Academy</Link>
          <Link href="/news" style={{ display: "block" }}>News</Link>
        </div>
        <div>
          <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", opacity: ".55", marginBottom: "14px" }}>Get involved</div>
          <Link href="/#join" style={{ display: "block", marginBottom: "8px" }}>Join RAS</Link>
          <Link href="/partner" style={{ display: "block", marginBottom: "8px" }}>Partner with us</Link>
          <Link href="/impact" style={{ display: "block", marginBottom: "8px" }}>Impact</Link>
          <Link href="/sign-in" style={{ display: "block" }}>Team sign-in</Link>
        </div>
        <div>
          <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", opacity: ".55", marginBottom: "14px" }}>Follow</div>
          <a href="#" style={{ display: "block", marginBottom: "8px" }}>Facebook</a>
          <a href="#" style={{ display: "block", marginBottom: "8px" }}>Instagram</a>
          <a href="#" style={{ display: "block", marginBottom: "8px" }}>LinkedIn</a>
          <a href="#" style={{ display: "block" }}>YouTube</a>
        </div>
      </div>
    </footer>
  );
}
