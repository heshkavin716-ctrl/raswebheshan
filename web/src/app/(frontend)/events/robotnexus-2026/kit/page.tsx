import type { Metadata } from 'next';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "RobotNexus 2026 event kit" };

export default function Page() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ background: "var(--raised)", color: "#fff" }}>
          <div className="wrap" style={{ paddingTop: "clamp(24px,3.33vw,48px)", paddingBottom: "clamp(24px,3.06vw,44px)" }}>
            <div style={{ fontSize: "13px", opacity: ".7" }}>
              <a href="#">RobotNexus 2026</a>
              {" / Event kit"}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "20px", flexWrap: "wrap" }}>
              <div>
                <h1 className="disp" style={{ fontSize: "clamp(32px,4.44vw,64px)", margin: "16px 0 12px" }}>RobotNexus 2026 event kit</h1>
                <p style={{ fontSize: "17px", opacity: ".8", margin: "0" }}>Everything you need for the build camp, in one place.</p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span className="pill" style={{ background: "#BA024A", color: "#fff" }}>Link only</span>
                <span className="pill" style={{ background: "#1f1f1f", color: "#fff", border: "1px solid #444" }}>Open until [end date]</span>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(25px,3.89vw,56px) 0" }}>
          <div className="wrap g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "20px" }}>
            <a href="#" style={{ border: "1px solid var(--line)", padding: "24px", display: "block" }}>
              <span style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Code</span>
              <b style={{ display: "block", fontSize: "20px", fontStretch: "112%", margin: "8px 0 6px", color: "var(--text)" }}>Starter firmware repo</b>
              <span style={{ fontSize: "14px", color: "var(--muted)" }}>GitHub · updated [date]</span>
            </a>
            <a href="#" style={{ border: "1px solid var(--line)", padding: "24px", display: "block" }}>
              <span style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Diagram</span>
              <b style={{ display: "block", fontSize: "20px", fontStretch: "112%", margin: "8px 0 6px", color: "var(--text)" }}>Wiring and pinout</b>
              <span style={{ fontSize: "14px", color: "var(--muted)" }}>PDF · 2 pages</span>
            </a>
            <a href="#" style={{ border: "1px solid var(--line)", padding: "24px", display: "block" }}>
              <span style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Slides</span>
              <b style={{ display: "block", fontSize: "20px", fontStretch: "112%", margin: "8px 0 6px", color: "var(--text)" }}>Day 1 to 4 slides</b>
              <span style={{ fontSize: "14px", color: "var(--muted)" }}>Google Drive folder</span>
            </a>
            <a href="#" style={{ border: "1px solid var(--line)", padding: "24px", display: "block" }}>
              <span style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Guide</span>
              <b style={{ display: "block", fontSize: "20px", fontStretch: "112%", margin: "8px 0 6px", color: "var(--text)" }}>Your first ESP32 project</b>
              <span style={{ fontSize: "14px", color: "var(--muted)" }}>Academy guide</span>
            </a>
            <a href="#" style={{ border: "1px solid var(--line)", padding: "24px", display: "block" }}>
              <span style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Rules</span>
              <b style={{ display: "block", fontSize: "20px", fontStretch: "112%", margin: "8px 0 6px", color: "var(--text)" }}>Challenge rules</b>
              <span style={{ fontSize: "14px", color: "var(--muted)" }}>On the competition page</span>
            </a>
            <div style={{ background: "var(--tint)", padding: "24px" }}>
              <b style={{ display: "block", fontSize: "16px", color: "var(--plum-text)" }}>Need help?</b>
              <p style={{ fontSize: "14.5px", color: "var(--text-2)", lineHeight: "1.55", margin: "8px 0 0" }}>{"Ask the technical team at the help desk, or in the participants' WhatsApp group."}</p>
            </div>
          </div>
        </section>
        <section style={{ padding: "0 0 clamp(32px,5.0vw,72px)" }}>
          <div className="wrap">
            <span className="lbl">Visibility states</span>
            <h2 className="disp" style={{ fontSize: "clamp(28px,2.5vw,36px)", color: "var(--text)", margin: "12px 0 24px" }}>What visitors see in each state</h2>
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "20px" }}>
              <div style={{ border: "1px solid var(--line)", padding: "24px" }}>
                <span className="pill" style={{ background: "var(--tint-ok)", color: "var(--ok-text)" }}>Public</span>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--text-2)", margin: "12px 0 0" }}>Listed on the event page and open to everyone. Search engines can index it.</p>
              </div>
              <div style={{ border: "1px solid var(--line)", padding: "24px" }}>
                <span className="pill" style={{ background: "var(--tint-accent)", color: "var(--plum-text)" }}>Link only</span>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--text-2)", margin: "12px 0 0" }}>Anyone with the link can open it. Hidden from search and the site menus.</p>
              </div>
              <div style={{ border: "1px solid var(--line)", padding: "24px" }}>
                <span className="pill" style={{ background: "var(--tint)", color: "var(--plum-text)" }}>Members</span>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--text-2)", margin: "12px 0 0" }}>Asks for a team sign-in first. Used for answer keys and private files.</p>
              </div>
            </div>
            <div style={{ marginTop: "28px", background: "#540045", color: "#fff", padding: "clamp(24px,2.78vw,40px)", display: "flex", gap: "28px", alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ flex: "1", minWidth: "280px" }}>
                <span className="pill" style={{ background: "#fff", color: "#540045" }}>Ended kit</span>
                <h3 className="disp" style={{ fontSize: "32px", margin: "14px 0 10px" }}>This event kit has closed.</h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", opacity: ".88", margin: "0" }}>RobotNexus 2026 ended on [date]. The files are no longer shared, but the guides and results are still here.</p>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <a href="#" style={{ background: "#fff", color: "#540045", padding: "13px 20px", borderRadius: "3px", fontWeight: "600" }}>See the results</a>
                <a href="#" style={{ border: "1px solid rgba(255,255,255,.6)", padding: "13px 20px", borderRadius: "3px", fontWeight: "600" }}>Browse the Academy</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
