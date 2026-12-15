import Link from 'next/link';
import { MobileRuntime } from './MobileRuntime';

export function GuideScreen() {
  return (
    <div className="scr" data-screen="Guide">
      <header className="ab" style={{ flexWrap: "wrap", height: "auto", paddingTop: "6px" }}>
        <Link href="/learn" className="ib" aria-label="Back to Academy">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span style={{ flex: "1", fontSize: "14px", color: "#bdb3b9" }}>{"Academy · VERTEX'26"}</span>
        <div style={{ display: "flex", border: "1px solid rgba(255,255,255,.12)", borderRadius: "18px", fontSize: "13px", fontWeight: "600", overflow: "hidden" }}>
          <span style={{ padding: "8px 10px", background: "#540045", color: "#fff" }}>EN</span>
          <span style={{ padding: "8px 10px" }}>සිං</span>
          <span style={{ padding: "8px 10px" }}>தமி</span>
        </div>
        <div style={{ flexBasis: "100%", height: "3px", background: "#211c1f", margin: "6px -6px 0 -8px" }}>
          <div style={{ width: "35%", height: "3px", background: "#BA024A" }} />
        </div>
      </header>
      <main style={{ flex: "1", padding: "18px 20px 0" }}>
        <div style={{ display: "flex", gap: "6px" }}>
          <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>Beginner</span>
          <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>Practical 1 of 5</span>
        </div>
        <h1 className="d" style={{ fontSize: "32px", color: "#ffffff", margin: "12px 0 12px" }}>LED blinking with the ESP32</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "#bdb3b9" }}>
          <span style={{ width: "36px", height: "36px", borderRadius: "18px", background: "#540045", color: "#fff", display: "grid", placeItems: "center", fontWeight: "800", fontSize: "13px" }}>RAS</span>
          <span>
            <b style={{ color: "#f2eef0" }}>IEEE RAS of IIT</b>
            <br />
            {"From the VERTEX\\'26 workshop"}
          </span>
        </div>
        <div style={{ marginTop: "18px", padding: "16px", borderRadius: "14px", background: "#121012" }}>
          <span className="l">In short</span>
          <p style={{ margin: "8px 0 0", fontSize: "15.5px", lineHeight: "1.55" }}>You will wire an LED to an ESP32 pin and make it blink, using a named constant so the code is easy to change.</p>
        </div>
        <button type="button" style={{ marginTop: "14px", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "50px", padding: "0 14px", background: "#161616", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", font: "inherit", fontWeight: "600", fontSize: "15px", color: "#f07aa8" }}>
          On this page
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        <h2 className="d" style={{ fontSize: "22px", margin: "26px 0 10px", color: "#ffffff" }}>What you need</h2>
        <ul style={{ listStyle: "none", margin: "0", padding: "0", fontSize: "15.5px" }}>
          <li style={{ display: "flex", gap: "10px", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
            <input type="checkbox" id="p1" style={{ width: "22px", height: "22px", accentColor: "#BA024A" }} />
            <label htmlFor="p1">ESP32 development board</label>
          </li>
          <li style={{ display: "flex", gap: "10px", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
            <input type="checkbox" id="p2" style={{ width: "22px", height: "22px", accentColor: "#BA024A" }} />
            <label htmlFor="p2">Breadboard and jumper wires</label>
          </li>
          <li style={{ display: "flex", gap: "10px", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
            <input type="checkbox" id="p3" style={{ width: "22px", height: "22px", accentColor: "#BA024A" }} />
            <label htmlFor="p3">1 red LED and a 220 Ω resistor</label>
          </li>
          <li style={{ display: "flex", gap: "10px", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
            <input type="checkbox" id="p4" style={{ width: "22px", height: "22px", accentColor: "#BA024A" }} />
            <label htmlFor="p4">USB data cable</label>
          </li>
          <li style={{ display: "flex", gap: "10px", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
            <input type="checkbox" id="p5" style={{ width: "22px", height: "22px", accentColor: "#BA024A" }} />
            <label htmlFor="p5">Arduino IDE 2.0 or later</label>
          </li>
        </ul>
        <h2 className="d" style={{ fontSize: "22px", margin: "26px 0 10px", color: "#ffffff" }}>1. Wire it</h2>
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: "#e6dfe3" }}>{"Connect GPIO 23 to the resistor, the resistor to the LED's long leg, and the short leg to GND. Then set the pin as an output and switch it on and off."}</p>
        <div style={{ marginTop: "14px", borderRadius: "14px", overflow: "hidden", background: "#0a0a0a" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 6px 6px 14px", background: "#1c1a1b", color: "#cfc5cb", fontSize: "12.5px" }}>
            solution.ino
            <button type="button" style={{ minHeight: "36px", padding: "0 12px", border: "0", borderRadius: "8px", background: "#2b282a", color: "#fff", font: "inherit", fontWeight: "600" }}>Copy</button>
          </div>
          <pre style={{ margin: "0", padding: "14px", color: "#f3e9ef", fontSize: "13px", lineHeight: "1.55", overflowX: "auto" }}>
            <code>{"const int LED_PIN = 23;\n\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(LED_PIN, HIGH); delay(1000);\n  digitalWrite(LED_PIN, LOW);  delay(1000);\n}"}</code>
          </pre>
        </div>
        <img src="/img/m/vx-p01-wiring.png" alt="Practical 1 wiring: GPIO 23, resistor, LED, GND" style={{ width: "100%", borderRadius: "14px", background: "#fff", marginTop: "16px", height: "auto", display: "block", objectFit: "contain" }} />
        <button type="button" aria-label="Play video: Blink the LED" style={{ marginTop: "16px", width: "100%", aspectRatio: "16/9", border: "0", borderRadius: "14px", background: "#2a2428", color: "#fff", display: "grid", placeItems: "center", font: "inherit", padding: "0" }}>
          <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "60px", height: "60px", borderRadius: "30px", background: "#BA024A", display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: "24px", height: "24px", fill: "#fff" }}>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span style={{ fontSize: "13px" }}>Watch on YouTube · loads on tap</span>
          </span>
        </button>
        <div style={{ marginTop: "22px", padding: "14px", borderRadius: "14px", border: "1px solid rgba(255,255,255,.12)", fontSize: "14.5px", lineHeight: "1.5" }}>
          <b>Next in this path:</b>
          {" Practical 2, make a buzzer sound with tone(). "}
          <Link href="/competitions/micromaze" style={{ color: "#f07aa8", fontWeight: "600", textDecoration: "underline" }}>Ready to compete? See MicroMaze.</Link>
        </div>
        <div style={{ height: "24px" }} />
      </main>
      <div style={{ position: "sticky", bottom: "0", zIndex: "3", background: "#161616", borderTop: "1px solid rgba(255,255,255,.12)", padding: "10px 16px 22px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "10px" }}>
        <Link href="/learn" className="btn2" style={{ minHeight: "48px", fontSize: "14.5px" }}>Previous</Link>
        <Link href="/learn/esp32" className="btn" style={{ minHeight: "48px", fontSize: "14.5px" }}>Next: Buzzer</Link>
      </div>
      <MobileRuntime />
    </div>
  );
}
