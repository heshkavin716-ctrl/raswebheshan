import Link from 'next/link';
import { TabBar } from './TabBar';
import { MobileRuntime } from './MobileRuntime';

export function ProjectScreen() {
  return (
    <div className="scr" data-screen="Project">
      <header className="ab">
        <Link href="/" className="ib" aria-label="Back">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span style={{ flex: "1", fontSize: "14px", color: "#bdb3b9" }}>Projects</span>
        <button type="button" className="ib" aria-label="Share project">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v13M7 8l5-5 5 5M5 14v6h14v-6" />
          </svg>
        </button>
      </header>
      <main style={{ flex: "1" }}>
        <img src="/img/e/vertex26_poster.jpg" alt="Vertex'26 poster" style={{ width: "100%", height: "240px", objectFit: "cover", display: "block" }} />
        <section style={{ padding: "18px 20px 0" }}>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>ESP32</span>
            <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>Pico 2 W</span>
            <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>Game</span>
          </div>
          <h1 className="d" style={{ fontSize: "32px", color: "#ffffff", margin: "12px 0 10px" }}>{"Vertex'26: Doomsday Hangman"}</h1>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#ddd5da" }}>{"Every team's ESP32 is a game terminal. All teams guess the same hidden word at once, and a Pico 2 W controller keeps score."}</p>
          <div style={{ display: "flex", alignItems: "center", marginTop: "16px" }}>
            <span style={{ width: "36px", height: "36px", borderRadius: "18px", background: "#540045", color: "#fff", display: "grid", placeItems: "center", fontSize: "12px", fontWeight: "700", border: "2px solid #fff" }}>RAS</span>
            <Link href="/about/team" style={{ marginLeft: "10px", fontSize: "14px", color: "#f07aa8", fontWeight: "600" }}>Built by IEEE RAS of IIT</Link>
          </div>
          <a href="#" className="btn" style={{ marginTop: "18px", gap: "8px" }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "18px", height: "18px", fill: "#fff" }}>
              <path d="M8 5v14l11-7z" />
            </svg>
            Play in your browser
          </a>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "10px", marginTop: "10px" }}>
            <a href="https://github.com/HDPHKavinda/VERTEX-26" className="btn2" style={{ minHeight: "46px", fontSize: "14.5px" }}>Code on GitHub</a>
            <Link href="/events/vertex-26/kit" className="btn2" style={{ minHeight: "46px", fontSize: "14.5px" }}>Slides and docs</Link>
          </div>
          <h2 className="d" style={{ fontSize: "21px", margin: "26px 0 10px", color: "#ffffff" }}>Parts list</h2>
          <div style={{ border: "1px solid rgba(255,255,255,.12)", borderRadius: "14px", fontSize: "14.5px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px" }}>
              <span>ESP32 dev board</span>
              <b>1 per team</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px" }}>
              <span>LEDs: red, blue, green, yellow</span>
              <b>4</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px" }}>
              <span>220 Ω resistors</span>
              <b>4</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px" }}>
              <span>Passive buzzer module</span>
              <b>1</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px" }}>
              <span>Push button</span>
              <b>1</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px" }}>
              <span>Pico 2 W game controller</span>
              <b>1 for the room</b>
            </div>
          </div>
          <h2 className="d" style={{ fontSize: "21px", margin: "26px 0 10px", color: "#ffffff" }}>How it works</h2>
          <div style={{ marginTop: "12px", padding: "14px", borderRadius: "14px", background: "#121012" }}>
            <div style={{ background: "#161616", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "10px 12px", fontSize: "14px", fontWeight: "600", textAlign: "center" }}>Phone, up to 4 per board</div>
            <div style={{ textAlign: "center", fontSize: "12px", color: "#a99ea5", padding: "4px 0" }}>{"↓ joins the board's own Wi-Fi, opens 192.168.4.1"}</div>
            <div style={{ background: "#2a0a1c", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "10px 12px", fontSize: "14px", fontWeight: "600", textAlign: "center" }}>Team ESP32, the game terminal</div>
            <div style={{ textAlign: "center", fontSize: "12px", color: "#a99ea5", padding: "4px 0" }}>↓ workshop Wi-Fi, UDP: heartbeat every 2 s and guesses</div>
            <div style={{ background: "#540045", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "10px 12px", fontSize: "14px", fontWeight: "600", textAlign: "center" }}>Pico 2 W game controller</div>
          </div>
          <p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.65", color: "#e6dfe3" }}>The red LED shows the link: fast blink means no Wi-Fi, slow blink means no controller yet, steady means ready. A correct letter scores 10 for each time it appears, the letter that finishes the word adds 30, and a miss costs 5.</p>
          <button type="button" aria-label="Play video: VERTEX demo" style={{ marginTop: "16px", width: "100%", aspectRatio: "16/9", border: "0", borderRadius: "14px", background: "#2a2428", color: "#fff", display: "grid", placeItems: "center", font: "inherit", padding: "0" }}>
            <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "60px", height: "60px", borderRadius: "30px", background: "#BA024A", display: "grid", placeItems: "center" }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", fill: "#fff" }}>
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span style={{ fontSize: "13px" }}>Demo video · loads on tap</span>
            </span>
          </button>
        </section>
        <div style={{ height: "28px" }} />
      </main>
      <TabBar active={1} />
      <MobileRuntime />
    </div>
  );
}
