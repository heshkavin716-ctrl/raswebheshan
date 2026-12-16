import Link from 'next/link';
import { DemoBanner } from './DemoBanner';
import { MobileRuntime } from './MobileRuntime';

export function AdminPostsScreen() {
  return (
    <div className="scr" data-screen="AdminPosts">
      <DemoBanner />
      <header className="ab" style={{ background: "#0a0a0a", color: "#fff", border: "0" }}>
        <span style={{ width: "34px", height: "34px", borderRadius: "17px", background: "#BA024A", display: "grid", placeItems: "center", fontWeight: "700", fontSize: "13px", marginLeft: "6px", flex: "none" }}>[A]</span>
        <b style={{ flex: "1", fontSize: "16px", marginLeft: "8px" }}>Social posts</b>
      </header>
      <main style={{ flex: "1", padding: "16px 20px 24px", background: "#121012" }}>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto" }}>
          <span className="chip on">TechTrek IV</span>
          <span className="chip">{"Vertex'26"}</span>
          <span className="chip">MicroMaze 3.0</span>
        </div>
        <p style={{ margin: "14px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#cdc4c9" }}>Four posts are set up when the event is saved. Dates follow the event date.</p>
        <div className="card" style={{ padding: "14px", marginTop: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b style={{ fontSize: "15.5px" }}>Announcement</b>
            <span className="pill" style={{ background: "#11301c", color: "#7fd99a" }}>Posted</span>
          </div>
          <div style={{ fontSize: "13px", color: "#a99ea5", marginTop: "4px" }}>[Date] · Facebook, Instagram, LinkedIn, YouTube, WhatsApp</div>
        </div>
        <div className="card" style={{ padding: "14px", marginTop: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b style={{ fontSize: "15.5px" }}>24-hour reminder</b>
            <span className="pill" style={{ background: "#3a2c06", color: "#ffd56b" }}>Due today</span>
          </div>
          <div style={{ fontSize: "13px", color: "#a99ea5", marginTop: "4px" }}>Today · Facebook, Instagram, LinkedIn, YouTube, WhatsApp</div>
        </div>
        <div className="card" style={{ padding: "14px", marginTop: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b style={{ fontSize: "15.5px" }}>Sponsor thank-you</b>
            <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>Draft</span>
          </div>
          <div style={{ fontSize: "13px", color: "#a99ea5", marginTop: "4px" }}>[Date] · Facebook, Instagram, LinkedIn, YouTube, WhatsApp</div>
        </div>
        <div className="card" style={{ padding: "14px", marginTop: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b style={{ fontSize: "15.5px" }}>Recap</b>
            <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>Not started</span>
          </div>
          <div style={{ fontSize: "13px", color: "#a99ea5", marginTop: "4px" }}>[Date] · Facebook, Instagram, LinkedIn, YouTube, WhatsApp</div>
        </div>
        <div style={{ marginTop: "20px", background: "#161616", borderRadius: "16px", overflow: "hidden" }}>
          <img src="/img/m/robotnexus2.jpg" alt="" style={{ width: "100%", height: "190px", objectFit: "cover", display: "block" }} />
          <div style={{ padding: "14px" }}>
            <span className="l">{"Today's post"}</span>
            <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "1.5" }}>24 hours to go. Bring your robot to the check-in desk by [time].</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "8px", marginTop: "14px" }}>
              <button type="button" className="btn" style={{ fontSize: "14px", minHeight: "46px" }}>Copy caption</button>
              <button type="button" className="btn2" style={{ fontFamily: "inherit", fontSize: "14px", minHeight: "46px" }}>Save image</button>
            </div>
            <button type="button" style={{ marginTop: "8px", width: "100%", minHeight: "46px", border: "0", borderRadius: "12px", background: "#121012", font: "inherit", fontWeight: "600", color: "#f07aa8" }}>Mark as posted</button>
          </div>
        </div>
      </main>
      <nav className="tb" aria-label="Team tools">
        <Link href="/team-portal">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 11l9-7 9 7v9H3z" />
          </svg>
          Today
        </Link>
        <Link href="/team-portal/write">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4" />
          </svg>
          Stories
        </Link>
        <Link href="/events">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 5h18v16H3zM3 10h18M8 3v4M16 3v4" />
          </svg>
          Events
        </Link>
        <Link href="/team-portal/posts" className="on" aria-current="page">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4h16v12H8l-4 4z" />
          </svg>
          Posts
        </Link>
        <Link href="/">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
          </svg>
          Site
        </Link>
      </nav>
      <MobileRuntime />
    </div>
  );
}
