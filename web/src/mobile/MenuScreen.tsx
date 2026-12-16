import Link from 'next/link';
import { TabBar } from './TabBar';
import { MobileRuntime } from './MobileRuntime';

export function MenuScreen() {
  return (
    <div className="scr" data-screen="Menu">
      <header className="ab">
        <img src="/img/m/logo-white.png" alt="IEEE RAS of IIT" style={{ height: "30px", width: "auto", marginLeft: "6px" }} />
        <span style={{ flex: "1" }} />
        <button type="button" className="ib" aria-label="Search">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
        </button>
      </header>
      <main style={{ flex: "1", padding: "16px 20px 18px" }}>
        <Link href="/join" style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", gap: "14px", borderRadius: "18px", padding: "18px", background: "linear-gradient(135deg,#BA024A,#540045)", color: "#fff" }}>
          <span style={{ flex: "1" }}>
            <b className="d" style={{ display: "block", fontSize: "22px" }}>Join RAS of IIT</b>
            <span style={{ fontSize: "13.5px", color: "#f1dfea" }}>Free for IIT students</span>
          </span>
          <span style={{ width: "44px", height: "44px", borderRadius: "22px", background: "rgba(255,255,255,.16)", display: "grid", placeItems: "center", flex: "none" }}>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "10px", marginTop: "14px" }}>
          <Link href="/competitions/micromaze" style={{ background: "#161616", border: "1px solid rgba(255,255,255,.08)", borderRadius: "16px", padding: "14px", minHeight: "92px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "24px", height: "24px" }}>
              <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
            </svg>
            <b style={{ fontSize: "15.5px", color: "#fff" }}>Competitions</b>
          </Link>
          <Link href="/projects/network-hangman" style={{ background: "#161616", border: "1px solid rgba(255,255,255,.08)", borderRadius: "16px", padding: "14px", minHeight: "92px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "24px", height: "24px" }}>
              <rect x="6" y="6" width="12" height="12" rx="2" />
              <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
            </svg>
            <b style={{ fontSize: "15.5px", color: "#fff" }}>Projects</b>
          </Link>
          <Link href="/about/team" style={{ background: "#161616", border: "1px solid rgba(255,255,255,.08)", borderRadius: "16px", padding: "14px", minHeight: "92px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "24px", height: "24px" }}>
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a5 5 0 0 1 3.5 6" />
            </svg>
            <b style={{ fontSize: "15.5px", color: "#fff" }}>About us</b>
          </Link>
          <Link href="/learn" style={{ background: "#161616", border: "1px solid rgba(255,255,255,.08)", borderRadius: "16px", padding: "14px", minHeight: "92px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "24px", height: "24px" }}>
              <path d="M4 19V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h14" />
            </svg>
            <b style={{ fontSize: "15.5px", color: "#fff" }}>Academy</b>
          </Link>
          <a href="#" style={{ background: "#161616", border: "1px solid rgba(255,255,255,.08)", borderRadius: "16px", padding: "14px", minHeight: "92px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "24px", height: "24px" }}>
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
            </svg>
            <b style={{ fontSize: "15.5px", color: "#fff" }}>Impact</b>
          </a>
          <Link href="/links" style={{ background: "#161616", border: "1px solid rgba(255,255,255,.08)", borderRadius: "16px", padding: "14px", minHeight: "92px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "24px", height: "24px" }}>
              <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
            </svg>
            <b style={{ fontSize: "15.5px", color: "#fff" }}>Links</b>
          </Link>
        </div>
        <Link href="/partners" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", borderRadius: "16px", padding: "14px 16px", background: "#161616", border: "1px solid rgba(255,255,255,.08)" }}>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "24px", height: "24px" }}>
            <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
          </svg>
          <span style={{ flex: "1" }}>
            <b style={{ display: "block", fontSize: "15.5px", color: "#fff" }}>Partner with us</b>
            <span style={{ fontSize: "13px", color: "#a99ea5" }}>Sponsor an event or the year</span>
          </span>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
            <path d="M9 5l7 7-7 7" />
          </svg>
        </Link>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "10px", borderRadius: "16px", padding: "14px 16px", background: "#161616", border: "1px solid rgba(255,255,255,.08)" }}>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "24px", height: "24px" }}>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </svg>
          <span style={{ flex: "1" }}>
            <b style={{ display: "block", fontSize: "15.5px", color: "#fff" }}>Contact</b>
            <span style={{ fontSize: "13px", color: "#a99ea5" }}>[Chapter email]</span>
          </span>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
            <path d="M9 5l7 7-7 7" />
          </svg>
        </a>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" }}>
          <span className="l">Language</span>
          <div style={{ display: "flex", gap: "6px" }}>
            <span className="chip on" style={{ height: "32px", padding: "0 12px" }}>EN</span>
            <span className="chip" style={{ height: "32px", padding: "0 12px" }}>සිං</span>
            <span className="chip" style={{ height: "32px", padding: "0 12px" }}>தமிழ்</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "18px", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
          <div style={{ display: "flex", gap: "8px" }}>
            <a href="#" className="ib" aria-label="Instagram" style={{ background: "#161616" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" />
              </svg>
            </a>
            <a href="#" className="ib" aria-label="LinkedIn" style={{ background: "#161616" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" />
              </svg>
            </a>
            <a href="#" className="ib" aria-label="Facebook" style={{ background: "#161616" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
              </svg>
            </a>
          </div>
          <Link href="/team-portal" style={{ fontSize: "14px", fontWeight: "600", color: "#f07aa8", padding: "10px 4px" }}>Team sign-in</Link>
        </div>
      </main>
      <TabBar active={5} />
      <MobileRuntime />
    </div>
  );
}
