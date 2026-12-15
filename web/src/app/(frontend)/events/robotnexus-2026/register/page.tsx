import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "Register for RobotNexus 2026" };

export default function Page() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ background: "#540045", color: "#fff" }}>
          <div className="wrap" style={{ paddingTop: "clamp(24px,3.33vw,48px)", paddingBottom: "clamp(24px,3.33vw,48px)" }}>
            <div style={{ fontSize: "13px", opacity: ".8" }}>
              <Link href="/events">Events</Link>
              {" / "}
              <a href="#">RobotNexus 2026</a>
              {" / Register"}
            </div>
            <h1 className="disp" style={{ fontSize: "clamp(32px,4.44vw,64px)", margin: "16px 0 10px" }}>Register your team</h1>
            <p style={{ fontSize: "18px", opacity: ".9", margin: "0" }}>RobotNexus 2026 · Powered by [Title partner]</p>
          </div>
        </section>
        <section style={{ padding: "clamp(25px,3.89vw,56px) 0 clamp(36px,5.56vw,80px)" }}>
          <div className="wrap stack-m" style={{ display: "flex", gap: "clamp(24px,3.33vw,48px)", flexWrap: "wrap", alignItems: "flex-start" }}>
            <form style={{ flex: "1 1 560px", background: "var(--tint)", padding: "36px", display: "grid", gap: "18px", boxSizing: "border-box" }}>
              <div className="g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "14px" }}>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                  Team name
                  <input type="text" style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }} />
                </label>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                  Your name
                  <input type="text" style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }} />
                </label>
              </div>
              <div className="g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "14px" }}>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                  Email
                  <input type="email" style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }} />
                </label>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                  Team members (names)
                  <input type="text" style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }} />
                </label>
              </div>
              <div style={{ background: "var(--page)", border: "1.5px solid var(--line-strong)", padding: "22px", display: "grid", gap: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
                  <b style={{ fontSize: "16px", color: "var(--plum-text)" }}>Share your CV with Zone24x7 (optional)</b>
                  <span className="pill" style={{ background: "var(--tint-accent)", color: "var(--plum-text)" }}>Optional</span>
                </div>
                <p style={{ fontSize: "14px", color: "var(--muted)", margin: "0", lineHeight: "1.55" }}>{"Zone24x7 asked for CVs for internships. Leave this empty if you'd rather not."}</p>
                <label style={{ display: "flex", gap: "14px", alignItems: "center", border: "1.5px dashed var(--line-strong)", padding: "16px", fontSize: "14.5px", color: "var(--plum-text)", fontWeight: "600" }}>
                  <span style={{ background: "#540045", color: "#fff", padding: "9px 14px", borderRadius: "3px" }}>Choose PDF</span>
                  No file chosen · PDF, up to 5 MB
                </label>
                <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "13.5px", lineHeight: "1.5", color: "var(--text-2)" }}>
                  <input type="checkbox" style={{ accentColor: "#BA024A", width: "18px", height: "18px", marginTop: "2px", flex: "none" }} />
                  I agree that RAS of IIT sends my CV to Zone24x7 only. RAS keeps it private, never publishes it, and deletes it on [date].
                </label>
                <p style={{ fontSize: "12.5px", color: "var(--faint)", margin: "0" }}>The upload only appears on forms where a company asked for CVs. The box is left unticked until you tick it.</p>
              </div>
              <button type="button" style={{ background: "#BA024A", color: "#fff", border: "0", padding: "15px 22px", borderRadius: "3px", font: "inherit", fontWeight: "600", justifySelf: "start" }}>Register team</button>
            </form>
            <aside style={{ flex: "1 1 300px", display: "grid", gap: "14px" }}>
              <div style={{ border: "1px solid var(--line)", padding: "22px" }}>
                <span className="lbl">Admin setting for this form</span>
                <div style={{ display: "grid", gap: "10px", marginTop: "16px", fontSize: "14.5px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>CV upload</span>
                    <b style={{ color: "var(--ok-text)" }}>On</b>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>For company</span>
                    <b>Zone24x7</b>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Delete CVs after</span>
                    <b>[30 days after the event]</b>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Storage</span>
                    <b>Private, not public media</b>
                  </div>
                </div>
              </div>
              <div style={{ background: "#540045", color: "#fff", padding: "22px", fontSize: "14.5px", lineHeight: "1.55" }}>Whoever has the Sponsors manager role downloads the CVs for that company from the admin. Nobody else sees them.</div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
