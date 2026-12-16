import Link from 'next/link';
import { DemoBanner } from './DemoBanner';
import { MobileRuntime } from './MobileRuntime';

export function AdminWriteScreen() {
  return (
    <div className="scr" data-screen="AdminWrite">
      <DemoBanner />
      <header className="ab">
        <Link href="/team-portal" className="ib" aria-label="Back">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span style={{ flex: "1", fontSize: "13.5px", color: "#a99ea5" }}>Draft · saved [time]</span>
        <button type="button" style={{ height: "38px", padding: "0 14px", borderRadius: "19px", border: "1px solid rgba(255,255,255,.12)", background: "#161616", font: "inherit", fontWeight: "600", fontSize: "13.5px", marginRight: "4px" }}>Preview</button>
      </header>
      <main style={{ flex: "1", padding: "16px 20px 24px" }}>
        <div style={{ display: "flex", gap: "6px", alignItems: "center", padding: "10px 12px", borderRadius: "12px", background: "#3a2c06", color: "#ffd56b", fontSize: "13px" }}>Locked by you. Others can read but not edit.</div>
        <div data-picture-slot="" style={{ width: "100%", aspectRatio: "16/9", borderRadius: "14px", background: "#121012", display: "grid", placeItems: "center", color: "#f07aa8", fontSize: "13px", marginTop: "14px" }}>Cover photo</div>
        <label htmlFor="w1" style={{ display: "block", fontSize: "12.5px", color: "#a99ea5", fontWeight: "600", marginTop: "16px" }}>Headline</label>
        <textarea id="w1" rows={2} style={{ width: "100%", boxSizing: "border-box", border: "0", borderBottom: "1px solid rgba(255,255,255,.12)", padding: "6px 0", font: "inherit", fontStretch: "115%", fontWeight: "650", fontSize: "24px", resize: "none", color: "#ffffff" }} defaultValue={"MicroMaze 3.0 winners: [Team name] takes the maze"} />
        <label htmlFor="w2" style={{ display: "block", fontSize: "12.5px", color: "#a99ea5", fontWeight: "600", marginTop: "14px" }}>Story</label>
        <textarea id="w2" rows={7} style={{ width: "100%", boxSizing: "border-box", border: "0", padding: "6px 0", font: "inherit", fontSize: "16px", lineHeight: "1.6", resize: "none" }} defaultValue={"[Story text. Writers type here; headings, quotes, photos and YouTube links come from the bar below.]"} />
        <div style={{ display: "flex", gap: "6px", overflowX: "auto", padding: "8px 0", borderTop: "1px solid rgba(255,255,255,.12)", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
          <span className="chip">H2</span>
          <span className="chip">Quote</span>
          <span className="chip">Photo</span>
          <span className="chip">YouTube</span>
          <span className="chip">Link</span>
        </div>
        <div style={{ marginTop: "16px", borderRadius: "14px", background: "#121012", padding: "14px" }}>
          <b style={{ fontSize: "14.5px" }}>Story details</b>
          <div className="row" style={{ borderColor: "rgba(255,255,255,.12)" }}>
            <span style={{ flex: "1", fontSize: "14.5px" }}>Section</span>
            <b style={{ fontSize: "14px" }}>Competitions</b>
          </div>
          <div className="row" style={{ borderColor: "rgba(255,255,255,.12)" }}>
            <span style={{ flex: "1", fontSize: "14.5px" }}>Linked event</span>
            <b style={{ fontSize: "14px" }}>MicroMaze 3.0</b>
          </div>
          <div className="row" style={{ border: "0" }}>
            <span style={{ flex: "1", fontSize: "14.5px" }}>Publish</span>
            <b style={{ fontSize: "14px" }}>[Date], [time]</b>
          </div>
        </div>
        <div style={{ marginTop: "14px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "14px", padding: "14px" }}>
          <b style={{ fontSize: "14.5px" }}>Editor comments</b>
          <p style={{ margin: "8px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#ddd5da" }}>
            <b>[Editor]:</b>
            {" Add the final times table and one photo of the winners."}
          </p>
        </div>
      </main>
      <div style={{ position: "sticky", bottom: "0", zIndex: "3", background: "#161616", borderTop: "1px solid rgba(255,255,255,.12)", padding: "10px 16px 22px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "10px" }}>
        <button type="button" className="btn2" style={{ fontFamily: "inherit", fontSize: "14.5px" }}>Save draft</button>
        <button type="button" className="btn" style={{ fontSize: "14.5px" }}>Send for review</button>
      </div>
      <MobileRuntime />
    </div>
  );
}
