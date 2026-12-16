import Link from 'next/link';
import { TabBar } from './TabBar';
import { MobileRuntime } from './MobileRuntime';

export function LearnScreen() {
  return (
    <div className="scr" data-screen="Learn">
      <header className="ab">
        <h1 className="d" style={{ fontSize: "24px", margin: "0 0 0 10px", flex: "1", color: "#ffffff" }}>Academy</h1>
        <button type="button" className="ib" aria-label="Search guides">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
        </button>
      </header>
      <main style={{ flex: "1" }}>
        <section style={{ padding: "16px 20px 0" }}>
          <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.5", color: "#ddd5da" }}>{"Free guides from our workshops. Start with the VERTEX'26 IoT practicals on the ESP32."}</p>
          <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
            <span className="chip on">English</span>
            <span className="chip">සිංහල</span>
            <span className="chip">தமிழ்</span>
          </div>
        </section>
        <section style={{ margin: "18px 20px 0", padding: "16px", borderRadius: "16px", background: "#540045", color: "#fff" }}>
          <div style={{ fontSize: "11.5px", letterSpacing: ".14em", textTransform: "uppercase", fontWeight: "700", color: "#ffb3cf" }}>Pick up where you left off</div>
          <b style={{ display: "block", fontSize: "18px", marginTop: "8px" }}>{"VERTEX'26 IoT workshop"}</b>
          <div style={{ fontSize: "13px", color: "#e9d3df", marginTop: "4px" }}>Practical 4 of 5 · A website inside your ESP32</div>
          <div style={{ height: "6px", borderRadius: "3px", background: "rgba(255,255,255,.2)", marginTop: "12px" }}>
            <div style={{ width: "60%", height: "6px", borderRadius: "3px", background: "#ff8fb8" }} />
          </div>
          <Link href="/learn/esp32-web-control" className="btn" style={{ marginTop: "14px", minHeight: "46px", background: "#161616", color: "#f07aa8" }}>Continue</Link>
        </section>
        <section style={{ padding: "24px 20px 0" }}>
          <span className="l">{"VERTEX'26 IoT workshop"}</span>
          <ol style={{ listStyle: "none", margin: "12px 0 0", padding: "0" }}>
            <li>
              <Link href="/learn/esp32" className="row">
                <span style={{ width: "32px", height: "32px", borderRadius: "16px", background: "#BA024A", color: "#fff", display: "grid", placeItems: "center", fontWeight: "800", fontSize: "14px", flex: "none" }}>1</span>
                <span style={{ flex: "1" }}>
                  <b style={{ fontSize: "15.5px" }}>LED blinking</b>
                  <br />
                  <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Practical 1 · ESP32 fundamentals</span>
                </span>
              </Link>
            </li>
            <li>
              <Link href="/learn/esp32-buzzer" className="row">
                <span style={{ width: "32px", height: "32px", borderRadius: "16px", background: "#BA024A", color: "#fff", display: "grid", placeItems: "center", fontWeight: "800", fontSize: "14px", flex: "none" }}>2</span>
                <span style={{ flex: "1" }}>
                  <b style={{ fontSize: "15.5px" }}>Buzzer with tone()</b>
                  <br />
                  <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Practical 2 · Sound output</span>
                </span>
              </Link>
            </li>
            <li>
              <Link href="/learn/esp32-push-button" className="row">
                <span style={{ width: "32px", height: "32px", borderRadius: "16px", border: "2px solid #BA024A", color: "#ff5c96", display: "grid", placeItems: "center", fontWeight: "800", fontSize: "14px", flex: "none", boxSizing: "border-box" }}>3</span>
                <span style={{ flex: "1" }}>
                  <b style={{ fontSize: "15.5px" }}>Push button input</b>
                  <br />
                  <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Practical 3 · Reading an input</span>
                </span>
              </Link>
            </li>
            <li>
              <Link href="/learn/esp32-web-control" className="row">
                <span style={{ width: "32px", height: "32px", borderRadius: "16px", border: "2px solid #BA024A", color: "#ff5c96", display: "grid", placeItems: "center", fontWeight: "800", fontSize: "14px", flex: "none", boxSizing: "border-box" }}>4</span>
                <span style={{ flex: "1" }}>
                  <b style={{ fontSize: "15.5px" }}>A website inside your ESP32</b>
                  <br />
                  <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Practical 4 · Control LEDs from your phone</span>
                </span>
              </Link>
            </li>
            <li>
              <Link href="/learn/esp32-grand-finale" className="row">
                <span style={{ width: "32px", height: "32px", borderRadius: "16px", border: "2px solid #BA024A", color: "#ff5c96", display: "grid", placeItems: "center", fontWeight: "800", fontSize: "14px", flex: "none", boxSizing: "border-box" }}>5</span>
                <span style={{ flex: "1" }}>
                  <b style={{ fontSize: "15.5px" }}>Grand finale: Doomsday Hangman</b>
                  <br />
                  <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Practical 5 · Many boards, one game</span>
                </span>
              </Link>
            </li>
            <li>
              <a href="#" className="row">
                <span style={{ width: "32px", height: "32px", borderRadius: "16px", border: "2px solid #BA024A", color: "#ff5c96", display: "grid", placeItems: "center", fontWeight: "800", fontSize: "14px", flex: "none", boxSizing: "border-box" }}>+</span>
                <span style={{ flex: "1" }}>
                  <b style={{ fontSize: "15.5px" }}>Line followers and micromouse</b>
                  <br />
                  <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Coming next, from Tracktion and RobotNexus</span>
                </span>
              </a>
            </li>
          </ol>
        </section>
        <section style={{ padding: "24px 0 0" }}>
          <div style={{ padding: "0 20px" }}>
            <span className="l">New guides</span>
          </div>
          <div style={{ display: "flex", gap: "12px", overflowX: "auto", padding: "12px 20px 4px" }}>
            <Link href="/events/vertex-26/kit" className="card" style={{ flex: "0 0 220px" }}>
              <img src="/img/m/vx-kit-wiring.png" alt="The VERTEX kit pin map wiring diagram" style={{ height: "124px", width: "100%", objectFit: "cover", display: "block", background: "#fff" }} />
              <div style={{ padding: "12px" }}>
                <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>Kit</span>
                <b style={{ display: "block", fontSize: "15.5px", marginTop: "8px" }}>The VERTEX kit pin map</b>
                <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Every part and its ESP32 pin</span>
              </div>
            </Link>
            <Link href="/learn/esp32-web-control" className="card" style={{ flex: "0 0 220px" }}>
              <img src="/img/m/vx-p04-wiring.png" alt="A website inside your ESP32 wiring diagram" style={{ height: "124px", width: "100%", objectFit: "cover", display: "block", background: "#fff" }} />
              <div style={{ padding: "12px" }}>
                <span className="pill" style={{ background: "#121012", color: "#f07aa8" }}>Beginner</span>
                <b style={{ display: "block", fontSize: "15.5px", marginTop: "8px" }}>A website inside your ESP32</b>
                <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Practical 4 · LEDs, buzzer and a switch</span>
              </div>
            </Link>
          </div>
        </section>
        <section style={{ padding: "22px 20px 24px" }}>
          <a href="#" className="card" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px" }}>
            <span style={{ flex: "1" }}>
              <b style={{ display: "block", fontSize: "15.5px" }}>Robotics glossary</b>
              <span style={{ fontSize: "13px", color: "#a99ea5" }}>Plain words for servo, PWM, IMU and more</span>
            </span>
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#8f848b" }}>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </section>
      </main>
      <TabBar active={5} />
      <MobileRuntime />
    </div>
  );
}
