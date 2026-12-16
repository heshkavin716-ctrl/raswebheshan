import Link from 'next/link';
import { DemoBanner } from './DemoBanner';
import { MobileRuntime } from './MobileRuntime';

export function AdminHomeScreen() {
  return (
    <div className="scr" data-screen="AdminHome">
      <DemoBanner />
      <header className="ab" style={{ background: "#0a0a0a", color: "#fff", border: "0" }}>
        <span style={{ width: "34px", height: "34px", borderRadius: "17px", background: "#BA024A", display: "grid", placeItems: "center", fontWeight: "700", fontSize: "13px", marginLeft: "6px", flex: "none" }}>[A]</span>
        <b style={{ flex: "1", fontSize: "16px", marginLeft: "8px" }}>RAS team</b>
        <span className="pill" style={{ background: "#2b282a", color: "#ffb3cf", marginRight: "8px" }}>Editor · Admin</span>
      </header>
      <main style={{ flex: "1", padding: "18px 20px 24px", background: "#121012" }}>
        <h1 className="d" style={{ fontSize: "26px", margin: "0", color: "#ffffff" }}>Good morning, [Name]</h1>
        <p style={{ margin: "6px 0 0", fontSize: "14.5px", color: "#cdc4c9" }}>3 things need you today.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "10px", marginTop: "16px" }}>
          <Link href="/team-portal/write" style={{ background: "#161616", borderRadius: "14px", padding: "14px" }}>
            <b className="d" style={{ fontSize: "28px", color: "#ff5c96", display: "block" }}>2</b>
            <span style={{ fontSize: "13px", color: "#cdc4c9" }}>Stories to review</span>
          </Link>
          <Link href="/team-portal/posts" style={{ background: "#161616", borderRadius: "14px", padding: "14px" }}>
            <b className="d" style={{ fontSize: "28px", color: "#ff5c96", display: "block" }}>1</b>
            <span style={{ fontSize: "13px", color: "#cdc4c9" }}>Post due today</span>
          </Link>
          <a href="#" style={{ background: "#161616", borderRadius: "14px", padding: "14px" }}>
            <b className="d" style={{ fontSize: "28px", color: "#f07aa8", display: "block" }}>[N]</b>
            <span style={{ fontSize: "13px", color: "#cdc4c9" }}>New registrations</span>
          </a>
          <a href="#" style={{ background: "#161616", borderRadius: "14px", padding: "14px" }}>
            <b className="d" style={{ fontSize: "28px", color: "#f07aa8", display: "block" }}>[N]</b>
            <span style={{ fontSize: "13px", color: "#cdc4c9" }}>Sponsor inquiries</span>
          </a>
        </div>
        <h2 style={{ fontSize: "15px", margin: "22px 0 8px", color: "#f07aa8" }}>Needs you</h2>
        <div style={{ background: "#161616", borderRadius: "14px", padding: "0 14px" }}>
          <Link href="/team-portal/write" className="row">
            <span style={{ flex: "1" }}>
              <b style={{ fontSize: "15px" }}>MicroMaze 3.0 winners</b>
              <br />
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Review · from [Writer]</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link href="/team-portal/posts" className="row">
            <span style={{ flex: "1" }}>
              <b style={{ fontSize: "15px" }}>24-hour reminder, RobotNexus</b>
              <br />
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Post today · Media</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <a href="#" className="row" style={{ border: "0" }}>
            <span style={{ flex: "1" }}>
              <b style={{ fontSize: "15px" }}>{"Vertex'26 kit ends in 3 days"}</b>
              <br />
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Extend or let it end</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <h2 style={{ fontSize: "15px", margin: "22px 0 8px", color: "#f07aa8" }}>Quick actions</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "10px" }}>
          <Link href="/team-portal/write" className="btn" style={{ fontSize: "14.5px" }}>New story</Link>
          <a href="#" className="btn2" style={{ fontSize: "14.5px" }}>New event</a>
          <a href="#" className="btn2" style={{ fontSize: "14.5px" }}>Upload photos</a>
          <a href="#" className="btn2" style={{ fontSize: "14.5px" }}>Invite a volunteer</a>
        </div>
        <p style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.5", margin: "18px 0 0" }}>Big jobs like sponsor deals and roles stay on the desktop admin. The phone covers what people do on the go.</p>
      </main>
      <nav className="tb" aria-label="Team tools">
        <Link href="/team-portal" className="on" aria-current="page">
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
        <Link href="/team-portal/posts">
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
