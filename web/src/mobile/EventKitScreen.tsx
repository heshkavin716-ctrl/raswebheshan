import Link from 'next/link';
import { MobileRuntime } from './MobileRuntime';

export function EventKitScreen() {
  return (
    <div className="scr" data-screen="EventKit">
      <header className="ab">
        <Link href="/events/vertex-26" className="ib" aria-label="Back to event">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <b style={{ flex: "1", fontSize: "16px" }}>Event kit</b>
        <button type="button" className="ib" aria-label="Copy kit link">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" />
          </svg>
        </button>
      </header>
      <main style={{ flex: "1", padding: "18px 20px 24px" }}>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>Link only</span>
          <span className="pill" style={{ background: "#3a2c06", color: "#ffd56b" }}>Ends [date]</span>
        </div>
        <h1 className="d" style={{ fontSize: "30px", margin: "12px 0 6px", color: "#ffffff" }}>{"Vertex'26 kit"}</h1>
        <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#cdc4c9" }}>Everything for the workshop in one place. Hidden from Google, open to anyone with this link.</p>
        <div style={{ marginTop: "12px" }}>
          <a href="#" className="row" style={{ minHeight: "64px" }}>
            <span style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#121012", color: "#ff5c96", display: "grid", placeItems: "center", flex: "none" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
              </svg>
            </span>
            <span style={{ flex: "1" }}>
              <b style={{ display: "block", fontSize: "15.5px" }}>Code repository</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>GitHub · updated [date]</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b", width: "18px", height: "18px" }}>
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
          <a href="#" className="row" style={{ minHeight: "64px" }}>
            <span style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#121012", color: "#ff5c96", display: "grid", placeItems: "center", flex: "none" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4h16v12H4zM12 16v4M8 20h8" />
              </svg>
            </span>
            <span style={{ flex: "1" }}>
              <b style={{ display: "block", fontSize: "15.5px" }}>Slides</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>PDF · [N] pages</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b", width: "18px", height: "18px" }}>
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
          <a href="#" className="row" style={{ minHeight: "64px" }}>
            <span style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#121012", color: "#ff5c96", display: "grid", placeItems: "center", flex: "none" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h7l2 2h9v11H3z" />
              </svg>
            </span>
            <span style={{ flex: "1" }}>
              <b style={{ display: "block", fontSize: "15.5px" }}>Wiring diagrams</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Folder · [N] files</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b", width: "18px", height: "18px" }}>
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
          <a href="#" className="row" style={{ minHeight: "64px" }}>
            <span style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#121012", color: "#ff5c96", display: "grid", placeItems: "center", flex: "none" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3h9l4 4v14H6zM14 3v5h5" />
              </svg>
            </span>
            <span style={{ flex: "1" }}>
              <b style={{ display: "block", fontSize: "15.5px" }}>Rules and judging</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>PDF · [N] pages</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b", width: "18px", height: "18px" }}>
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
          <a href="#" className="row" style={{ minHeight: "64px" }}>
            <span style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#121012", color: "#ff5c96", display: "grid", placeItems: "center", flex: "none" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18v12H3zM10 9v6l5-3z" />
              </svg>
            </span>
            <span style={{ flex: "1" }}>
              <b style={{ display: "block", fontSize: "15.5px" }}>Recording</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>YouTube · [N] min</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b", width: "18px", height: "18px" }}>
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
        </div>
        <div style={{ marginTop: "24px", border: "1px dashed rgba(255,255,255,.12)", borderRadius: "16px", padding: "18px", textAlign: "center" }}>
          <span className="l">When a kit ends</span>
          <b style={{ display: "block", fontSize: "17px", marginTop: "10px" }}>This kit has ended</b>
          <p style={{ margin: "6px 0 12px", fontSize: "14px", color: "#cdc4c9", lineHeight: "1.5" }}>The files for MicroMaze 2.0 are no longer shared. See the event page for results and photos.</p>
          <Link href="/events/vertex-26" className="btn2" style={{ minHeight: "46px", fontSize: "14.5px" }}>Go to the event page</Link>
        </div>
      </main>
      <MobileRuntime />
    </div>
  );
}
