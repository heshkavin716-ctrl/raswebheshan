import Link from 'next/link';
import { TabBar } from './TabBar';
import { MobileRuntime } from './MobileRuntime';

export function NewsScreen() {
  return (
    <div className="scr" data-screen="News">
      <header className="ab">
        <h1 className="d" style={{ fontSize: "24px", margin: "0 0 0 10px", flex: "1", color: "#ffffff" }}>Newsroom</h1>
        <button type="button" className="ib" aria-label="Search news">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
        </button>
      </header>
      <main style={{ flex: "1" }}>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", padding: "14px 20px 4px" }}>
          <span className="chip on">Latest</span>
          <span className="chip">Competitions</span>
          <span className="chip">Workshops</span>
          <span className="chip">Outreach</span>
          <span className="chip">Members</span>
        </div>
        <section style={{ padding: "12px 20px 0" }}>
          <Link href="/news/micromaze-3-winners" style={{ display: "block" }}>
            <img src="/img/e/micromaze3_poster.jpg" alt="" style={{ width: "100%", height: "220px", objectFit: "cover", objectPosition: "50% 15%", borderRadius: "16px", display: "block" }} />
            <div style={{ fontSize: "12.5px", fontWeight: "700", color: "#ff5c96", marginTop: "12px" }}>Competitions · Sep 2026</div>
            <h2 className="d" style={{ fontSize: "26px", margin: "6px 0 8px", color: "#ffffff" }}>MicroMaze 3.0: Team Kaetha Karuwo takes first place</h2>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#cdc4c9" }}>{"University of Moratuwa won the speed-race final at IIT GP Square on 20 September. Robo-tikka from Kelaniya and J'nova from Sri Jayewardenepura came next."}</p>
            <div style={{ fontSize: "13px", color: "#a99ea5", marginTop: "8px" }}>IEEE RAS of IIT</div>
          </Link>
        </section>
        <section style={{ padding: "18px 20px 0" }}>
          <Link href="/news/vertex-26-partner-thanks" style={{ display: "flex", gap: "12px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.12)" }}>
            <span style={{ flex: "1" }}>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>Events</span>
              <b style={{ display: "block", fontSize: "16px", lineHeight: "1.3", marginTop: "4px" }}>{"Vertex'26: thank you to our partners"}</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Dec 2026</span>
            </span>
            <img src="/img/e/vertex26_poster.jpg" alt="" style={{ width: "92px", height: "92px", objectFit: "cover", borderRadius: "12px", flex: "none" }} />
          </Link>
          <Link href="/news/techtrek-iv-registration" style={{ display: "flex", gap: "12px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.12)" }}>
            <span style={{ flex: "1" }}>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>Announcements</span>
              <b style={{ display: "block", fontSize: "16px", lineHeight: "1.3", marginTop: "4px" }}>TechTrek IV registration is open for RAS members</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>13 Nov 2026</span>
            </span>
            <img src="/img/m/gen-techtrek4.svg" alt="" style={{ width: "92px", height: "92px", objectFit: "cover", borderRadius: "12px", flex: "none" }} />
          </Link>
          <Link href="/news/best-volunteers-2025-26" style={{ display: "flex", gap: "12px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.12)" }}>
            <span style={{ flex: "1" }}>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>Members</span>
              <b style={{ display: "block", fontSize: "16px", lineHeight: "1.3", marginTop: "4px" }}>Best Volunteers of the Year 2025/26</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>7 Nov 2026</span>
            </span>
            <div style={{ width: "92px", height: "92px", objectFit: "cover", borderRadius: "12px", flex: "none", background: "linear-gradient(to top,#BA024A,#540045)", display: "grid", placeItems: "center", color: "#fff", fontWeight: "800", fontSize: "13px" }}>25/26</div>
          </Link>
          <Link href="/news/robotnexus-3-foundation-of-goodness" style={{ display: "flex", gap: "12px", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.12)", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
            <span style={{ flex: "1" }}>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>Outreach</span>
              <b style={{ display: "block", fontSize: "16px", lineHeight: "1.3", marginTop: "4px" }}>RobotNexus 3.0 takes robotics to Foundation of Goodness</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>6 Jun 2026</span>
            </span>
            <img src="/img/e/robotnexus3_poster.jpg" alt="" style={{ width: "92px", height: "92px", objectFit: "cover", borderRadius: "12px", flex: "none" }} />
          </Link>
        </section>
        <div style={{ padding: "16px 20px 24px" }}>
          <button type="button" className="btn2" style={{ width: "100%", fontFamily: "inherit" }}>Load more stories</button>
        </div>
      </main>
      <TabBar active={4} />
      <MobileRuntime />
    </div>
  );
}
