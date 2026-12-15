import type { Metadata } from 'next';
import { EventsScreen } from '@/mobile/EventsScreen';
import { Responsive } from '@/mobile/Responsive';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "Events" };

function Desktop() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ background: "linear-gradient(to top,#BA024A,#540045)", color: "#fff" }}>
          <div className="wrap" style={{ paddingTop: "clamp(32px,5.0vw,72px)", paddingBottom: "clamp(29px,4.44vw,64px)" }}>
            <div style={{ fontSize: "13px", opacity: ".8" }}>
              <a href="#">Home</a>
              {" / Events"}
            </div>
            <h1 className="disp" style={{ fontSize: "clamp(32px,6.11vw,88px)", margin: "18px 0 16px" }}>Events</h1>
            <p style={{ fontSize: "19px", lineHeight: "1.55", maxWidth: "620px", margin: "0", opacity: ".9" }}>Workshops, competitions, industry visits and showcases. Upcoming first, then everything we have run since 2023.</p>
          </div>
        </section>
        <section style={{ padding: "0 0 clamp(45px,6.94vw,100px)" }}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", borderBottom: "1px solid var(--line)" }}>
              <div role="tablist" className="tabs" style={{ display: "flex", flexWrap: "wrap" }}>
                <button type="button" role="tab" aria-selected="true" style={{ padding: "20px 22px", border: "0", borderBottom: "3px solid #BA024A", background: "none", font: "inherit", fontWeight: "600", color: "var(--text)" }}>All</button>
                <button type="button" role="tab" style={{ padding: "20px 22px", border: "0", borderBottom: "3px solid transparent", background: "none", font: "inherit", color: "var(--muted)" }}>Workshops</button>
                <button type="button" role="tab" style={{ padding: "20px 22px", border: "0", borderBottom: "3px solid transparent", background: "none", font: "inherit", color: "var(--muted)" }}>Competitions</button>
                <button type="button" role="tab" style={{ padding: "20px 22px", border: "0", borderBottom: "3px solid transparent", background: "none", font: "inherit", color: "var(--muted)" }}>Industry</button>
                <button type="button" role="tab" style={{ padding: "20px 22px", border: "0", borderBottom: "3px solid transparent", background: "none", font: "inherit", color: "var(--muted)" }}>Showcases</button>
              </div>
              <label style={{ fontSize: "14px", color: "var(--muted)", display: "flex", gap: "10px", alignItems: "center" }}>
                {"Year "}
                <select style={{ font: "inherit", padding: "9px 12px", border: "1px solid var(--line-strong)", borderRadius: "3px", background: "var(--page)" }}>
                  <option>All years</option>
                  <option>2026</option>
                  <option>2025</option>
                  <option>2024</option>
                </select>
              </label>
            </div>
            <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700", margin: "44px 0 16px" }}>Upcoming</div>
            <a href="#" className="g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", background: "#540045", color: "#fff" }}>
              <div style={{ aspectRatio: "16/10", overflow: "hidden" }}>
                <img src="/img/robotnexus.jpg" alt="RobotNexus poster" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ padding: "clamp(24px,2.78vw,40px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span className="pill" style={{ background: "#fff", color: "#540045", alignSelf: "flex-start" }}>Registration open</span>
                <h2 className="disp" style={{ fontSize: "clamp(30px,3.06vw,44px)", margin: "18px 0 12px" }}>RobotNexus 2026</h2>
                <p style={{ fontSize: "16.5px", lineHeight: "1.6", opacity: ".88", margin: "0" }}>A four-day build camp on wall-following micromouse robots, ending in a timed challenge.</p>
                <div style={{ display: "flex", gap: "24px", marginTop: "22px", fontSize: "14px", opacity: ".9", flexWrap: "wrap" }}>
                  <span>[Date to confirm]</span>
                  <span>IIT, Colombo</span>
                  <span>Free for IEEE members</span>
                </div>
              </div>
            </a>
            <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700", margin: "56px 0 16px" }}>Past events · 9</div>
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "clamp(24px,2.78vw,40px) 24px" }}>
              <article>
                <div style={{ aspectRatio: "16/11", position: "relative", overflow: "hidden" }}>
                  <img src="/img/micromaze.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span className="pill" style={{ position: "absolute", left: "12px", top: "12px", background: "#fff", color: "#540045" }}>Competition</span>
                </div>
                <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>Sep 2026</div>
                <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0", color: "var(--text)" }}>MicroMaze 3.0</h3>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>National micromouse final at GP Square. Results and photos inside.</p>
              </article>
              <article>
                <div style={{ aspectRatio: "16/11", position: "relative", overflow: "hidden" }}>
                  <img src="/img/techtrek-2.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span className="pill" style={{ position: "absolute", left: "12px", top: "12px", background: "#fff", color: "#540045" }}>Industry</span>
                </div>
                <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>Dec 2025</div>
                <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0", color: "var(--text)" }}>TechTrek 2.0</h3>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>Concept to core, with engineers who run automated systems.</p>
              </article>
              <article>
                <div style={{ aspectRatio: "16/11", position: "relative", overflow: "hidden", background: "linear-gradient(to top,#BA024A,#540045)", display: "flex", alignItems: "flex-end", padding: "18px", boxSizing: "border-box", color: "#fff" }}>
                  <b className="disp" style={{ fontSize: "28px" }}>{"VERTEX'25"}</b>
                  <span className="pill" style={{ position: "absolute", left: "12px", top: "12px", background: "#fff", color: "#540045" }}>Showcase</span>
                </div>
                <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>13 Dec 2025</div>
                <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0", color: "var(--text)" }}>{"VERTEX'25"}</h3>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>Student teams demo software and hardware projects.</p>
              </article>
              <article>
                <div style={{ aspectRatio: "16/11", position: "relative", overflow: "hidden" }}>
                  <img src="/img/conquer-the-chaos.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span className="pill" style={{ position: "absolute", left: "12px", top: "12px", background: "#fff", color: "#540045" }}>Competition</span>
                </div>
                <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>Nov 2025</div>
                <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0", color: "var(--text)" }}>MicroMaze 2.0</h3>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>Conquer the chaos: season two of our flagship.</p>
              </article>
              <article>
                <div style={{ aspectRatio: "16/11", position: "relative", overflow: "hidden" }}>
                  <img src="/img/tracktion.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span className="pill" style={{ position: "absolute", left: "12px", top: "12px", background: "#fff", color: "#540045" }}>Workshop</span>
                </div>
                <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>Feb 2025</div>
                <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0", color: "var(--text)" }}>Tracktion</h3>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>Two days, one line-following robot each.</p>
              </article>
              <article>
                <div style={{ aspectRatio: "16/11", position: "relative", overflow: "hidden" }}>
                  <img src="/img/robotnexus.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span className="pill" style={{ position: "absolute", left: "12px", top: "12px", background: "#fff", color: "#540045" }}>Workshop</span>
                </div>
                <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>Feb 2025</div>
                <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0", color: "var(--text)" }}>RobotNexus 2.0</h3>
                <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>Four-day build camp on wall-following robots.</p>
              </article>
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "clamp(25px,3.89vw,56px)" }}>
              <button type="button" style={{ padding: "13px 24px", border: "1px solid var(--plum-line)", background: "#fff", color: "#540045", font: "inherit", fontWeight: "600", borderRadius: "3px" }}>Show 3 more</button>
            </div>
            <p style={{ textAlign: "center", fontSize: "13px", color: "var(--faint)", marginTop: "16px" }}>Same template serves News, Projects, Academy and Competitions lists, with their own filters.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function Page() {
  return (
    <Responsive mobile={<EventsScreen />}>
      <Desktop />
    </Responsive>
  );
}
