import Link from 'next/link';
import { MobileRuntime } from './MobileRuntime';

export function LinksScreen() {
  return (
    <div className="scr" data-screen="Links">
      <main style={{ flex: "1", background: "#540045", color: "#fff", padding: "48px 22px 30px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <img src="/img/m/logo-white.png" alt="IEEE RAS of IIT" style={{ height: "64px", width: "auto" }} />
        <b className="d" style={{ fontSize: "25px", marginTop: "16px" }}>IEEE RAS of IIT</b>
        <span style={{ fontSize: "14px", color: "#f1dfea", marginTop: "6px" }}>Robotics and automation, built at IIT</span>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "10px", marginTop: "28px" }}>
          <Link href="/events/techtrek-4/register" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "14px", fontWeight: "700", fontSize: "15.5px", background: "#161616", color: "#f07aa8" }}>Register: TechTrek IV</Link>
          <Link href="/competitions/micromaze" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "14px", fontWeight: "700", fontSize: "15.5px", border: "1.5px solid rgba(255,255,255,.55)", color: "#fff" }}>MicroMaze 3.0 results</Link>
          <Link href="/news" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "14px", fontWeight: "700", fontSize: "15.5px", border: "1.5px solid rgba(255,255,255,.55)", color: "#fff" }}>Latest news</Link>
          <Link href="/learn" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "14px", fontWeight: "700", fontSize: "15.5px", border: "1.5px solid rgba(255,255,255,.55)", color: "#fff" }}>Start learning robotics</Link>
          <Link href="/partners" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "14px", fontWeight: "700", fontSize: "15.5px", border: "1.5px solid rgba(255,255,255,.55)", color: "#fff" }}>Partner with us</Link>
        </div>
        <div style={{ display: "flex", gap: "18px", marginTop: "auto", paddingTop: "26px", fontSize: "13.5px", fontWeight: "600", color: "#f1dfea" }}>
          <a href="#">Facebook</a>
          <a href="#">LinkedIn</a>
          <a href="#">YouTube</a>
          <a href="#">WhatsApp</a>
        </div>
        <span style={{ fontSize: "12px", color: "#d8bfcd", marginTop: "10px" }}>The top link follows the next event by itself</span>
      </main>
      <MobileRuntime />
    </div>
  );
}
