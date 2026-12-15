import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "RobotNexus 2026" };

export default function Page() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ background: "#540045", color: "#fff" }}>
          <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "clamp(25px,3.89vw,56px)", paddingTop: "clamp(25px,3.89vw,56px)", paddingBottom: "clamp(25px,3.89vw,56px)", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: "13px", opacity: ".8" }}>
                <Link href="/events">Events</Link>
                {" / RobotNexus 2026"}
              </div>
              <span className="pill" style={{ background: "#BA024A", color: "#fff", marginTop: "22px" }}>Workshop · Registration open</span>
              <h1 className="disp" style={{ fontSize: "clamp(32px,5.56vw,80px)", margin: "18px 0 8px" }}>RobotNexus 2026</h1>
              <div style={{ fontSize: "18px", fontWeight: "600", opacity: ".9", marginBottom: "18px" }}>Powered by [Title partner]</div>
              <p style={{ fontSize: "18px", lineHeight: "1.6", opacity: ".9", margin: "0" }}>A four-day build camp. Every team leaves with a working wall-following robot and races it on the last day.</p>
              <div className="g2 keep2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "1px", background: "rgba(255,255,255,.2)", marginTop: "28px" }}>
                <div style={{ background: "#540045", padding: "14px 14px 14px 0" }}>
                  <span style={{ fontSize: "12px", opacity: ".7", textTransform: "uppercase", letterSpacing: ".1em" }}>When</span>
                  <b style={{ display: "block", fontSize: "17px", marginTop: "4px" }}>[Dates to confirm]</b>
                </div>
                <div style={{ background: "#540045", padding: "14px" }}>
                  <span style={{ fontSize: "12px", opacity: ".7", textTransform: "uppercase", letterSpacing: ".1em" }}>Where</span>
                  <b style={{ display: "block", fontSize: "17px", marginTop: "4px" }}>IIT, Colombo</b>
                </div>
                <div style={{ background: "#540045", padding: "14px 14px 14px 0" }}>
                  <span style={{ fontSize: "12px", opacity: ".7", textTransform: "uppercase", letterSpacing: ".1em" }}>Who</span>
                  <b style={{ display: "block", fontSize: "17px", marginTop: "4px" }}>Teams of 3 to 4</b>
                </div>
                <div style={{ background: "#540045", padding: "14px" }}>
                  <span style={{ fontSize: "12px", opacity: ".7", textTransform: "uppercase", letterSpacing: ".1em" }}>Cost</span>
                  <b style={{ display: "block", fontSize: "17px", marginTop: "4px" }}>[Fee or free]</b>
                </div>
              </div>
              <div style={{ display: "flex", gap: "12px", marginTop: "28px", flexWrap: "wrap" }}>
                <Link href="/events/robotnexus-2026/register" style={{ background: "#fff", color: "#540045", padding: "15px 22px", borderRadius: "3px", fontWeight: "600" }}>Register your team</Link>
                <a href="#" style={{ border: "1px solid rgba(255,255,255,.6)", padding: "15px 22px", borderRadius: "3px", fontWeight: "600" }}>Add to calendar</a>
              </div>
            </div>
            <div className="poster-first" style={{ aspectRatio: "4/5", maxHeight: "560px", overflow: "hidden", justifySelf: "end" }}>
              <img src="/img/robotnexus.jpg" alt="RobotNexus poster" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </section>
        <nav aria-label="On this page" style={{ borderBottom: "1px solid var(--line)", background: "var(--page)" }}>
          <div className="wrap tabs" style={{ display: "flex", gap: "0", flexWrap: "wrap" }}>
            <Link href="/events/robotnexus-2026" style={{ padding: "18px 22px", borderBottom: "3px solid #BA024A", fontWeight: "600" }}>Overview</Link>
            <a href="#" style={{ padding: "18px 22px", color: "var(--muted)" }}>Schedule</a>
            <Link href="/events/robotnexus-2026/kit" style={{ padding: "18px 22px", color: "var(--muted)" }}>Event kit</Link>
            <Link href="/sponsors" style={{ padding: "18px 22px", color: "var(--muted)" }}>Sponsors</Link>
            <a href="#" style={{ padding: "18px 22px", color: "var(--muted)" }}>Updates</a>
          </div>
        </nav>
        <section style={{ padding: "clamp(32px,5.0vw,72px) 0" }}>
          <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "clamp(29px,4.44vw,64px)", alignItems: "start" }}>
            <div>
              <span className="lbl">Schedule</span>
              <h2 className="disp" style={{ fontSize: "clamp(30px,3.06vw,44px)", color: "var(--text)", margin: "14px 0 24px" }}>Four days, one robot.</h2>
              <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: "18px", padding: "18px 0", borderTop: "1px solid var(--line)" }}>
                <b style={{ fontSize: "13px", color: "var(--plum-text)" }}>Day 1</b>
                <span style={{ fontSize: "15.5px", lineHeight: "1.5" }}>Electronics, sensors and the kit</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: "18px", padding: "18px 0", borderTop: "1px solid var(--line)" }}>
                <b style={{ fontSize: "13px", color: "var(--plum-text)" }}>Day 2</b>
                <span style={{ fontSize: "15.5px", lineHeight: "1.5" }}>Motor control and wall following</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: "18px", padding: "18px 0", borderTop: "1px solid var(--line)" }}>
                <b style={{ fontSize: "13px", color: "var(--plum-text)" }}>Day 3</b>
                <span style={{ fontSize: "15.5px", lineHeight: "1.5" }}>Tuning and test runs</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: "18px", padding: "18px", background: "#540045", color: "#fff" }}>
                <b style={{ fontSize: "13px" }}>Day 4</b>
                <span style={{ fontSize: "15.5px", lineHeight: "1.5" }}>Timed challenge and awards</span>
              </div>
            </div>
            <div>
              <div style={{ background: "var(--tint)", padding: "28px" }}>
                <span className="lbl">Event kit</span>
                <h3 className="disp" style={{ fontSize: "28px", color: "var(--plum-text)", margin: "12px 0 10px" }}>Code, diagrams and slides</h3>
                <p style={{ fontSize: "15.5px", lineHeight: "1.6", color: "var(--text-2)", margin: "0 0 16px" }}>GitHub repos, wiring diagrams and Drive folders for participants.</p>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
                  <Link href="/events/robotnexus-2026/kit" style={{ background: "#BA024A", color: "#fff", padding: "12px 18px", borderRadius: "3px", fontWeight: "600" }}>Open event kit</Link>
                  <span className="pill" style={{ background: "#fff", color: "#540045", border: "1px solid var(--line-strong)" }}>Participants only</span>
                </div>
              </div>
              <div style={{ marginTop: "20px", border: "1px solid var(--line)", aspectRatio: "16/9", display: "grid", placeItems: "center", background: "#0F0F0F", color: "#fff", position: "relative" }}>
                <button type="button" aria-label="Load the highlights video from YouTube" style={{ width: "72px", height: "72px", borderRadius: "50%", background: "#BA024A", border: "0", color: "#fff", fontSize: "24px" }}>▶</button>
                <span style={{ position: "absolute", bottom: "12px", left: "0", right: "0", textAlign: "center", fontSize: "13px", opacity: ".75" }}>Highlights on YouTube · loads only when you press play</span>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "0 0 clamp(36px,5.56vw,80px)" }}>
          <div className="wrap">
            <span className="lbl">Sponsors of this event</span>
            <h2 className="disp" style={{ fontSize: "clamp(30px,3.06vw,44px)", color: "var(--text)", margin: "14px 0 28px" }}>Made possible by</h2>
            <a href="#" style={{ border: "1px solid var(--line)", padding: "24px", display: "grid", gridTemplateColumns: "140px 1fr", gap: "24px", alignItems: "center" }}>
              <div data-picture-slot="contain" style={{ width: "140px", height: "80px", background: "var(--tint)", display: "grid", placeItems: "center", fontSize: "12px", color: "var(--plum-text)" }}>Logo</div>
              <div>
                <span style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Title partner</span>
                <b style={{ display: "block", fontSize: "24px", fontStretch: "115%", marginTop: "4px" }}>[Title partner]</b>
              </div>
            </a>
            <div style={{ marginTop: "8px", borderBottom: "1px solid var(--line)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: "20px", padding: "18px 0", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Platinum</span>
                <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", fontWeight: "600", color: "var(--muted)", fontSize: "20px" }}>
                  <a href="#">[Platinum partner]</a>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: "20px", padding: "18px 0", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Gold</span>
                <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", fontWeight: "600", color: "var(--muted)", fontSize: "19px" }}>
                  <a href="#">Zone24x7</a>
                  <a href="#">WSO2</a>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: "20px", padding: "18px 0", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Silver</span>
                <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", fontWeight: "600", color: "var(--muted)", fontSize: "17px" }}>
                  <a href="#">Virtusa</a>
                  <a href="#">Nagarro</a>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: "20px", padding: "18px 0", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Bronze</span>
                <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", fontWeight: "600", color: "var(--muted)", fontSize: "16px" }}>
                  <a href="#">Blue Chip</a>
                  <a href="#">Hackathons.lk</a>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: "20px", padding: "18px 0", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Collaborative</span>
                <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", fontWeight: "600", color: "var(--muted)", fontSize: "15px" }}>
                  <a href="#">[Collaborative]</a>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: "20px", padding: "18px 0", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>In-kind</span>
                <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", fontWeight: "600", color: "var(--muted)", fontSize: "15px" }}>
                  <a href="#">Media: Hi Online</a>
                  <a href="#">Hardware: [Partner]</a>
                  <a href="#">Food and beverage: [Partner]</a>
                  <a href="#">Printing: [Partner]</a>
                </div>
              </div>
            </div>
            <p style={{ fontSize: "13.5px", color: "var(--faint)", margin: "14px 0 0" }}>
              {"Logos stay on this page after a deal ends. "}
              <a href="#" style={{ color: "var(--accent-text)", fontWeight: "600" }}>Sponsor a future event →</a>
            </p>
          </div>
        </section>
        <section style={{ background: "var(--raised)", color: "#fff", padding: "clamp(36px,5.56vw,80px) 0" }}>
          <div className="wrap">
            <span className="lbl" style={{ color: "#ff6aa1" }}>Updates</span>
            <h2 className="disp" style={{ fontSize: "clamp(30px,3.06vw,44px)", margin: "14px 0 28px" }}>From the event</h2>
            <div className="g4" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "20px" }}>
              <div style={{ background: "#1a1a1a", padding: "22px" }}>
                <span style={{ fontSize: "12px", color: "#ff6aa1", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".1em" }}>Announcement</span>
                <p style={{ fontSize: "15px", lineHeight: "1.55", margin: "10px 0 12px" }}>Registrations are open for RobotNexus 2026.</p>
                <span style={{ fontSize: "12.5px", opacity: ".6" }}>[Date] · Shared on 5 channels</span>
              </div>
              <div style={{ background: "#1a1a1a", padding: "22px" }}>
                <span style={{ fontSize: "12px", color: "#ff6aa1", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".1em" }}>24 hours to go</span>
                <p style={{ fontSize: "15px", lineHeight: "1.55", margin: "10px 0 12px" }}>Bring your laptop and the kit checklist.</p>
                <span style={{ fontSize: "12.5px", opacity: ".6" }}>[Date] · Shared on 5 channels</span>
              </div>
              <div style={{ background: "#1a1a1a", padding: "22px", opacity: ".55" }}>
                <span style={{ fontSize: "12px", color: "#ff6aa1", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".1em" }}>Sponsor thanks</span>
                <p style={{ fontSize: "15px", lineHeight: "1.55", margin: "10px 0 12px" }}>Appears after the event.</p>
                <span style={{ fontSize: "12.5px" }}>Scheduled</span>
              </div>
              <div style={{ background: "#1a1a1a", padding: "22px", opacity: ".55" }}>
                <span style={{ fontSize: "12px", color: "#ff6aa1", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".1em" }}>Recap</span>
                <p style={{ fontSize: "15px", lineHeight: "1.55", margin: "10px 0 12px" }}>Photos and results, linked to the news story.</p>
                <span style={{ fontSize: "12.5px" }}>Scheduled</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "28px", fontSize: "14px", flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ opacity: ".7" }}>Share this event:</span>
              <a href="#" style={{ border: "1px solid rgba(255,255,255,.3)", padding: "7px 12px", borderRadius: "999px" }}>Facebook</a>
              <a href="#" style={{ border: "1px solid rgba(255,255,255,.3)", padding: "7px 12px", borderRadius: "999px" }}>LinkedIn</a>
              <a href="#" style={{ border: "1px solid rgba(255,255,255,.3)", padding: "7px 12px", borderRadius: "999px" }}>WhatsApp</a>
              <button type="button" style={{ border: "1px solid rgba(255,255,255,.3)", padding: "7px 12px", borderRadius: "999px", background: "none", color: "#fff", font: "inherit" }}>Copy link</button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
