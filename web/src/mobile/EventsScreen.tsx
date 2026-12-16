import Link from 'next/link';
import { TabBar } from './TabBar';
import { MobileRuntime } from './MobileRuntime';

export function EventsScreen() {
  return (
    <div className="scr" data-screen="Events">
      <header className="ab">
        <h1 className="d" style={{ fontSize: "24px", margin: "0 0 0 10px", flex: "1", color: "#ffffff" }}>Events</h1>
        <button type="button" className="ib" aria-label="Search events">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
        </button>
      </header>
      <main style={{ flex: "1" }}>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", scrollSnapType: "x mandatory", padding: "14px 20px 4px" }}>
          <a href="#ev-vertex-26" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#BA024A", color: "#fff" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>DEC</div>
            <div className="d" style={{ fontSize: "19px" }}>26</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#fff" }} />
            </div>
          </a>
          <a href="#ev-techtrek-4" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>NOV</div>
            <div className="d" style={{ fontSize: "19px" }}>26</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-micromaze-3" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>SEP</div>
            <div className="d" style={{ fontSize: "19px" }}>26</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-robotnexus-3" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>JUN</div>
            <div className="d" style={{ fontSize: "19px" }}>26</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-robotnexus-3" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>APR</div>
            <div className="d" style={{ fontSize: "19px" }}>26</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-techtrek-3" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>JAN</div>
            <div className="d" style={{ fontSize: "19px" }}>26</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-vertex-25" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>DEC</div>
            <div className="d" style={{ fontSize: "19px" }}>25</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-micromaze-2" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>AUG</div>
            <div className="d" style={{ fontSize: "19px" }}>25</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-techtrek-2" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>JUL</div>
            <div className="d" style={{ fontSize: "19px" }}>25</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-tracktion" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>APR</div>
            <div className="d" style={{ fontSize: "19px" }}>25</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-robotnexus-2" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>FEB</div>
            <div className="d" style={{ fontSize: "19px" }}>25</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-techtrek" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>SEP</div>
            <div className="d" style={{ fontSize: "19px" }}>24</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-micromaze" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>AUG</div>
            <div className="d" style={{ fontSize: "19px" }}>24</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-robotnexus" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>APR</div>
            <div className="d" style={{ fontSize: "19px" }}>24</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
          <a href="#ev-introjam" data-month style={{ flex: "none", width: "58px", padding: "8px 0 9px", borderRadius: "12px", textAlign: "center", background: "#121012", color: "#bdb3b9" }}>
            <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".06em", opacity: ".85" }}>NOV</div>
            <div className="d" style={{ fontSize: "19px" }}>23</div>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "4px" }}>
              <i style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#ff5c96" }} />
            </div>
          </a>
        </div>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", padding: "10px 20px 2px" }}>
          <span className="chip on">All</span>
          <span className="chip">Competitions</span>
          <span className="chip">Workshops</span>
          <span className="chip">Talks</span>
          <span className="chip">Outreach</span>
        </div>
        <section style={{ padding: "12px 20px 0" }}>
          <Link href="/events/techtrek-4" id="ev-techtrek-4" className="card glow evc" style={{ display: "block", position: "relative", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "0s" } as React.CSSProperties}>
              <img src="/img/m/gen-techtrek4-art.svg" alt="TechTrek IV poster" style={{ width: "100%", height: "420px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ position: "absolute", left: "12px", top: "12px", display: "flex", gap: "6px" }}>
              <span className="pill" style={{ background: "#BA024A", color: "#fff" }}>Registration open</span>
              <span className="pill live" style={{ background: "rgba(0,0,0,.55)", color: "#fff" }}>Next up</span>
            </div>
            <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "60px 16px 16px", background: "linear-gradient(to top,rgba(10,10,10,.95),rgba(10,10,10,0))" }}>
              <div style={{ fontSize: "12.5px", fontWeight: "700", color: "#ff5c96" }}>Industry visits · RAS global members</div>
              <b className="d" style={{ fontSize: "30px", color: "#fff", display: "block", margin: "4px 0 10px" }}>TechTrek IV</b>
              <div style={{ display: "flex", gap: "8px" }}>
                <div style={{ flex: "1", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", padding: "8px 0", textAlign: "center" }}>
                  <b className="d" style={{ fontSize: "18px", color: "#fff", display: "block" }}>13 Nov</b>
                  <span style={{ fontSize: "11px", color: "#bdb3b9" }}>Opened</span>
                </div>
                <div style={{ flex: "1", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", padding: "8px 0", textAlign: "center" }}>
                  <b className="d" style={{ fontSize: "18px", color: "#fff", display: "block" }}>Members</b>
                  <span style={{ fontSize: "11px", color: "#bdb3b9" }}>Who</span>
                </div>
                <div style={{ flex: "1", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", padding: "8px 0", textAlign: "center" }}>
                  <b className="d" style={{ fontSize: "18px", color: "#fff", display: "block" }}>Soon</b>
                  <span style={{ fontSize: "11px", color: "#bdb3b9" }}>Dates</span>
                </div>
              </div>
            </div>
          </Link>
        </section>
        <h2 className="d" style={{ fontSize: "21px", margin: "24px 20px 12px", color: "#ffffff" }}>Just held</h2>
        <section style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link href="/events/vertex-26" id="ev-vertex-26" className="card glow" style={{ display: "flex", gap: "12px", padding: "10px", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ width: "92px", borderRadius: "10px", "--sd": "0s" } as React.CSSProperties}>
  <img src="/img/e/vertex26_poster.jpg" alt="Vertex'26 poster" style={{ width: "92px", height: "115px", objectFit: "cover", borderRadius: "10px", flex: "none" }} />
</span>
            <div style={{ padding: "4px 0", minWidth: "0" }}>
              <div style={{ fontSize: "12.5px", fontWeight: "700", color: "#ff5c96" }}>5 Dec 2026 · IoT and robotics day</div>
              <b style={{ display: "block", fontSize: "16.5px", margin: "4px 0 2px" }}>{"Vertex'26"}</b>
              <span style={{ fontSize: "13px", color: "#bdb3b9", lineHeight: "1.4", display: "block" }}>97 took part in a Doomsday-themed IoT day at the Java Building</span>
              <div style={{ marginTop: "8px" }}>
                <span className="pill" style={{ background: "rgba(255,255,255,.1)", color: "#e9e6e8" }}>Results coming soon</span>
              </div>
            </div>
          </Link>
        </section>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", margin: "28px 20px 12px" }}>
          <h2 className="d" style={{ fontSize: "21px", margin: "0", color: "#ffffff" }}>Past events</h2>
          <span style={{ fontSize: "13px", color: "#a99ea5" }}>Since Nov 2023</span>
        </div>
        <section style={{ padding: "0 20px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "12px" }}>
          <Link href="/events/micromaze-3" id="ev-micromaze-3" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "1.8s" } as React.CSSProperties}>
              <img src="/img/e/micromaze3_poster.jpg" alt="MicroMaze 3.0 poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>20 Sep 2026</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>MicroMaze 3.0</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Won by Team Kaetha Karuwo, University of Moratuwa</span>
            </div>
          </Link>
          <Link href="/events/robotnexus-3" id="ev-robotnexus-3" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "2.7s" } as React.CSSProperties}>
              <img src="/img/e/robotnexus3_poster.jpg" alt="RobotNexus 3.0 poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>Apr to Jul 2026</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>RobotNexus 3.0</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Workshops on Arduino, sensors and IoT, plus a session at Foundation of Goodness</span>
            </div>
          </Link>
          <Link href="/events/techtrek-3" id="ev-techtrek-3" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "0s" } as React.CSSProperties}>
              <img src="/img/e/techtrek3_poster.jpg" alt="TechTrek 3.0 poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>Jan to Jun 2026</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>TechTrek 3.0</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>10 industry visits and workshops</span>
            </div>
          </Link>
          <Link href="/events/vertex-25" id="ev-vertex-25" className="card" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{  "--sd": "2.7s" } as React.CSSProperties}>
  <img src="/img/e/vertex25_poster.jpg" alt="Vertex'25 poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
</span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>13 Dec 2025</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>{"Vertex'25"}</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Won by Team CircuitBuilders</span>
            </div>
          </Link>
          <Link href="/events/techtrek-2" id="ev-techtrek-2" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "1.8s" } as React.CSSProperties}>
              <img src="/img/m/techtrek2.jpg" alt="TechTrek II poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>From Jul 2025</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>TechTrek II</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Industry visits, from Infor to SLT-Mobitel</span>
            </div>
          </Link>
          <Link href="/events/micromaze-2" id="ev-micromaze-2" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "2.7s" } as React.CSSProperties}>
              <img src="/img/m/micromaze2.jpg" alt="MicroMaze 2.0 poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>24 Aug 2025</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>MicroMaze 2.0</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Won by Team DECKER, from 80+ teams</span>
            </div>
          </Link>
          <Link href="/events/tracktion" id="ev-tracktion" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "0s" } as React.CSSProperties}>
              <img src="/img/m/tracktion.jpg" alt="Tracktion poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>26 to 27 Apr 2025</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>Tracktion</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Two days building line-following robots</span>
            </div>
          </Link>
          <Link href="/events/robotnexus-2" id="ev-robotnexus-2" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "0.9s" } as React.CSSProperties}>
              <img src="/img/m/robotnexus2.jpg" alt="RobotNexus 2 poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>Feb to Mar 2025</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>RobotNexus 2</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Four workshops to build a micromouse</span>
            </div>
          </Link>
          <Link href="/events/techtrek" id="ev-techtrek" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "1.8s" } as React.CSSProperties}>
              <img src="/img/m/techtrek.jpg" alt="TechTrek poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>Sep to Dec 2024</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>TechTrek</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>350+ members visited 11 companies</span>
            </div>
          </Link>
          <Link href="/events/micromaze" id="ev-micromaze" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "2.7s" } as React.CSSProperties}>
              <img src="/img/m/micromaze.jpg" alt="MicroMaze poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>24 to 25 Aug 2024</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>MicroMaze</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Won by Team Robotic Gen</span>
            </div>
          </Link>
          <Link href="/events/robotnexus" id="ev-robotnexus" className="card glow" style={{ display: "block", scrollMarginTop: "72px" }}>
            <span className="fx" style={{ "--sd": "0s" } as React.CSSProperties}>
              <img src="/img/m/robotnexus1.jpg" alt="RobotNexus poster" style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }} />
            </span>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>Apr to May 2024</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>RobotNexus</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Our first workshop series, with UoM RAS</span>
            </div>
          </Link>
          <Link href="/events/introjam" id="ev-introjam" className="card" style={{ display: "block", scrollMarginTop: "72px" }}>
            <div style={{ height: "150px", background: "linear-gradient(to top,#BA024A,#540045)", display: "grid", placeItems: "center" }}>
              <b className="d" style={{ fontSize: "24px", color: "#fff" }}>IntroJam</b>
            </div>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#ff5c96" }}>18 Nov 2023</div>
              <b style={{ display: "block", fontSize: "15px", marginTop: "3px" }}>IntroJam</b>
              <span style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.35", display: "block", marginTop: "2px" }}>Our first event, on Zoom</span>
            </div>
          </Link>
        </section>
        <p style={{ padding: "18px 20px 22px", margin: "0", fontSize: "13.5px", color: "#a99ea5", lineHeight: "1.5" }}>
          {"Each past event keeps its results, photos and partners. "}
          <Link href="/links" style={{ color: "#f07aa8", fontWeight: "600" }}>Get event updates</Link>
        </p>
      </main>
      <TabBar active={2} />
      <MobileRuntime />
    </div>
  );
}
