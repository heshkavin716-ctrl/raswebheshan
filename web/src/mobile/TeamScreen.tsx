import Link from 'next/link';
import { TabBar } from './TabBar';
import { MobileRuntime } from './MobileRuntime';

export function TeamScreen() {
  return (
    <div className="scr" data-screen="Team">
      <header className="ab">
        <Link href="/more" className="ib" aria-label="Back">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <h1 className="d" style={{ fontSize: "22px", margin: "0", flex: "1", color: "#ffffff" }}>About and team</h1>
      </header>
      <main style={{ flex: "1" }}>
        <section style={{ padding: "16px 20px 0" }}>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#ddd5da" }}>IEEE RAS student chapter at IIT, Colombo. Competitions, build camps and school sessions.</p>
          <div style={{ display: "flex", gap: "8px", marginTop: "14px", overflowX: "auto" }}>
            <span className="chip on">2027 committee</span>
            <span className="chip">2026</span>
            <span className="chip">Alumni</span>
          </div>
        </section>
        <section style={{ padding: "16px 20px 0", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "12px" }}>
          <a href="#" className="card" style={{ display: "block" }}>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1/1", background: "#121012", display: "grid", placeItems: "center", fontSize: "12px", color: "#f07aa8" }}>Photo</div>
            <div style={{ padding: "10px 12px 12px" }}>
              <b style={{ display: "block", fontSize: "15px" }}>[Name]</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Chair</span>
            </div>
          </a>
          <a href="#" className="card" style={{ display: "block" }}>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1/1", background: "#121012", display: "grid", placeItems: "center", fontSize: "12px", color: "#f07aa8" }}>Photo</div>
            <div style={{ padding: "10px 12px 12px" }}>
              <b style={{ display: "block", fontSize: "15px" }}>[Name]</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Vice chair</span>
            </div>
          </a>
          <a href="#" className="card" style={{ display: "block" }}>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1/1", background: "#121012", display: "grid", placeItems: "center", fontSize: "12px", color: "#f07aa8" }}>Photo</div>
            <div style={{ padding: "10px 12px 12px" }}>
              <b style={{ display: "block", fontSize: "15px" }}>[Name]</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Secretary</span>
            </div>
          </a>
          <a href="#" className="card" style={{ display: "block" }}>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1/1", background: "#121012", display: "grid", placeItems: "center", fontSize: "12px", color: "#f07aa8" }}>Photo</div>
            <div style={{ padding: "10px 12px 12px" }}>
              <b style={{ display: "block", fontSize: "15px" }}>[Name]</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Treasurer</span>
            </div>
          </a>
          <a href="#" className="card" style={{ display: "block" }}>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1/1", background: "#121012", display: "grid", placeItems: "center", fontSize: "12px", color: "#f07aa8" }}>Photo</div>
            <div style={{ padding: "10px 12px 12px" }}>
              <b style={{ display: "block", fontSize: "15px" }}>[Name]</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Webmaster</span>
            </div>
          </a>
          <a href="#" className="card" style={{ display: "block" }}>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1/1", background: "#121012", display: "grid", placeItems: "center", fontSize: "12px", color: "#f07aa8" }}>Photo</div>
            <div style={{ padding: "10px 12px 12px" }}>
              <b style={{ display: "block", fontSize: "15px" }}>[Name]</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Media lead</span>
            </div>
          </a>
        </section>
        <section style={{ padding: "22px 20px 0" }}>
          <span className="l">Our story</span>
          <a href="#" className="row">
            <b style={{ flex: "1", fontSize: "15.5px" }}>History of the chapter</b>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#" className="row">
            <b style={{ flex: "1", fontSize: "15.5px" }}>Impact: schools and workshops</b>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#" className="row" style={{ border: "0" }}>
            <b style={{ flex: "1", fontSize: "15.5px" }}>Volunteers and contributors</b>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </section>
        <div style={{ padding: "12px 20px 24px" }}>
          <Link href="/join" className="btn">Join the chapter</Link>
        </div>
      </main>
      <TabBar active={5} />
      <MobileRuntime />
    </div>
  );
}
