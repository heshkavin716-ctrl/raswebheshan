import type { Metadata } from 'next';
import { GuideScreen } from '@/mobile/GuideScreen';
import { Responsive } from '@/mobile/Responsive';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "Your first ESP32 project" };

function Desktop() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ padding: "clamp(25px,3.89vw,56px) 0 32px" }}>
          <div className="wrap">
            <div style={{ fontSize: "13.5px", color: "var(--faint)" }}>
              <Link href="/academy/esp32">Academy</Link>
              {" / "}
              <a href="#">Build</a>
              {" / ESP32"}
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "22px", flexWrap: "wrap", alignItems: "center" }}>
              <span className="pill" style={{ background: "#540045", color: "#fff" }}>Guide · Beginner</span>
              <span style={{ fontSize: "14px", color: "var(--muted)" }}>12 min read</span>
              <span style={{ marginLeft: "auto", display: "flex", gap: "0", border: "1px solid var(--line-strong)", borderRadius: "3px", fontSize: "13.5px" }}>
                <a href="#" style={{ padding: "8px 12px", background: "#540045", color: "#fff" }}>English</a>
                <a href="#" style={{ padding: "8px 12px" }}>සිංහල</a>
                <a href="#" style={{ padding: "8px 12px" }}>தமிழ்</a>
              </span>
            </div>
            <h1 className="disp" style={{ fontSize: "clamp(32px,4.44vw,64px)", color: "var(--text)", margin: "20px 0 18px", maxWidth: "980px" }}>Your first ESP32 project: blink, read a sensor, send it over Wi-Fi</h1>
            <p style={{ fontSize: "20px", lineHeight: "1.55", color: "var(--text-2)", margin: "0", maxWidth: "820px" }}>A step-by-step start for absolute beginners. You need one ESP32 board, a USB cable and about an hour.</p>
            <div style={{ display: "flex", gap: "14px", alignItems: "center", marginTop: "28px", fontSize: "14px", color: "var(--muted)", flexWrap: "wrap" }}>
              <div data-picture-slot="" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "var(--tint)", fontSize: "10px", display: "grid", placeItems: "center", color: "var(--plum-text)" }}>Photo</div>
              <span>
                <b style={{ color: "var(--text)" }}>[Author name]</b>
                , Technical team · reviewed by [Reviewer] · updated [date]
              </span>
            </div>
          </div>
        </section>
        <div className="wrap">
          <div style={{ aspectRatio: "21/8", background: "linear-gradient(to top,#BA024A,#540045)", display: "flex", alignItems: "flex-end", padding: "28px", boxSizing: "border-box", color: "#fff" }}>
            <b className="disp" style={{ fontSize: "clamp(30px,2.78vw,40px)" }}>ESP32 · Wi-Fi · Sensors</b>
          </div>
        </div>
        <section style={{ padding: "clamp(25px,3.89vw,56px) 0 clamp(36px,5.56vw,80px)" }}>
          <div className="wrap stack-m" style={{ display: "flex", gap: "clamp(29px,4.44vw,64px)", flexWrap: "wrap", alignItems: "flex-start" }}>
            <aside style={{ flex: "1 1 240px", maxWidth: "280px" }}>
              <div style={{ background: "var(--tint)", padding: "22px" }}>
                <div style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700", marginBottom: "12px" }}>On this page</div>
                <a href="#" style={{ display: "block", padding: "7px 0 7px 12px", borderLeft: "3px solid #BA024A", fontWeight: "600", color: "var(--plum-text)" }}>What you need</a>
                <a href="#" style={{ display: "block", padding: "7px 0 7px 12px", borderLeft: "3px solid transparent", color: "var(--text-2)" }}>1. Set up Arduino IDE</a>
                <a href="#" style={{ display: "block", padding: "7px 0 7px 12px", borderLeft: "3px solid transparent", color: "var(--text-2)" }}>2. Blink the LED</a>
                <a href="#" style={{ display: "block", padding: "7px 0 7px 12px", borderLeft: "3px solid transparent", color: "var(--text-2)" }}>3. Read a sensor</a>
                <a href="#" style={{ display: "block", padding: "7px 0 7px 12px", borderLeft: "3px solid transparent", color: "var(--text-2)" }}>4. Send it over Wi-Fi</a>
                <a href="#" style={{ display: "block", padding: "7px 0 7px 12px", borderLeft: "3px solid transparent", color: "var(--text-2)" }}>Common problems</a>
              </div>
              <div style={{ border: "1px solid var(--line)", padding: "22px", marginTop: "16px" }}>
                <div style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700", marginBottom: "10px" }}>Learn it live</div>
                <b style={{ display: "block", fontSize: "18px", fontStretch: "115%", color: "var(--plum-text)" }}>RobotNexus 2026</b>
                <p style={{ fontSize: "14px", color: "var(--muted)", lineHeight: "1.5", margin: "6px 0 10px" }}>Build this in a team, with mentors.</p>
                <a href="#" style={{ fontWeight: "600", color: "var(--accent-text)", fontSize: "14px" }}>See the event →</a>
              </div>
            </aside>
            <article style={{ flex: "999 1 560px", minWidth: "0", maxWidth: "760px" }}>
              <h2 className="disp" style={{ fontSize: "30px", color: "var(--text)", margin: "0 0 16px" }}>What you need</h2>
              <ul style={{ fontSize: "17.5px", lineHeight: "1.8", color: "var(--text-2)", margin: "0 0 28px", paddingLeft: "22px" }}>
                <li>ESP32 DevKit V1 board</li>
                <li>Micro-USB data cable</li>
                <li>DHT11 temperature sensor and 3 jumper wires</li>
              </ul>
              <h2 className="disp" style={{ fontSize: "30px", color: "var(--text)", margin: "0 0 16px" }}>2. Blink the LED</h2>
              <p style={{ fontSize: "18px", lineHeight: "1.75", color: "var(--text-2)", margin: "0 0 20px" }}>Every ESP32 board has a small LED on pin 2. Upload this sketch and it should flash once a second.</p>
              <pre style={{ background: "#000", color: "#f3e9ef", padding: "22px", fontSize: "14.5px", lineHeight: "1.6", overflowX: "auto", margin: "0 0 12px", borderLeft: "4px solid #BA024A" }}>
                <code>{"void setup() { pinMode(2, OUTPUT); }\nvoid loop() {\n  digitalWrite(2, HIGH); delay(500);\n  digitalWrite(2, LOW);  delay(500);\n}"}</code>
              </pre>
              <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "28px" }}>
                <button type="button" style={{ font: "inherit", fontSize: "13.5px", border: "1px solid var(--line-strong)", background: "var(--page)", padding: "7px 12px", borderRadius: "3px" }}>Copy code</button>
              </div>
              <div style={{ background: "var(--tint)", padding: "20px 22px", marginBottom: "28px" }}>
                <b style={{ color: "var(--plum-text)" }}>If nothing happens:</b>
                {' '}
                <span style={{ fontSize: "16.5px", lineHeight: "1.65", color: "var(--text-2)" }}>hold the BOOT button while the upload starts. Some boards need it.</span>
              </div>
              <div data-picture-slot="" style={{ width: "100%", aspectRatio: "16/9", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "14px" }}>Wiring diagram: ESP32 to DHT11</div>
              <p style={{ fontSize: "13.5px", color: "var(--faint)", margin: "10px 0 36px" }}>Figure 1. Wiring diagram, with alt text in all three languages.</p>
              <div style={{ borderTop: "1px solid var(--line)", paddingTop: "28px", display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap" }}>
                <a href="#" style={{ display: "block" }}>
                  <span style={{ fontSize: "13px", color: "var(--faint)" }}>Previous guide</span>
                  <b style={{ display: "block", fontSize: "18px", fontStretch: "112%", color: "var(--plum-text)" }}>Arduino in 30 minutes</b>
                </a>
                <a href="#" style={{ display: "block", textAlign: "right" }}>
                  <span style={{ fontSize: "13px", color: "var(--faint)" }}>Next guide</span>
                  <b style={{ display: "block", fontSize: "18px", fontStretch: "112%", color: "var(--plum-text)" }}>Drive two motors with an L298N</b>
                </a>
              </div>
              <p style={{ fontSize: "13.5px", color: "var(--faint)", marginTop: "28px" }}>News stories use this same template: category, date and author on top, gallery and YouTube embed in the body, related event in the side.</p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function Page() {
  return (
    <Responsive mobile={<GuideScreen />}>
      <Desktop />
    </Responsive>
  );
}
