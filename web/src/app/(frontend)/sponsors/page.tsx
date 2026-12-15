import type { Metadata } from 'next';
import { SponsorsScreen } from '@/mobile/SponsorsScreen';
import { Responsive } from '@/mobile/Responsive';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "Sponsors" };

function Desktop() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ background: "#540045", color: "#fff" }}>
          <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "clamp(25px,3.89vw,56px)", paddingTop: "clamp(29px,4.44vw,64px)", paddingBottom: "clamp(29px,4.44vw,64px)", alignItems: "end" }}>
            <div>
              <div style={{ fontSize: "13px", opacity: ".8" }}>
                <a href="#">Home</a>
                {" / Sponsors"}
              </div>
              <h1 className="disp" style={{ fontSize: "clamp(32px,5.83vw,84px)", margin: "18px 0 16px" }}>Sponsors and partners</h1>
              <p style={{ fontSize: "19px", lineHeight: "1.55", margin: "0", opacity: ".9" }}>The companies behind our competitions, build camps and industry visits.</p>
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", flexWrap: "wrap" }}>
              <Link href="/partner" style={{ background: "#fff", color: "#540045", padding: "15px 22px", borderRadius: "3px", fontWeight: "600" }}>Partner with us</Link>
              <a href="#" style={{ border: "1px solid rgba(255,255,255,.6)", padding: "15px 22px", borderRadius: "3px", fontWeight: "600" }}>Sponsor deck (PDF)</a>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(32px,5.0vw,72px) 0 clamp(24px,2.78vw,40px)" }}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "16px", flexWrap: "wrap" }}>
              <div>
                <span className="lbl">Partners right now</span>
                <h2 className="disp" style={{ fontSize: "clamp(30px,3.33vw,48px)", color: "var(--text)", margin: "14px 0 0" }}>Live deals, in tier order</h2>
              </div>
              <span style={{ fontSize: "14px", color: "var(--muted)" }}>One event or the whole year</span>
            </div>
            <a href="#" className="g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", border: "1px solid var(--line)", marginTop: "28px" }}>
              <div data-picture-slot="contain" style={{ width: "100%", height: "170px", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "14px" }}>Title partner logo</div>
              <div style={{ padding: "26px" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>{"Title partner · VERTEX'26"}</span>
                <b className="disp" style={{ display: "block", fontSize: "30px", color: "var(--text)", marginTop: "8px" }}>[Title partner]</b>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "var(--muted)", margin: "8px 0 10px" }}>{"The event is named \"VERTEX'26 Powered by [Title partner]\"."}</p>
                <span style={{ fontWeight: "600", color: "var(--accent-text)" }}>View profile →</span>
              </div>
            </a>
            <div style={{ marginTop: "24px", borderBottom: "1px solid var(--line)" }}>
              <div className="tier" style={{ display: "grid", gridTemplateColumns: "170px 1fr", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Platinum</div>
                <div className="tier-logos" style={{ display: "flex", borderLeft: "1px solid var(--line)" }}>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "96px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "17px" }}>[Platinum partner]</a>
                  </div>
                </div>
              </div>
              <div className="tier" style={{ display: "grid", gridTemplateColumns: "170px 1fr", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Gold</div>
                <div className="tier-logos" style={{ display: "flex", borderLeft: "1px solid var(--line)" }}>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "96px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "17px" }}>Zone24x7</a>
                  </div>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "96px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "17px" }}>WSO2</a>
                  </div>
                </div>
              </div>
              <div className="tier" style={{ display: "grid", gridTemplateColumns: "170px 1fr", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Silver</div>
                <div className="tier-logos" style={{ display: "flex", borderLeft: "1px solid var(--line)" }}>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "96px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "17px" }}>Virtusa</a>
                  </div>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "96px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "17px" }}>Nagarro</a>
                  </div>
                </div>
              </div>
              <div className="tier" style={{ display: "grid", gridTemplateColumns: "170px 1fr", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Bronze</div>
                <div className="tier-logos" style={{ display: "flex", borderLeft: "1px solid var(--line)" }}>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "84px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "16px" }}>Blue Chip</a>
                  </div>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "84px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "16px" }}>Hackathons.lk</a>
                  </div>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "84px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "16px" }}>[Bronze partner]</a>
                  </div>
                </div>
              </div>
              <div className="tier" style={{ display: "grid", gridTemplateColumns: "170px 1fr", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Collaborative</div>
                <div className="tier-logos" style={{ display: "flex", borderLeft: "1px solid var(--line)" }}>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "76px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "15px" }}>[Collaborative]</a>
                  </div>
                  <div style={{ flex: "0 0 200px" }}>
                    <a href="#" style={{ height: "76px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "15px" }}>[Collaborative]</a>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700", margin: "32px 0 12px" }}>In-kind partners</div>
            <div className="g6" style={{ display: "grid", gridTemplateColumns: "repeat(6,minmax(0,1fr))", borderLeft: "1px solid var(--line)", borderTop: "1px solid var(--line)" }}>
              <a href="#" style={{ height: "100px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "15px", alignContent: "center", gap: "6px" }}>
                <span style={{ fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Gift / prize</span>
                [Partner]
              </a>
              <a href="#" style={{ height: "100px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "15px", alignContent: "center", gap: "6px" }}>
                <span style={{ fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Media</span>
                Hi Online
              </a>
              <a href="#" style={{ height: "100px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "15px", alignContent: "center", gap: "6px" }}>
                <span style={{ fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Digital media</span>
                Lankadeepa
              </a>
              <a href="#" style={{ height: "100px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "15px", alignContent: "center", gap: "6px" }}>
                <span style={{ fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Food and beverage</span>
                [Partner]
              </a>
              <a href="#" style={{ height: "100px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "15px", alignContent: "center", gap: "6px" }}>
                <span style={{ fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Hardware</span>
                [Partner]
              </a>
              <a href="#" style={{ height: "100px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)", textAlign: "center", fontSize: "15px", alignContent: "center", gap: "6px" }}>
                <span style={{ fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent-text)", fontWeight: "700" }}>Printing</span>
                [Partner]
              </a>
            </div>
            <p style={{ fontSize: "13.5px", color: "var(--faint)", marginTop: "14px" }}>{"When a deal ends the company moves to Past partners. Its logo stays on that event's page."}</p>
          </div>
        </section>
        <section style={{ padding: "clamp(24px,2.78vw,40px) 0 clamp(36px,5.56vw,80px)" }}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "16px", flexWrap: "wrap" }}>
              <div>
                <span className="lbl">Packages</span>
                <h2 className="disp" style={{ fontSize: "clamp(30px,3.33vw,48px)", color: "var(--text)", margin: "14px 0 0" }}>Choose a package</h2>
              </div>
              <label style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-2)" }}>
                {"Event "}
                <select style={{ marginLeft: "8px", padding: "10px 12px", border: "1.5px solid var(--line-strong)", borderRadius: "3px", font: "inherit", background: "var(--page)" }}>
                  <option>{"VERTEX'26"}</option>
                  <option>RobotNexus 2026</option>
                  <option>Whole year</option>
                </select>
              </label>
            </div>
            <div className="g6" style={{ display: "grid", gridTemplateColumns: "repeat(6,minmax(0,1fr))", gap: "10px", marginTop: "28px" }}>
              <div style={{ border: "2px solid var(--plum-line)", padding: "18px", opacity: ".55" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)", display: "block" }}>Title</b>
                <span className="pill" style={{ marginTop: "10px", background: "var(--tint)", color: "var(--muted)" }}>Taken</span>
              </div>
              <div style={{ border: "1px solid var(--line)", padding: "18px" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)", display: "block" }}>Platinum</b>
                <span className="pill" style={{ marginTop: "10px", background: "var(--tint-accent)", color: "var(--plum-text)" }}>1 of 1 left</span>
              </div>
              <div style={{ border: "1px solid var(--line)", padding: "18px", opacity: ".55" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)", display: "block" }}>Gold</b>
                <span className="pill" style={{ marginTop: "10px", background: "var(--tint)", color: "var(--muted)" }}>Taken</span>
              </div>
              <div style={{ border: "1px solid var(--line)", padding: "18px", opacity: ".55" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)", display: "block" }}>Silver</b>
                <span className="pill" style={{ marginTop: "10px", background: "var(--tint)", color: "var(--muted)" }}>Taken</span>
              </div>
              <div style={{ border: "1px solid var(--line)", padding: "18px" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)", display: "block" }}>Bronze</b>
                <span className="pill" style={{ marginTop: "10px", background: "var(--tint-accent)", color: "var(--plum-text)" }}>1 of 3 left</span>
              </div>
              <div style={{ border: "1px solid var(--line)", padding: "18px" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)", display: "block" }}>Collaborative</b>
                <span className="pill" style={{ marginTop: "10px", background: "var(--tint-accent)", color: "var(--plum-text)" }}>2 of 2 left</span>
              </div>
            </div>
            <div style={{ overflowX: "auto", marginTop: "18px", border: "1px solid var(--line)" }}>
              <table className="table-m" style={{ width: "100%", borderCollapse: "collapse", fontSize: "14.5px", minWidth: "820px" }}>
                <thead>
                  <tr style={{ textAlign: "left", background: "var(--tint)" }}>
                    <th style={{ padding: "12px 14px" }}>What you get</th>
                    <th style={{ padding: "12px 10px", textAlign: "center" }}>Title</th>
                    <th style={{ padding: "12px 10px", textAlign: "center" }}>Platinum</th>
                    <th style={{ padding: "12px 10px", textAlign: "center" }}>Gold</th>
                    <th style={{ padding: "12px 10px", textAlign: "center" }}>Silver</th>
                    <th style={{ padding: "12px 10px", textAlign: "center" }}>Bronze</th>
                    <th style={{ padding: "12px 10px", textAlign: "center" }}>Collab.</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: "11px 14px", borderTop: "1px solid var(--line)" }}>Logo and profile on the RAS website</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "11px 14px", borderTop: "1px solid var(--line)" }}>{"Event named \"Powered by\" you"}</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "11px 14px", borderTop: "1px solid var(--line)" }}>Logo on the event page, in tier order</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--accent-text)", fontWeight: "700" }}>✓</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "11px 14px", borderTop: "1px solid var(--line)" }}>Banners at the venue</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[n]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[n]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[n]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[n]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[n]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "11px 14px", borderTop: "1px solid var(--line)" }}>Company reps on the day</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[n]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[n]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[n]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[n]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "11px 14px", borderTop: "1px solid var(--line)" }}>Promo video at the event</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[min]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[min]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[min]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "11px 14px", borderTop: "1px solid var(--line)" }}>CVs from members who apply through our forms</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[✓]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[✓]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>[?]</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                    <td style={{ padding: "11px 10px", borderTop: "1px solid var(--line)", textAlign: "center", color: "var(--muted)", fontWeight: "400" }}>–</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: "13.5px", color: "var(--faint)", marginTop: "12px" }}>
              {"7 of the 32 benefits shown. Prices and the full grid are in the sponsor deck. "}
              <a href="#" style={{ color: "var(--accent-text)", fontWeight: "600" }}>Download the deck</a>
              {" or "}
              <a href="#" style={{ color: "var(--accent-text)", fontWeight: "600" }}>send an inquiry</a>
              {". CVs come only from members who choose to upload one, for your company, on that event's form."}
            </p>
          </div>
        </section>
        <section style={{ background: "var(--raised)", color: "#fff", padding: "clamp(32px,5.0vw,72px) 0" }}>
          <div className="wrap">
            <span className="lbl" style={{ color: "#ff6aa1" }}>Why partner with RAS</span>
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "24px", marginTop: "28px" }}>
              <div style={{ borderTop: "2px solid #BA024A", paddingTop: "20px" }}>
                <b className="disp" style={{ fontSize: "26px" }}>Reach builders early</b>
                <p style={{ fontSize: "15.5px", lineHeight: "1.6", opacity: ".8", margin: "10px 0 0" }}>Meet students who already build robots, before they graduate.</p>
              </div>
              <div style={{ borderTop: "2px solid #BA024A", paddingTop: "20px" }}>
                <b className="disp" style={{ fontSize: "26px" }}>Seen where it counts</b>
                <p style={{ fontSize: "15.5px", lineHeight: "1.6", opacity: ".8", margin: "10px 0 0" }}>Your logo on event pages, posters and every post about the event.</p>
              </div>
              <div style={{ borderTop: "2px solid #BA024A", paddingTop: "20px" }}>
                <b className="disp" style={{ fontSize: "26px" }}>A report after</b>
                <p style={{ fontSize: "15.5px", lineHeight: "1.6", opacity: ".8", margin: "10px 0 0" }}>A short report with photos, reach and what your support paid for.</p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(32px,5.0vw,72px) 0 clamp(36px,5.56vw,80px)" }}>
          <div className="wrap">
            <span className="lbl">Past partners</span>
            <p style={{ fontSize: "16px", color: "var(--muted)", margin: "14px 0 0", maxWidth: "720px" }}>Everyone who has supported an event since 2023 stays listed, linked to the events they backed.</p>
            <div style={{ display: "flex", gap: "10px 30px", flexWrap: "wrap", marginTop: "22px", fontSize: "20px", fontWeight: "600", fontStretch: "112%", color: "var(--plum-text)" }}>
              <span>Voigue</span>
              <span>BuildrLabs</span>
              <span>PearlBay</span>
              <span>CodeWave</span>
              <span>StackNet</span>
              <span>Valsea</span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function Page() {
  return (
    <Responsive mobile={<SponsorsScreen />}>
      <Desktop />
    </Responsive>
  );
}
