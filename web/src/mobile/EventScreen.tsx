import Link from 'next/link';
import { MobileRuntime } from './MobileRuntime';

export function EventScreen() {
  return (
    <div className="scr" data-screen="Event">
      <main style={{ flex: "1" }}>
        <div style={{ position: "relative" }}>
          <span className="fx" style={{  "--sd": "0s" } as React.CSSProperties}>
  <img src="/img/e/vertex26_poster.jpg" alt="Vertex'26 poster" style={{ width: "100%", height: "300px", objectFit: "cover", objectPosition: "50% 0%", display: "block" }} />
</span>
          <div style={{ position: "absolute", left: "0", right: "0", top: "0", display: "flex", justifyContent: "space-between", padding: "10px 12px" }}>
            <Link href="/events" className="ib" aria-label="Back to events" style={{ background: "#161616" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <button type="button" className="ib" aria-label="Share event" style={{ background: "#161616" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v13M7 8l5-5 5 5M5 14v6h14v-6" />
              </svg>
            </button>
          </div>
        </div>
        <section style={{ padding: "18px 20px 0" }}>
          <span className="pill" style={{ background: "rgba(255,255,255,.1)", color: "#e9e6e8" }}>Results coming soon</span>
          <h1 className="d" style={{ fontSize: "34px", color: "#ffffff", margin: "12px 0 6px" }}>{"Vertex'26"}</h1>
          <div style={{ fontSize: "14.5px", color: "#f07aa8", fontWeight: "600" }}>Title partner: Tronic.lk</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "10px", marginTop: "16px" }}>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px" }}>
              <div style={{ fontSize: "12px", color: "#a99ea5", fontWeight: "600" }}>When</div>
              <b style={{ fontSize: "15px" }}>5 Dec 2026</b>
            </div>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px" }}>
              <div style={{ fontSize: "12px", color: "#a99ea5", fontWeight: "600" }}>Where</div>
              <b style={{ fontSize: "15px" }}>Java Building, IIT</b>
            </div>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px" }}>
              <div style={{ fontSize: "12px", color: "#a99ea5", fontWeight: "600" }}>Time</div>
              <b style={{ fontSize: "15px" }}>9 AM to 5 PM</b>
            </div>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px" }}>
              <div style={{ fontSize: "12px", color: "#a99ea5", fontWeight: "600" }}>Open to</div>
              <b style={{ fontSize: "15px" }}>All IIT students</b>
            </div>
          </div>
        </section>
        <nav aria-label="Event sections" style={{ position: "sticky", top: "0", zIndex: "2", background: "#161616", display: "flex", gap: "4px", overflowX: "auto", padding: "14px 20px 0", borderBottom: "1px solid rgba(255,255,255,.12)", fontSize: "14.5px" }}>
          <a href="#overview" style={{ padding: "10px 6px", borderBottom: "3px solid #BA024A", fontWeight: "700", flex: "none" }}>Overview</a>
          <a href="#schedule" style={{ padding: "10px 6px", color: "#bdb3b9", flex: "none" }}>Schedule</a>
          <a href="#rules" style={{ padding: "10px 6px", color: "#bdb3b9", flex: "none" }}>Rules</a>
          <Link href="/events/vertex-26/kit" style={{ padding: "10px 6px", color: "#bdb3b9", flex: "none" }}>Kit</Link>
          <a href="#sponsors" style={{ padding: "10px 6px", color: "#bdb3b9", flex: "none" }}>Sponsors</a>
          <a href="#updates" style={{ padding: "10px 6px", color: "#bdb3b9", flex: "none" }}>Updates</a>
        </nav>
        <section id="overview" style={{ padding: "18px 20px 0", scrollMarginTop: "64px" }}>
          <p style={{ fontSize: "16px", lineHeight: "1.6", margin: "0", color: "#e6dfe3" }}>A beginner-friendly IoT and robotics day themed around Doomsday. 117 registered and 97 took part, in teams of up to five. Guest speaker Namina Wijetunga of Dialog Axiata, plus three SDGP showcases: Librioo, SoterCare and Remora.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "8px", marginTop: "16px" }}>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px 6px", textAlign: "center" }}>
              <b className="d" style={{ fontSize: "22px", color: "#f07aa8", display: "block" }}>117</b>
              <span style={{ fontSize: "12px", color: "#bdb3b9" }}>Registered</span>
            </div>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px 6px", textAlign: "center" }}>
              <b className="d" style={{ fontSize: "22px", color: "#f07aa8", display: "block" }}>97</b>
              <span style={{ fontSize: "12px", color: "#bdb3b9" }}>Took part</span>
            </div>
            <div style={{ background: "#121012", borderRadius: "12px", padding: "12px 6px", textAlign: "center" }}>
              <b className="d" style={{ fontSize: "22px", color: "#f07aa8", display: "block" }}>5</b>
              <span style={{ fontSize: "12px", color: "#bdb3b9" }}>Max team size</span>
            </div>
          </div>
          <h2 id="schedule" className="d" style={{ fontSize: "21px", margin: "22px 0 12px", color: "#ffffff", scrollMarginTop: "64px" }}>The day</h2>
          <ol style={{ listStyle: "none", margin: "0", padding: "0", borderLeft: "2px solid rgba(255,255,255,.12)", marginLeft: "6px" }}>
            <li style={{ padding: "0 0 16px 18px", position: "relative" }}>
              <span style={{ position: "absolute", left: "-7px", top: "3px", width: "12px", height: "12px", borderRadius: "6px", background: "#BA024A" }} />
              <b style={{ fontSize: "15px" }}>Doors open</b>
              <div style={{ fontSize: "13.5px", color: "#a99ea5" }}>9:00 AM · Java 1LA</div>
            </li>
            <li style={{ padding: "0 0 16px 18px", position: "relative" }}>
              <span style={{ position: "absolute", left: "-7px", top: "3px", width: "12px", height: "12px", borderRadius: "6px", background: "#161616", border: "2px solid #BA024A", boxSizing: "border-box" }} />
              <b style={{ fontSize: "15px" }}>Five ESP32 practicals</b>
              <div style={{ fontSize: "13.5px", color: "#a99ea5" }}>LED, buzzer, push button, a website inside the ESP32, then the team finale</div>
            </li>
            <li style={{ padding: "0 0 4px 18px", position: "relative" }}>
              <span style={{ position: "absolute", left: "-7px", top: "3px", width: "12px", height: "12px", borderRadius: "6px", background: "#161616", border: "2px solid #BA024A", boxSizing: "border-box" }} />
              <b style={{ fontSize: "15px" }}>Grand finale: Doomsday Hangman</b>
              <div style={{ fontSize: "13.5px", color: "#a99ea5" }}>Every team plays the same hidden word. Close at 5:00 PM</div>
            </li>
          </ol>
          <Link href="/events/vertex-26/kit" className="card" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px", marginTop: "20px" }}>
            <span style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#540045", color: "#fff", display: "grid", placeItems: "center", flex: "none" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 7h18v13H3zM8 7V4h8v3" />
              </svg>
            </span>
            <span style={{ flex: "1" }}>
              <b style={{ display: "block", fontSize: "15.5px" }}>Event kit</b>
              <span style={{ fontSize: "13px", color: "#a99ea5" }}>Rules PDF, code repo, slides</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <div id="rules" className="card glow" style={{ padding: "16px", marginTop: "20px", scrollMarginTop: "64px" }}>
            <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".06em", color: "#ff5c96" }}>HOW THE FINALE WORKS</div>
            <p style={{ margin: "8px 0 10px", fontSize: "14.5px", lineHeight: "1.55", color: "#e6dfe3" }}>{"Each team's ESP32 joins the workshop Wi-Fi and talks to a Pico 2 W game controller. Phones join the team's own board and tap letters to guess."}</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>+10 per correct letter</span>
              <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>+30 to finish the word</span>
              <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>-5 for a miss</span>
            </div>
          </div>
          <Link href="/learn" className="card" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px", marginTop: "12px" }}>
            <span style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#540045", color: "#fff", display: "grid", placeItems: "center", flex: "none", fontWeight: "800", fontSize: "13px" }}>5</span>
            <span style={{ flex: "1" }}>
              <b style={{ display: "block", fontSize: "15.5px" }}>Try the five practicals</b>
              <span style={{ fontSize: "13px", color: "#a99ea5" }}>Free guides in the Academy</span>
            </span>
          </Link>
          <h2 id="sponsors" className="d" style={{ fontSize: "21px", margin: "26px 0 4px", color: "#ffffff", scrollMarginTop: "64px" }}>Backed by</h2>
          <div style={{ display: "flex", gap: "8px", overflowX: "auto", margin: "0 -20px", padding: "10px 20px 4px" }}>
            <Link href="/partners" style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Tronic.lk</Link>
            <Link href="/partners" style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>IoTStore.lk</Link>
            <Link href="/partners" style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>KAITA</Link>
            <Link href="/partners" style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>New Era Technologies</Link>
            <Link href="/partners" style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Cocoon</Link>
            <Link href="/partners" style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>NXL</Link>
            <Link href="/partners" style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Friend-Chips</Link>
            <Link href="/partners" style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Playdium</Link>
          </div>
          <h2 id="updates" className="d" style={{ fontSize: "21px", margin: "26px 0 12px", color: "#ffffff", scrollMarginTop: "64px" }}>Updates</h2>
          <article style={{ borderRadius: "14px", background: "#121012", padding: "14px" }}>
            <div style={{ fontSize: "12.5px", color: "#a99ea5", fontWeight: "600" }}>Dec 2026 · Thank you</div>
            <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "1.5" }}>{"Thank you to Tronic.lk and every partner who made Vertex'26 possible. Results and photos are on the way."}</p>
          </article>
        </section>
        <div style={{ height: "24px" }} />
      </main>
      <div style={{ position: "sticky", bottom: "0", zIndex: "3", background: "#161616", borderTop: "1px solid rgba(255,255,255,.12)", padding: "10px 16px 22px", display: "flex", gap: "10px", alignItems: "center" }}>
        <div style={{ flex: "1" }}>
          <b style={{ display: "block", fontSize: "15px" }}>Held on 5 Dec 2026</b>
          <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Results post coming soon</span>
        </div>
        <Link href="/links" className="btn" style={{ flex: "1.4" }}>Get updates</Link>
      </div>
      <MobileRuntime />
    </div>
  );
}
