import Link from 'next/link';
import { MobileRuntime } from './MobileRuntime';

export function CompetitionScreen() {
  return (
    <div className="scr" data-screen="Competition">
      <header className="ab">
        <Link href="/events" className="ib" aria-label="Back">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <b style={{ flex: "1", fontSize: "16px" }}>Competitions</b>
        <button type="button" className="ib" aria-label="Share">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v13M7 8l5-5 5 5M5 14v6h14v-6" />
          </svg>
        </button>
      </header>
      <main style={{ flex: "1" }}>
        <section style={{ background: "#0a0a0a", color: "#fff", padding: "20px 20px 22px" }}>
          <span className="fx" style={{ borderRadius: "14px", "--sd": "0s" } as React.CSSProperties}>
            <img src="/img/e/micromaze3_poster.jpg" alt="MicroMaze poster" style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "14px", display: "block" }} />
          </span>
          <div style={{ fontSize: "11.5px", letterSpacing: ".14em", textTransform: "uppercase", fontWeight: "700", color: "#ff8fb8", marginTop: "18px" }}>Micromouse competition</div>
          <h1 className="d" style={{ fontSize: "36px", margin: "8px 0 10px" }}>MicroMaze</h1>
          <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#ddd3d8" }}>Small robots solve a maze on their own. Fastest clean run wins.</p>
        </section>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", padding: "16px 20px 4px" }}>
          <span className="chip on">3.0 · 2026</span>
          <span className="chip">2.0 · 2025</span>
          <span className="chip">1.0 · 2024</span>
        </div>
        <section style={{ padding: "12px 20px 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "8px", textAlign: "center" }}>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px 6px" }}>
              <b className="d" style={{ fontSize: "22px", color: "#f07aa8", display: "block" }}>3</b>
              <span style={{ fontSize: "12px", color: "#bdb3b9" }}>Editions</span>
            </div>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px 6px" }}>
              <b className="d" style={{ fontSize: "22px", color: "#f07aa8", display: "block" }}>80+</b>
              <span style={{ fontSize: "12px", color: "#bdb3b9" }}>Teams in 2025</span>
            </div>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px 6px" }}>
              <b className="d" style={{ fontSize: "22px", color: "#f07aa8", display: "block" }}>30+</b>
              <span style={{ fontSize: "12px", color: "#bdb3b9" }}>Universities</span>
            </div>
          </div>
          <h2 className="d" style={{ fontSize: "21px", margin: "24px 0 6px", color: "#ffffff" }}>How a run works</h2>
          <p style={{ margin: "0 0 12px", fontSize: "14.5px", lineHeight: "1.5", color: "#bdb3b9" }}>First the robot explores and maps the walls. Then it makes a timed speed run on the shortest path it found.</p>
          <div className="mz" data-n="12" data-seed="21" style={{ borderRadius: "14px", overflow: "hidden", background: "#0a0a0a", border: "1px solid rgba(255,255,255,.08)" }}>
            <svg viewBox="0 0 340 340" width="100%" aria-hidden="true" style={{ display: "block" }}>
              <rect x="143.7" y="143.7" width="52.7" height="52.7" fill="rgba(84,0,69,.55)" />
              <path d="M25.2 314.8L51.5 314.8L77.8 314.8L104.2 314.8L104.2 288.5L104.2 262.2L104.2 235.8L130.5 235.8L130.5 209.5L130.5 183.2L130.5 156.8L156.8 156.8" stroke="#e0337a" strokeWidth="4.7" fill="none" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx="156.8" cy="156.8" r="6.8" fill="#fff" />
              <circle cx="156.8" cy="156.8" r="3.2" fill="#BA024A" />
              <path d="M12.0 12.0h26.3M12.0 12.0v26.3M38.3 12.0h26.3M64.7 12.0h26.3M91.0 12.0h26.3M117.3 12.0h26.3M143.7 12.0h26.3M170.0 12.0h26.3M196.3 12.0h26.3M222.7 12.0h26.3M222.7 12.0v26.3M249.0 12.0h26.3M275.3 12.0h26.3M301.7 12.0h26.3M12.0 38.3h26.3M12.0 38.3v26.3M38.3 38.3h26.3M64.7 38.3h26.3M91.0 38.3h26.3M117.3 38.3h26.3M143.7 38.3h26.3M170.0 38.3h26.3M196.3 38.3v26.3M222.7 38.3h26.3M249.0 38.3v26.3M275.3 38.3h26.3M275.3 38.3v26.3M12.0 64.7v26.3M38.3 64.7h26.3M38.3 64.7v26.3M64.7 64.7h26.3M91.0 64.7h26.3M117.3 64.7h26.3M117.3 64.7v26.3M143.7 64.7h26.3M170.0 64.7v26.3M196.3 64.7h26.3M196.3 64.7v26.3M222.7 64.7v26.3M275.3 64.7v26.3M301.7 64.7h26.3M12.0 91.0v26.3M64.7 91.0h26.3M91.0 91.0v26.3M117.3 91.0v26.3M143.7 91.0v26.3M196.3 91.0v26.3M222.7 91.0h26.3M249.0 91.0h26.3M249.0 91.0v26.3M275.3 91.0h26.3M301.7 91.0v26.3M12.0 117.3v26.3M38.3 117.3h26.3M64.7 117.3h26.3M64.7 117.3v26.3M117.3 117.3v26.3M143.7 117.3h26.3M170.0 117.3h26.3M222.7 117.3v26.3M275.3 117.3v26.3M301.7 117.3v26.3M12.0 143.7v26.3M38.3 143.7h26.3M38.3 143.7v26.3M91.0 143.7v26.3M117.3 143.7h26.3M117.3 143.7v26.3M143.7 143.7h26.3M170.0 143.7h26.3M170.0 143.7v26.3M196.3 143.7h26.3M222.7 143.7h26.3M275.3 143.7h26.3M275.3 143.7v26.3M12.0 170.0v26.3M38.3 170.0v26.3M64.7 170.0h26.3M64.7 170.0v26.3M117.3 170.0v26.3M143.7 170.0v26.3M170.0 170.0h26.3M196.3 170.0h26.3M222.7 170.0h26.3M249.0 170.0v26.3M275.3 170.0v26.3M301.7 170.0h26.3M301.7 170.0v26.3M12.0 196.3v26.3M64.7 196.3h26.3M64.7 196.3v26.3M91.0 196.3h26.3M117.3 196.3v26.3M143.7 196.3h26.3M170.0 196.3h26.3M170.0 196.3v26.3M196.3 196.3h26.3M222.7 196.3v26.3M249.0 196.3v26.3M275.3 196.3v26.3M301.7 196.3v26.3M12.0 222.7v26.3M38.3 222.7v26.3M64.7 222.7v26.3M91.0 222.7v26.3M143.7 222.7v26.3M196.3 222.7h26.3M196.3 222.7v26.3M249.0 222.7h26.3M249.0 222.7v26.3M301.7 222.7v26.3M12.0 249.0v26.3M38.3 249.0v26.3M64.7 249.0v26.3M91.0 249.0v26.3M117.3 249.0h26.3M170.0 249.0v26.3M222.7 249.0v26.3M275.3 249.0h26.3M301.7 249.0v26.3M12.0 275.3v26.3M91.0 275.3v26.3M117.3 275.3h26.3M117.3 275.3v26.3M143.7 275.3h26.3M196.3 275.3v26.3M222.7 275.3h26.3M222.7 275.3v26.3M249.0 275.3h26.3M275.3 275.3v26.3M12.0 301.7v26.3M38.3 301.7h26.3M64.7 301.7h26.3M117.3 301.7v26.3M143.7 301.7h26.3M170.0 301.7h26.3M196.3 301.7h26.3M249.0 301.7v26.3M275.3 301.7h26.3M12 328.0h316.0M328.0 12v316.0" stroke="#e9e6e8" strokeWidth="1.8" strokeLinecap="square" fill="none" />
            </svg>
          </div>
          <div className="mzs" style={{ marginTop: "10px", fontSize: "13px", color: "#f07aa8", fontWeight: "600", minHeight: "18px" }}>Speed run on the shortest path.</div>
          <h2 className="d" style={{ fontSize: "21px", margin: "26px 0 12px", color: "#ffffff" }}>MicroMaze 3.0 timeline</h2>
          <ol style={{ listStyle: "none", margin: "0", padding: "0", borderLeft: "2px solid rgba(255,255,255,.12)", marginLeft: "6px" }}>
            <li style={{ padding: "0 0 14px 18px", position: "relative" }}>
              <span style={{ position: "absolute", left: "-7px", top: "3px", width: "12px", height: "12px", borderRadius: "6px", background: "#161616", border: "2px solid #BA024A", boxSizing: "border-box" }} />
              <b style={{ fontSize: "15px" }}>Online induction</b>
              <div style={{ fontSize: "13.5px", color: "#a99ea5" }}>10 Jul 2026</div>
            </li>
            <li style={{ padding: "0 0 14px 18px", position: "relative" }}>
              <span style={{ position: "absolute", left: "-7px", top: "3px", width: "12px", height: "12px", borderRadius: "6px", background: "#161616", border: "2px solid #BA024A", boxSizing: "border-box" }} />
              <b style={{ fontSize: "15px" }}>Workshop 1</b>
              <div style={{ fontSize: "13.5px", color: "#a99ea5" }}>17 Jul 2026</div>
            </li>
            <li style={{ padding: "0 0 14px 18px", position: "relative" }}>
              <span style={{ position: "absolute", left: "-7px", top: "3px", width: "12px", height: "12px", borderRadius: "6px", background: "#161616", border: "2px solid #BA024A", boxSizing: "border-box" }} />
              <b style={{ fontSize: "15px" }}>Practice run</b>
              <div style={{ fontSize: "13.5px", color: "#a99ea5" }}>16 Sep 2026</div>
            </li>
            <li style={{ padding: "0 0 14px 18px", position: "relative" }}>
              <span style={{ position: "absolute", left: "-7px", top: "3px", width: "12px", height: "12px", borderRadius: "6px", background: "#161616", border: "2px solid #BA024A", boxSizing: "border-box" }} />
              <b style={{ fontSize: "15px" }}>Qualifier, 8 AM</b>
              <div style={{ fontSize: "13.5px", color: "#a99ea5" }}>19 Sep 2026</div>
            </li>
            <li style={{ padding: "0 0 14px 18px", position: "relative" }}>
              <span style={{ position: "absolute", left: "-7px", top: "3px", width: "12px", height: "12px", borderRadius: "6px", background: "#BA024A", border: "2px solid #BA024A", boxSizing: "border-box" }} />
              <b style={{ fontSize: "15px" }}>Finals at IIT GP Square</b>
              <div style={{ fontSize: "13.5px", color: "#a99ea5" }}>20 Sep 2026</div>
            </li>
          </ol>
          <h2 className="d" style={{ fontSize: "21px", margin: "24px 0 10px", color: "#ffffff" }}>MicroMaze 3.0 winners</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "12px", background: "#540045", color: "#fff" }}>
              <b className="d" style={{ fontSize: "22px", width: "28px" }}>1</b>
              <span style={{ flex: "1" }}>
                <b style={{ display: "block", fontSize: "15.5px" }}>Team Kaetha Karuwo</b>
                <span style={{ fontSize: "12.5px", color: "#e9d3df" }}>University of Moratuwa</span>
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "12px", background: "#121012" }}>
              <b className="d" style={{ fontSize: "22px", width: "28px", color: "#f07aa8" }}>2</b>
              <span style={{ flex: "1" }}>
                <b style={{ display: "block", fontSize: "15.5px" }}>Team Robo-tikka</b>
                <span style={{ fontSize: "12.5px", color: "#bdb3b9" }}>University of Kelaniya</span>
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "12px", background: "#121012" }}>
              <b className="d" style={{ fontSize: "22px", width: "28px", color: "#f07aa8" }}>3</b>
              <span style={{ flex: "1" }}>
                <b style={{ display: "block", fontSize: "15.5px" }}>{"Team J'nova"}</b>
                <span style={{ fontSize: "12.5px", color: "#bdb3b9" }}>University of Sri Jayewardenepura</span>
              </span>
            </div>
          </div>
          <h2 className="d" style={{ fontSize: "21px", margin: "26px 0 2px", color: "#ffffff" }}>Past champions</h2>
          <div className="card" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", marginTop: "10px" }}>
            <b className="d" style={{ fontSize: "20px", color: "#f07aa8", width: "52px" }}>2026</b>
            <span>
              <b style={{ display: "block", fontSize: "15.5px" }}>Team Kaetha Karuwo</b>
              <span style={{ fontSize: "13px", color: "#a99ea5" }}>University of Moratuwa</span>
            </span>
          </div>
          <div className="card" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", marginTop: "10px" }}>
            <b className="d" style={{ fontSize: "20px", color: "#f07aa8", width: "52px" }}>2025</b>
            <span>
              <b style={{ display: "block", fontSize: "15.5px" }}>Team DECKER</b>
              <span style={{ fontSize: "13px", color: "#a99ea5" }}>Prize LKR 100,000</span>
            </span>
          </div>
          <div className="card" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", marginTop: "10px" }}>
            <b className="d" style={{ fontSize: "20px", color: "#f07aa8", width: "52px" }}>2024</b>
            <span>
              <b style={{ display: "block", fontSize: "15.5px" }}>Team Robotic Gen</b>
              <span style={{ fontSize: "13px", color: "#a99ea5" }}>Prize LKR 40,000</span>
            </span>
          </div>
          <h2 className="d" style={{ fontSize: "21px", margin: "26px 0 10px", color: "#ffffff" }}>MicroMaze 3.0 partners</h2>
          <div style={{ fontSize: "12.5px", color: "#a99ea5", marginBottom: "8px" }}>Gold: Voigue and Buildr Labs</div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <span className="chip">Voigue</span>
            <span className="chip">Buildr Labs</span>
            <span className="chip">valsea</span>
            <span className="chip">Hackathons.lk</span>
            <span className="chip">Hi!!</span>
            <span className="chip">Kotmale</span>
            <span className="chip">Lankadeepa</span>
            <span className="chip">The Sunday Times</span>
            <span className="chip">Pearl Bay</span>
            <span className="chip">CodeWave</span>
            <span className="chip">ada</span>
            <span className="chip">Laser Tag Station</span>
            <span className="chip">Lumora Frames</span>
          </div>
          <Link href="/learn/esp32" className="card" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px", marginTop: "20px", background: "#121012", border: "0" }}>
            <span style={{ flex: "1" }}>
              <span className="l">Get ready</span>
              <b style={{ display: "block", fontSize: "15.5px", marginTop: "4px" }}>Build your first micromouse</b>
              <span style={{ fontSize: "13px", color: "#bdb3b9" }}>Academy guide · 6 parts</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </section>
        <div style={{ height: "24px" }} />
      </main>
      <div style={{ position: "sticky", bottom: "0", zIndex: "3", background: "#161616", borderTop: "1px solid rgba(255,255,255,.12)", padding: "10px 16px 22px" }}>
        <Link href="/links" className="btn">Get MicroMaze updates</Link>
      </div>
      <MobileRuntime />
    </div>
  );
}
