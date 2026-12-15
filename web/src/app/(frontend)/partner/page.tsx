import type { Metadata } from 'next';
import { PartnerScreen } from '@/mobile/PartnerScreen';
import { Responsive } from '@/mobile/Responsive';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "Partner with us" };

function Desktop() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ background: "linear-gradient(to top,#BA024A,#540045)", color: "#fff" }}>
          <div className="wrap" style={{ paddingTop: "clamp(29px,4.44vw,64px)", paddingBottom: "clamp(29px,4.44vw,64px)" }}>
            <div style={{ fontSize: "13px", opacity: ".8" }}>
              <Link href="/sponsors">Sponsors</Link>
              {" / Partner with us"}
            </div>
            <h1 className="disp" style={{ fontSize: "clamp(32px,5.83vw,84px)", margin: "18px 0 16px", maxWidth: "900px" }}>Back the next generation of robotics engineers.</h1>
            <p style={{ fontSize: "19px", lineHeight: "1.55", maxWidth: "640px", margin: "0", opacity: ".9" }}>{"Sponsor one event or the whole year. Tell us what you'd like and our sponsorship team replies within [3 working days]."}</p>
          </div>
        </section>
        <section style={{ padding: "clamp(32px,5.0vw,72px) 0 clamp(40px,6.25vw,90px)" }}>
          <div className="wrap" style={{ display: "flex", gap: "clamp(25px,3.89vw,56px)", flexWrap: "wrap", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 380px", minWidth: "0" }}>
              <span className="lbl">Ways to partner</span>
              <p style={{ fontSize: "15.5px", lineHeight: "1.6", color: "var(--muted)", margin: "16px 0 4px" }}>
                {"Six packages for each event, set by our sponsorship team. Prices are in the sponsor deck. "}
                <a href="#" style={{ color: "var(--accent-text)", fontWeight: "600" }}>Download the deck</a>
              </p>
              <div style={{ borderBottom: "1px solid var(--line)" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", padding: "13px 0", borderTop: "1px solid var(--line)", fontSize: "15px", alignItems: "center" }}>
                  <b style={{ fontSize: "17px", fontStretch: "112%", color: "var(--plum-text)" }}>Title partner</b>
                  <span style={{ color: "var(--faint)", fontSize: "13.5px", width: "58px", textAlign: "right" }}>1 slot</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", padding: "13px 0", borderTop: "1px solid var(--line)", fontSize: "15px", alignItems: "center" }}>
                  <b style={{ fontSize: "17px", fontStretch: "112%", color: "var(--plum-text)" }}>Platinum</b>
                  <span style={{ color: "var(--faint)", fontSize: "13.5px", width: "58px", textAlign: "right" }}>1 slot</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", padding: "13px 0", borderTop: "1px solid var(--line)", fontSize: "15px", alignItems: "center" }}>
                  <b style={{ fontSize: "17px", fontStretch: "112%", color: "var(--plum-text)" }}>Gold</b>
                  <span style={{ color: "var(--faint)", fontSize: "13.5px", width: "58px", textAlign: "right" }}>2 slots</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", padding: "13px 0", borderTop: "1px solid var(--line)", fontSize: "15px", alignItems: "center" }}>
                  <b style={{ fontSize: "17px", fontStretch: "112%", color: "var(--plum-text)" }}>Silver</b>
                  <span style={{ color: "var(--faint)", fontSize: "13.5px", width: "58px", textAlign: "right" }}>2 slots</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", padding: "13px 0", borderTop: "1px solid var(--line)", fontSize: "15px", alignItems: "center" }}>
                  <b style={{ fontSize: "17px", fontStretch: "112%", color: "var(--plum-text)" }}>Bronze</b>
                  <span style={{ color: "var(--faint)", fontSize: "13.5px", width: "58px", textAlign: "right" }}>3 slots</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", padding: "13px 0", borderTop: "1px solid var(--line)", fontSize: "15px", alignItems: "center" }}>
                  <b style={{ fontSize: "17px", fontStretch: "112%", color: "var(--plum-text)" }}>Collaborative</b>
                  <span style={{ color: "var(--faint)", fontSize: "13.5px", width: "58px", textAlign: "right" }}>2 slots</span>
                </div>
              </div>
              <div style={{ display: "grid", gap: "12px", marginTop: "20px" }}>
                <div style={{ border: "1px solid var(--line)", padding: "20px" }}>
                  <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)" }}>In-kind</b>
                  <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "8px 0 0" }}>Gifts or prizes, media, digital media, food and beverage, hardware, or printing.</p>
                </div>
                <div style={{ background: "#540045", color: "#fff", padding: "20px" }}>
                  <b className="disp" style={{ fontSize: "22px" }}>Every package includes</b>
                  <p style={{ fontSize: "15px", lineHeight: "1.55", opacity: ".88", margin: "8px 0 0" }}>Your logo and a profile page on this site, and your logo on the event page.</p>
                </div>
              </div>
            </div>
            <form style={{ flex: "1 1 480px", background: "var(--tint)", padding: "36px", display: "grid", gap: "18px", boxSizing: "border-box" }}>
              <h2 className="disp" style={{ fontSize: "32px", color: "var(--text)", margin: "0" }}>Send an inquiry</h2>
              <div className="g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "14px" }}>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                  Your name
                  <input type="text" style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }} />
                </label>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                  Company
                  <input type="text" style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }} />
                </label>
              </div>
              <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                Work email
                <input type="email" style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }} />
              </label>
              <fieldset style={{ border: "0", padding: "0", margin: "0" }}>
                <legend style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)", marginBottom: "10px" }}>Interested in</legend>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <label style={{ display: "flex", gap: "8px", alignItems: "center", background: "var(--page)", border: "1.5px solid #BA024A", padding: "10px 14px", fontSize: "14.5px" }}>
                    <input type="radio" name="t" defaultChecked style={{ accentColor: "#BA024A" }} />
                    One event
                  </label>
                  <label style={{ display: "flex", gap: "8px", alignItems: "center", background: "var(--page)", border: "1.5px solid var(--line-strong)", padding: "10px 14px", fontSize: "14.5px" }}>
                    <input type="radio" name="t" style={{ accentColor: "#BA024A" }} />
                    The whole year
                  </label>
                  <label style={{ display: "flex", gap: "8px", alignItems: "center", background: "var(--page)", border: "1.5px solid var(--line-strong)", padding: "10px 14px", fontSize: "14.5px" }}>
                    <input type="radio" name="t" style={{ accentColor: "#BA024A" }} />
                    In-kind
                  </label>
                </div>
              </fieldset>
              <div className="g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "14px" }}>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                  Which event? (optional)
                  <select style={{ display: "block", width: "100%", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }}>
                    <option>{"VERTEX'26"}</option>
                    <option>RobotNexus 2026</option>
                    <option>MicroMaze 4.0</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                  Package (optional)
                  <select style={{ display: "block", width: "100%", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }}>
                    <option>Not sure yet</option>
                    <option>Title partner</option>
                    <option>Platinum</option>
                    <option>Gold</option>
                    <option>Silver</option>
                    <option>Bronze</option>
                    <option>Collaborative</option>
                    <option>In-kind: gift or prize</option>
                    <option>In-kind: media</option>
                    <option>In-kind: digital media</option>
                    <option>In-kind: food and beverage</option>
                    <option>In-kind: hardware</option>
                    <option>In-kind: printing</option>
                  </select>
                </label>
              </div>
              <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                Message
                <textarea rows={4} style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: "8px", padding: "13px 14px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)", resize: "vertical" }} />
              </label>
              <p style={{ fontSize: "13px", color: "var(--muted)", margin: "0", lineHeight: "1.5" }}>We use these details only to reply to you. They go to our sponsorship team and nobody else.</p>
              <button type="button" style={{ background: "#BA024A", color: "#fff", border: "0", padding: "15px 22px", borderRadius: "3px", font: "inherit", fontWeight: "600", justifySelf: "start" }}>Send inquiry</button>
            </form>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function Page() {
  return (
    <Responsive mobile={<PartnerScreen />}>
      <Desktop />
    </Responsive>
  );
}
