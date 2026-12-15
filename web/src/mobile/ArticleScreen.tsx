import Link from 'next/link';
import { TabBar } from './TabBar';
import { MobileRuntime } from './MobileRuntime';

export function ArticleScreen() {
  return (
    <div className="scr" data-screen="Article">
      <header className="ab">
        <Link href="/news" className="ib" aria-label="Back to news">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span style={{ flex: "1", fontSize: "14px", color: "#bdb3b9" }}>News · Competitions</span>
        <button type="button" className="ib" aria-label="Share story">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v13M7 8l5-5 5 5M5 14v6h14v-6" />
          </svg>
        </button>
      </header>
      <main style={{ flex: "1" }}>
        <article>
          <div style={{ padding: "18px 20px 0" }}>
            <h1 className="d" style={{ fontSize: "31px", color: "#ffffff", margin: "0 0 12px" }}>MicroMaze 3.0 winners: [Team name] takes the maze</h1>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.5", color: "#cdc4c9" }}>[Standfirst: who won, against how many teams, and what made the winning run stand out.]</p>
            <a href="#" style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "16px", fontSize: "13px", color: "#bdb3b9" }}>
              <span style={{ width: "36px", height: "36px", borderRadius: "18px", background: "#2a2027", display: "grid", placeItems: "center", fontWeight: "700", color: "#f07aa8" }}>[A]</span>
              <span>
                <b style={{ color: "#f2eef0" }}>[Author name]</b>
                {" · Writer"}
                <br />
                [Date] · 3 min read
              </span>
            </a>
          </div>
          <figure style={{ margin: "18px 0 0" }}>
            <img src="/img/e/micromaze3_gallery1.jpg" alt="MicroMaze 3.0 finals" style={{ width: "100%", height: "250px", objectFit: "cover", display: "block" }} />
            <figcaption style={{ padding: "8px 20px 0", fontSize: "12.5px", color: "#a99ea5" }}>[Photo caption] · Photo: [Media team]</figcaption>
          </figure>
          <div style={{ padding: "16px 20px 0", fontSize: "17px", lineHeight: "1.7", color: "#ece6e9" }}>
            <p style={{ margin: "0 0 16px" }}>[Opening paragraph of the story.]</p>
            <p style={{ margin: "0 0 16px" }}>[Second paragraph: how the finals went, with a quote from the winning team.]</p>
            <blockquote style={{ margin: "0 0 16px", padding: "4px 0 4px 16px", borderLeft: "4px solid #BA024A", fontSize: "19px", lineHeight: "1.45", fontStretch: "110%", fontWeight: "600", color: "#f07aa8" }}>{"\"[Quote from a team member.]\""}</blockquote>
            <h2 className="d" style={{ fontSize: "22px", margin: "22px 0 10px", color: "#ffffff" }}>Full results</h2>
          </div>
          <div style={{ padding: "0 20px" }}>
            <div style={{ border: "1px solid rgba(255,255,255,.12)", borderRadius: "14px", overflow: "hidden", fontSize: "14.5px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "36px minmax(0,1fr) 72px", padding: "10px 12px", background: "#121012", fontWeight: "700", fontSize: "12.5px", color: "#f07aa8" }}>
                <span>#</span>
                <span>Team</span>
                <span style={{ textAlign: "right" }}>Time</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "36px minmax(0,1fr) 72px", padding: "12px", borderTop: "1px solid rgba(255,255,255,.12)" }}>
                <b>1</b>
                <span>[Team name]</span>
                <span style={{ textAlign: "right" }}>[0:00]</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "36px minmax(0,1fr) 72px", padding: "12px", borderTop: "1px solid rgba(255,255,255,.12)" }}>
                <b>2</b>
                <span>[Team name]</span>
                <span style={{ textAlign: "right" }}>[0:00]</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "36px minmax(0,1fr) 72px", padding: "12px", borderTop: "1px solid rgba(255,255,255,.12)" }}>
                <b>3</b>
                <span>[Team name]</span>
                <span style={{ textAlign: "right" }}>[0:00]</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "18px" }}>
              <span className="chip">MicroMaze</span>
              <span className="chip">Micromouse</span>
              <span className="chip">Results</span>
            </div>
          </div>
        </article>
        <section style={{ margin: "24px 20px 0", padding: "16px", borderRadius: "16px", background: "#121012" }}>
          <span className="l">Related</span>
          <Link href="/competitions/micromaze" className="row" style={{ borderColor: "rgba(255,255,255,.12)" }}>
            <b style={{ flex: "1", fontSize: "15px" }}>MicroMaze competition page</b>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link href="/learn/esp32" className="row" style={{ border: "0" }}>
            <b style={{ flex: "1", fontSize: "15px" }}>Guide: build your first micromouse</b>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </section>
        <div style={{ padding: "16px 20px 24px" }}>
          <Link href="/join" className="btn">Join RAS and build one</Link>
        </div>
      </main>
      <TabBar active={4} />
      <MobileRuntime />
    </div>
  );
}
