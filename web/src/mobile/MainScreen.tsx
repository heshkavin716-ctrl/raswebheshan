import Link from 'next/link';
import { TabBar } from './TabBar';
import { MobileRuntime } from './MobileRuntime';

export function MainScreen() {
  return (
    <div className="scr" data-screen="Main">
      <header className="ab">
        <img src="/img/m/logo-white.png" alt="IEEE RAS of IIT" style={{ height: "30px", width: "auto", marginLeft: "6px" }} />
        <span style={{ flex: "1" }} />
        <Link href="/news" className="ib bell" aria-label="News, 3 new" style={{ position: "relative" }}>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
          <span style={{ position: "absolute", top: "9px", right: "10px", width: "9px", height: "9px", borderRadius: "5px", background: "#ff5c96", boxShadow: "0 0 0 2px #0F0F0F" }} />
        </Link>
        <button type="button" className="ib" aria-label="Search">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
        </button>
        <Link href="/join" style={{ height: "36px", padding: "0 14px", borderRadius: "18px", background: "#540045", color: "#fff", fontWeight: "700", fontSize: "13.5px", display: "flex", alignItems: "center" }}>Join</Link>
      </header>
      <main style={{ flex: "1" }}>
        <section style={{ padding: "10px 0 4px" }}>
          <div style={{ display: "flex", gap: "14px", overflowX: "auto", padding: "4px 16px 8px" }}>
            <Link href="/news/micromaze-3-winners" className="story" style={{ flex: "0 0 68px", textAlign: "center" }}>
              <span className="ring" style={{ display: "block", width: "68px", height: "68px", borderRadius: "34px", padding: "3px", background: "conic-gradient(#ff5c96,#BA024A,#540045,#ff5c96)", boxSizing: "border-box" }}>
                <img src="/img/e/micromaze3_poster.jpg" alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", display: "block", border: "2px solid #0F0F0F", boxSizing: "border-box" }} />
              </span>
              <span style={{ display: "block", marginTop: "6px", fontSize: "11.5px", fontWeight: "600", color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Results</span>
            </Link>
            <Link href="/news/techtrek-iv-registration" className="story" style={{ flex: "0 0 68px", textAlign: "center" }}>
              <span className="ring" style={{ display: "block", width: "68px", height: "68px", borderRadius: "34px", padding: "3px", background: "conic-gradient(#ff5c96,#BA024A,#540045,#ff5c96)", boxSizing: "border-box" }}>
                <img src="/img/m/gen-techtrek4.svg" alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", display: "block", border: "2px solid #0F0F0F", boxSizing: "border-box" }} />
              </span>
              <span style={{ display: "block", marginTop: "6px", fontSize: "11.5px", fontWeight: "600", color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>TechTrek IV</span>
            </Link>
            <Link href="/news/vertex-26-partner-thanks" className="story" style={{ flex: "0 0 68px", textAlign: "center" }}>
              <span className="ring" style={{ display: "block", width: "68px", height: "68px", borderRadius: "34px", padding: "3px", background: "conic-gradient(#ff5c96,#BA024A,#540045,#ff5c96)", boxSizing: "border-box" }}>
                <img src="/img/e/vertex26_poster.jpg" alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", display: "block", border: "2px solid #0F0F0F", boxSizing: "border-box" }} />
              </span>
              <span style={{ display: "block", marginTop: "6px", fontSize: "11.5px", fontWeight: "600", color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{"Vertex'26"}</span>
            </Link>
            <Link href="/events" className="story" style={{ flex: "0 0 68px", textAlign: "center" }}>
              <span className="ring" style={{ display: "block", width: "68px", height: "68px", borderRadius: "34px", padding: "3px", background: "rgba(255,255,255,.18)", boxSizing: "border-box" }}>
                <img src="/img/m/techtrek2.jpg" alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", display: "block", border: "2px solid #0F0F0F", boxSizing: "border-box" }} />
              </span>
              <span style={{ display: "block", marginTop: "6px", fontSize: "11.5px", fontWeight: "600", color: "#a99ea5", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Photos</span>
            </Link>
            <Link href="/about/team" className="story" style={{ flex: "0 0 68px", textAlign: "center" }}>
              <span className="ring" style={{ display: "block", width: "68px", height: "68px", borderRadius: "34px", padding: "3px", background: "rgba(255,255,255,.18)", boxSizing: "border-box" }}>
                <img src="/img/m/tracktion.jpg" alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", display: "block", border: "2px solid #0F0F0F", boxSizing: "border-box" }} />
              </span>
              <span style={{ display: "block", marginTop: "6px", fontSize: "11.5px", fontWeight: "600", color: "#a99ea5", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Team</span>
            </Link>
          </div>
        </section>
        <section className="hero" style={{ position: "relative", overflow: "hidden", background: "linear-gradient(to top,#BA024A 0%,#540045 100%)", color: "#fff", padding: "30px 20px 26px" }}>
          <span className="hdots" aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "radial-gradient(rgba(255,255,255,.16) 1.2px,transparent 1.4px)", backgroundSize: "18px 18px", WebkitMaskImage: "linear-gradient(120deg,transparent 30%,#000 100%)", maskImage: "linear-gradient(120deg,transparent 30%,#000 100%)" }} />
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: "11.5px", letterSpacing: ".14em", textTransform: "uppercase", fontWeight: "700", color: "#ffb3cf" }}>IEEE RAS · IIT Colombo</div>
            <h1 className="d" style={{ fontSize: "40px", margin: "12px 0 12px" }}>Robotics, built at IIT.</h1>
            <p style={{ fontSize: "16px", lineHeight: "1.5", margin: "0", color: "#f1dfea" }}>Build camps, national competitions and hands-on guides.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "10px", marginTop: "22px" }}>
              <Link href="/events" className="btn">{"What's next"}</Link>
              <Link href="/learn" className="btn2" style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,.55)" }}>Start learning</Link>
            </div>
          </div>
        </section>
        <section style={{ padding: "20px 0 4px" }}>
          <div style={{ padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="l">Latest news</span>
            <Link href="/news" style={{ fontSize: "14px", fontWeight: "600", color: "#f07aa8" }}>Newsroom</Link>
          </div>
          <div style={{ display: "flex", gap: "12px", overflowX: "auto", padding: "12px 20px 4px" }}>
            <Link href="/news/micromaze-3-winners" style={{ flex: "0 0 240px", borderRadius: "16px", overflow: "hidden", background: "#161616", border: "1px solid rgba(255,255,255,.08)" }}>
              <div style={{ position: "relative" }}>
                <span className="fx" style={{ width: "240px", "--sd": "1.8s" } as React.CSSProperties}>
                  <img src="/img/e/micromaze3_poster.jpg" alt="" style={{ width: "240px", height: "136px", objectFit: "cover", display: "block" }} />
                </span>
                <span className="pill" style={{ position: "absolute", left: "10px", top: "10px", background: "rgba(15,15,15,.75)", color: "#fff" }}>Results</span>
              </div>
              <div style={{ padding: "12px 14px 14px" }}>
                <b style={{ display: "block", fontSize: "15.5px", lineHeight: "1.3", color: "#fff" }}>Team Kaetha Karuwo wins MicroMaze 3.0</b>
                <span style={{ display: "block", marginTop: "6px", fontSize: "12.5px", color: "#a99ea5" }}>Sep 2026</span>
              </div>
            </Link>
            <Link href="/news/vertex-26-partner-thanks" style={{ flex: "0 0 240px", borderRadius: "16px", overflow: "hidden", background: "#161616", border: "1px solid rgba(255,255,255,.08)" }}>
              <div style={{ position: "relative" }}>
                <span className="fx" style={{ width: "240px", "--sd": "0s" } as React.CSSProperties}>
  <img src="/img/e/vertex26_poster.jpg" alt="" style={{ width: "240px", height: "136px", objectFit: "cover", display: "block" }} />
</span>
                <span className="pill" style={{ position: "absolute", left: "10px", top: "10px", background: "rgba(15,15,15,.75)", color: "#fff" }}>Event</span>
              </div>
              <div style={{ padding: "12px 14px 14px" }}>
                <b style={{ display: "block", fontSize: "15.5px", lineHeight: "1.3", color: "#fff" }}>{"Vertex'26: thank you to our partners"}</b>
                <span style={{ display: "block", marginTop: "6px", fontSize: "12.5px", color: "#a99ea5" }}>Dec 2026</span>
              </div>
            </Link>
            <Link href="/news/techtrek-iv-registration" style={{ flex: "0 0 240px", borderRadius: "16px", overflow: "hidden", background: "#161616", border: "1px solid rgba(255,255,255,.08)" }}>
              <div style={{ position: "relative" }}>
                <span className="fx" style={{ width: "240px", "--sd": "0s" } as React.CSSProperties}>
                  <img src="/img/m/gen-techtrek4.svg" alt="" style={{ width: "240px", height: "136px", objectFit: "cover", display: "block" }} />
                </span>
                <span className="pill" style={{ position: "absolute", left: "10px", top: "10px", background: "rgba(15,15,15,.75)", color: "#fff" }}>Announcement</span>
              </div>
              <div style={{ padding: "12px 14px 14px" }}>
                <b style={{ display: "block", fontSize: "15.5px", lineHeight: "1.3", color: "#fff" }}>TechTrek IV registration is open</b>
                <span style={{ display: "block", marginTop: "6px", fontSize: "12.5px", color: "#a99ea5" }}>13 Nov 2026</span>
              </div>
            </Link>
          </div>
        </section>
        <section style={{ margin: "18px 20px 0", padding: "14px 16px", borderRadius: "18px", background: "#161616", border: "1px solid rgba(255,255,255,.08)", display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ flex: "1" }}>
            <span className="l">Next up</span>
            <b style={{ display: "block", fontSize: "16px", color: "#fff", marginTop: "4px" }}>TechTrek IV</b>
          </span>
          <span style={{ display: "flex", gap: "6px", textAlign: "center" }}>
            <span style={{ background: "#0a0a0a", borderRadius: "10px", padding: "6px 8px", minWidth: "42px" }}>
              <b className="d" style={{ display: "block", fontSize: "20px", color: "#fff" }}>13</b>
              <span style={{ fontSize: "10.5px", color: "#a99ea5" }}>Nov, opened</span>
            </span>
            <span style={{ background: "#0a0a0a", borderRadius: "10px", padding: "6px 8px", minWidth: "42px" }}>
              <b className="d" style={{ display: "block", fontSize: "20px", color: "#fff" }}>RAS</b>
              <span style={{ fontSize: "10.5px", color: "#a99ea5" }}>members</span>
            </span>
          </span>
        </section>
        <section style={{ padding: "24px 0 4px" }}>
          <div style={{ padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="l">Latest events</span>
            <Link href="/events" style={{ fontSize: "14px", fontWeight: "600", color: "#f07aa8" }}>All events</Link>
          </div>
          <div style={{ display: "flex", gap: "12px", overflowX: "auto", padding: "12px 20px 6px" }}>
            <Link href="/events/vertex-26" className="evc" style={{ flex: "0 0 270px", position: "relative", borderRadius: "22px", overflow: "hidden", display: "block", height: "340px", background: "#161616" }}>
              <span className="fx" style={{ height: "100%", "--sd": "0s" } as React.CSSProperties}>
  <img src="/img/e/vertex26_poster.jpg" alt="Vertex'26 poster" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
</span>
              <span style={{ position: "absolute", inset: "0", background: "linear-gradient(to top,rgba(10,10,10,.95) 0%,rgba(10,10,10,.2) 55%,transparent 100%)" }} />
              <span className="pill" style={{ position: "absolute", left: "14px", top: "14px", background: "#BA024A", color: "#fff" }}>Results coming soon</span>
              <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", fontWeight: "700", color: "#ff8fb8" }}>IoT and robotics</span>
                <b className="d" style={{ display: "block", fontSize: "26px", color: "#fff", marginTop: "4px" }}>{"Vertex'26"}</b>
                <span style={{ display: "block", fontSize: "13px", color: "#cdc4c9", marginTop: "4px" }}>5 Dec 2026</span>
              </span>
            </Link>
            <Link href="/events/techtrek-4" className="evc glow" style={{ flex: "0 0 270px", position: "relative", borderRadius: "22px", overflow: "hidden", display: "block", height: "340px", background: "#161616" }}>
              <span className="fx" style={{ height: "100%", "--sd": "1.8s" } as React.CSSProperties}>
                <img src="/img/m/gen-techtrek4-art.svg" alt="TechTrek IV poster" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </span>
              <span style={{ position: "absolute", inset: "0", background: "linear-gradient(to top,rgba(10,10,10,.95) 0%,rgba(10,10,10,.2) 55%,transparent 100%)" }} />
              <span className="pill" style={{ position: "absolute", left: "14px", top: "14px", background: "#BA024A", color: "#fff" }}>Registration open</span>
              <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", fontWeight: "700", color: "#ff8fb8" }}>Industry visits</span>
                <b className="d" style={{ display: "block", fontSize: "26px", color: "#fff", marginTop: "4px" }}>TechTrek IV</b>
                <span style={{ display: "block", fontSize: "13px", color: "#cdc4c9", marginTop: "4px" }}>Dates soon</span>
              </span>
            </Link>
            <Link href="/competitions/micromaze" className="evc glow" style={{ flex: "0 0 270px", position: "relative", borderRadius: "22px", overflow: "hidden", display: "block", height: "340px", background: "#161616" }}>
              <span className="fx" style={{ height: "100%", "--sd": "2.7s" } as React.CSSProperties}>
                <img src="/img/e/micromaze3_poster.jpg" alt="MicroMaze 3.0 poster" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </span>
              <span style={{ position: "absolute", inset: "0", background: "linear-gradient(to top,rgba(10,10,10,.95) 0%,rgba(10,10,10,.2) 55%,transparent 100%)" }} />
              <span className="pill" style={{ position: "absolute", left: "14px", top: "14px", background: "#BA024A", color: "#fff" }}>Results out</span>
              <span style={{ position: "absolute", left: "16px", right: "16px", bottom: "16px" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", fontWeight: "700", color: "#ff8fb8" }}>Micromouse</span>
                <b className="d" style={{ display: "block", fontSize: "26px", color: "#fff", marginTop: "4px" }}>MicroMaze 3.0</b>
                <span style={{ display: "block", fontSize: "13px", color: "#cdc4c9", marginTop: "4px" }}>20 Sep 2026</span>
              </span>
            </Link>
          </div>
        </section>
        <section style={{ padding: "18px 20px 4px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "10px" }}>
            <Link href="/competitions/micromaze" style={{ background: "#121012", borderRadius: "14px", padding: "14px", minHeight: "86px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96" }}>
                <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" />
              </svg>
              <b style={{ fontSize: "15px" }}>Competitions</b>
            </Link>
            <Link href="/learn" style={{ background: "#121012", borderRadius: "14px", padding: "14px", minHeight: "86px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96" }}>
                <path d="M3 8l9-4 9 4-9 4zM7 10v5c3 2 7 2 10 0v-5" />
              </svg>
              <b style={{ fontSize: "15px" }}>Academy</b>
            </Link>
            <Link href="/projects/network-hangman" style={{ background: "#121012", borderRadius: "14px", padding: "14px", minHeight: "86px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96" }}>
                <rect x="6" y="6" width="12" height="12" rx="2" />
                <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
              </svg>
              <b style={{ fontSize: "15px" }}>Projects</b>
            </Link>
            <Link href="/about/team" style={{ background: "#121012", borderRadius: "14px", padding: "14px", minHeight: "86px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96" }}>
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" />
              </svg>
              <b style={{ fontSize: "15px" }}>Team</b>
            </Link>
          </div>
        </section>
        <section style={{ padding: "22px 0 0", overflow: "hidden" }}>
          <div className="mq" style={{ overflow: "hidden" }}>
            <div className="mqt" style={{ display: "flex", alignItems: "center", gap: "18px", width: "max-content", padding: "0 20px" }}>
              <span className="d" style={{ fontSize: "44px", color: "transparent", WebkitTextStroke: "1.2px rgba(255,255,255,.35)", whiteSpace: "nowrap" }}>MicroMaze</span>
              <span style={{ width: "12px", height: "12px", borderRadius: "6px", background: "#BA024A", flex: "none" }} />
              <span className="d" style={{ fontSize: "44px", color: "transparent", WebkitTextStroke: "1.2px rgba(255,255,255,.35)", whiteSpace: "nowrap" }}>RobotNexus</span>
              <span style={{ width: "12px", height: "12px", borderRadius: "6px", background: "#BA024A", flex: "none" }} />
              <span className="d" style={{ fontSize: "44px", color: "transparent", WebkitTextStroke: "1.2px rgba(255,255,255,.35)", whiteSpace: "nowrap" }}>Vertex</span>
              <span style={{ width: "12px", height: "12px", borderRadius: "6px", background: "#BA024A", flex: "none" }} />
              <span className="d" style={{ fontSize: "44px", color: "transparent", WebkitTextStroke: "1.2px rgba(255,255,255,.35)", whiteSpace: "nowrap" }}>Tracktion</span>
              <span style={{ width: "12px", height: "12px", borderRadius: "6px", background: "#BA024A", flex: "none" }} />
              <span className="d" style={{ fontSize: "44px", color: "transparent", WebkitTextStroke: "1.2px rgba(255,255,255,.35)", whiteSpace: "nowrap" }}>TechTrek</span>
              <span style={{ width: "12px", height: "12px", borderRadius: "6px", background: "#BA024A", flex: "none" }} />
            </div>
          </div>
        </section>
        <section style={{ padding: "22px 20px 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "10px" }}>
            <div style={{ borderRadius: "18px", padding: "16px", background: "#161616", border: "1px solid rgba(255,255,255,.08)" }}>
              <b className="d" style={{ display: "block", fontSize: "38px", color: "#fff" }}>1,250</b>
              <span style={{ fontSize: "13px", color: "#a99ea5" }}>Instagram followers</span>
            </div>
            <div style={{ borderRadius: "18px", padding: "16px", background: "#161616", border: "1px solid rgba(255,255,255,.08)" }}>
              <b className="d" style={{ display: "block", fontSize: "38px", color: "#fff" }}>15+</b>
              <span style={{ fontSize: "13px", color: "#a99ea5" }}>Events since 2023</span>
            </div>
            <Link href="/news" style={{ gridColumn: "1/-1", display: "flex", alignItems: "center", gap: "12px", borderRadius: "18px", padding: "14px 16px", background: "#161616", border: "1px solid rgba(255,255,255,.08)" }}>
              <span className="pill" style={{ background: "#BA024A", color: "#fff" }}>2024</span>
              <b style={{ flex: "1", fontSize: "15px", color: "#fff" }}>IEEE Sri Lanka Emerging Chapter Award</b>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </section>
        <section style={{ padding: "22px 20px 8px" }}>
          <Link href="/partners" style={{ position: "relative", overflow: "hidden", display: "block", borderRadius: "24px", padding: "22px 20px", background: "linear-gradient(135deg,#BA024A,#540045)", color: "#fff" }}>
            <b className="d" style={{ display: "block", fontSize: "26px" }}>Partner with us</b>
            <span style={{ display: "block", marginTop: "6px", fontSize: "14px", color: "#f1dfea" }}>Back our competitions, camps and school sessions.</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "14px", fontWeight: "700", fontSize: "14.5px" }}>
              {"See packages "}
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px" }}>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </section>
        <section style={{ padding: "24px 0 8px" }}>
          <span className="l" style={{ padding: "0 20px" }}>Backed by</span>
          <div className="mq" style={{ overflow: "hidden", marginTop: "12px", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)", maskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)" }}>
            <div className="mqt" style={{ display: "flex", gap: "10px", width: "max-content", padding: "0 20px" }}>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Tronic.lk</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>VXL Education</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Anka Technology</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>GAFE</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Virtusa</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>WSO2</span>
            </div>
          </div>
        </section>
      </main>
      <TabBar active={1} />
      <MobileRuntime />
    </div>
  );
}
