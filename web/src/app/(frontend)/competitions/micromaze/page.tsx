import type { Metadata } from 'next';
import { CompetitionScreen } from '@/mobile/CompetitionScreen';
import { Responsive } from '@/mobile/Responsive';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "MicroMaze" };

function Desktop() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ background: "linear-gradient(to top,#BA024A,#540045)", color: "#fff" }}>
          <div className="wrap" style={{ paddingTop: "clamp(29px,4.44vw,64px)", paddingBottom: "0" }}>
            <div style={{ fontSize: "13px", opacity: ".8" }}>
              <Link href="/competitions/micromaze">Competitions</Link>
              {" / MicroMaze"}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "24px", flexWrap: "wrap" }}>
              <div>
                <h1 className="disp" style={{ fontSize: "clamp(40px,6.67vw,96px)", margin: "18px 0 14px" }}>MicroMaze</h1>
                <p style={{ fontSize: "19px", lineHeight: "1.55", maxWidth: "620px", margin: "0", opacity: ".9" }}>{"Sri Lanka's inter-university micromouse competition. A palm-sized robot, a 16×16 maze it has never seen, no remote control."}</p>
              </div>
              <label style={{ fontSize: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                Season
                <select style={{ font: "inherit", padding: "11px 14px", border: "0", borderRadius: "3px", color: "var(--plum-text)", fontWeight: "600" }}>
                  <option>2026 · Season 3</option>
                  <option>2025 · Season 2</option>
                  <option>2024 · Season 1</option>
                </select>
              </label>
            </div>
            <div role="tablist" className="tabs" style={{ display: "flex", marginTop: "clamp(24px,2.78vw,40px)", borderBottom: "1px solid rgba(255,255,255,.2)", flexWrap: "wrap" }}>
              <button type="button" role="tab" style={{ padding: "16px 22px", border: "0", borderBottom: "3px solid transparent", background: "none", color: "#fff", opacity: ".7", font: "inherit" }}>Overview</button>
              <button type="button" role="tab" style={{ padding: "16px 22px", border: "0", borderBottom: "3px solid transparent", background: "none", color: "#fff", opacity: ".7", font: "inherit" }}>Rules</button>
              <button type="button" role="tab" aria-selected="true" style={{ padding: "16px 22px", border: "0", borderBottom: "3px solid #fff", background: "none", color: "#fff", font: "inherit", fontWeight: "600" }}>Results</button>
              <button type="button" role="tab" style={{ padding: "16px 22px", border: "0", borderBottom: "3px solid transparent", background: "none", color: "#fff", opacity: ".7", font: "inherit" }}>Past seasons</button>
              <button type="button" role="tab" style={{ padding: "16px 22px", border: "0", borderBottom: "3px solid transparent", background: "none", color: "#fff", opacity: ".7", font: "inherit" }}>FAQ</button>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(32px,5.0vw,72px) 0" }}>
          <div className="wrap">
            <span className="lbl">Results · Season 3, 2026</span>
            <h2 className="disp" style={{ fontSize: "clamp(30px,3.33vw,48px)", color: "var(--text)", margin: "14px 0 32px" }}>The final at GP Square</h2>
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "20px", alignItems: "end" }}>
              <div style={{ border: "1px solid var(--line)", padding: "28px" }}>
                <span style={{ fontSize: "13px", color: "var(--faint)", fontWeight: "600" }}>Runner-up</span>
                <b className="disp" style={{ display: "block", fontSize: "30px", margin: "10px 0 6px", color: "var(--text)" }}>Robo Tikka</b>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>[University] · [time]</span>
              </div>
              <div style={{ background: "#540045", color: "#fff", padding: "36px 28px" }}>
                <span className="pill" style={{ background: "#BA024A", color: "#fff" }}>Champions</span>
                <b className="disp" style={{ display: "block", fontSize: "clamp(30px,2.78vw,40px)", margin: "14px 0 6px" }}>Kaetha Karuwo</b>
                <span style={{ fontSize: "15px", opacity: ".85" }}>
                  {"University of Moratuwa · fastest run "}
                  <b>5.98 s</b>
                </span>
              </div>
              <div style={{ border: "1px solid var(--line)", padding: "28px" }}>
                <span style={{ fontSize: "13px", color: "var(--faint)", fontWeight: "600" }}>Runner-up</span>
                <b className="disp" style={{ display: "block", fontSize: "30px", margin: "10px 0 6px", color: "var(--text)" }}>J Nova</b>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>[University] · [time]</span>
              </div>
            </div>
            <div style={{ overflowX: "auto", marginTop: "36px" }}>
              <table className="table-m" style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", minWidth: "640px" }}>
                <thead>
                  <tr style={{ textAlign: "left", fontSize: "12px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--faint)" }}>
                    <th style={{ padding: "12px", borderBottom: "2px solid var(--plum-line)" }}>Rank</th>
                    <th style={{ padding: "12px", borderBottom: "2px solid var(--plum-line)" }}>Team</th>
                    <th style={{ padding: "12px", borderBottom: "2px solid var(--plum-line)" }}>University</th>
                    <th style={{ padding: "12px", borderBottom: "2px solid var(--plum-line)" }}>Best run</th>
                    <th style={{ padding: "12px", borderBottom: "2px solid var(--plum-line)" }}>Runs</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)", fontWeight: "700", color: "var(--accent-text)" }}>1</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)", fontWeight: "600" }}>Kaetha Karuwo</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)" }}>University of Moratuwa</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)" }}>5.98 s</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)" }}>[n]</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)", fontWeight: "700" }}>2</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)", fontWeight: "600" }}>Robo Tikka</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)" }}>[University]</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)" }}>[time]</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)" }}>[n]</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)", fontWeight: "700" }}>3</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)", fontWeight: "600" }}>J Nova</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)" }}>[University]</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)" }}>[time]</td>
                    <td style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)" }}>[n]</td>
                  </tr>
                  <tr>
                    <td colSpan={5} style={{ padding: "14px 12px", borderBottom: "1px solid var(--line)", color: "var(--faint)" }}>Finalists 4 to 10 follow in the same table</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section style={{ background: "var(--tint)", padding: "clamp(32px,5.0vw,72px) 0" }}>
          <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "clamp(25px,3.89vw,56px)", alignItems: "start" }}>
            <div>
              <span className="lbl">Rules</span>
              <h2 className="disp" style={{ fontSize: "clamp(30px,2.78vw,40px)", color: "var(--text)", margin: "14px 0 18px" }}>Rulebook 2026</h2>
              <p style={{ fontSize: "16.5px", lineHeight: "1.65", color: "var(--text-2)", margin: "0 0 20px" }}>Robot size, maze spec, run limits and judging. Each change since last season is marked in the rulebook.</p>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <a href="#" style={{ background: "#BA024A", color: "#fff", padding: "13px 20px", borderRadius: "3px", fontWeight: "600" }}>Read the rules</a>
                <a href="#" style={{ border: "1px solid var(--plum-line)", color: "var(--plum-text)", padding: "13px 20px", borderRadius: "3px", fontWeight: "600" }}>Download PDF</a>
              </div>
            </div>
            <div className="g3 flat" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "1px", background: "var(--tint)" }}>
              <div style={{ background: "var(--tint)", padding: "18px 16px 18px 0" }}>
                <b className="disp" style={{ fontSize: "28px", color: "var(--plum-text)", display: "block" }}>16×16</b>
                <span style={{ fontSize: "13px", color: "var(--muted)" }}>maze cells</span>
              </div>
              <div style={{ background: "var(--tint)", padding: "18px 16px" }}>
                <b className="disp" style={{ fontSize: "28px", color: "var(--plum-text)", display: "block" }}>18 cm</b>
                <span style={{ fontSize: "13px", color: "var(--muted)" }}>per cell</span>
              </div>
              <div style={{ background: "var(--tint)", padding: "18px 16px" }}>
                <b className="disp" style={{ fontSize: "28px", color: "var(--plum-text)", display: "block" }}>[x] min</b>
                <span style={{ fontSize: "13px", color: "var(--muted)" }}>per team</span>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(32px,5.0vw,72px) 0 clamp(40px,6.25vw,90px)" }}>
          <div className="wrap">
            <span className="lbl">Past seasons</span>
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "24px", marginTop: "28px" }}>
              <a href="#" style={{ display: "block" }}>
                <img src="/img/micromaze.jpg" alt="" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }} />
                <b style={{ display: "block", fontSize: "20px", fontStretch: "115%", marginTop: "14px" }}>Season 1 · 2024</b>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>200+ participants</span>
              </a>
              <a href="#" style={{ display: "block" }}>
                <img src="/img/conquer-the-chaos.jpg" alt="" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }} />
                <b style={{ display: "block", fontSize: "20px", fontStretch: "115%", marginTop: "14px" }}>Season 2 · 2025</b>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>Conquer the chaos</span>
              </a>
              <a href="#" style={{ display: "block", background: "#540045", color: "#fff", padding: "24px", boxSizing: "border-box" }}>
                <b className="disp" style={{ fontSize: "28px", display: "block" }}>Old site pages</b>
                <span style={{ fontSize: "14.5px", lineHeight: "1.55", opacity: ".85", display: "block", marginTop: "10px" }}>Old ras.iit.ac.lk addresses redirect here, so search rankings carry over.</span>
              </a>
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
    <Responsive mobile={<CompetitionScreen />}>
      <Desktop />
    </Responsive>
  );
}
