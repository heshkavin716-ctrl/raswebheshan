import Link from 'next/link';
import { MainScreen } from '@/mobile/MainScreen';
import { Responsive } from '@/mobile/Responsive';
import { HomeFooter } from '@/components/HomeFooter';
import { SiteHeader } from '@/components/SiteHeader';

function Desktop() {
  return (
    <>
      <SiteHeader variant="home" />
      <main>
        <section style={{ background: "linear-gradient(to top,#BA024A,#540045)", color: "#fff", position: "relative", overflow: "hidden" }}>
          <img src="/img/logo-white.png" alt="" aria-hidden="true" style={{ position: "absolute", right: "-60px", bottom: "-120px", width: "620px", opacity: ".1" }} />
          <div className="wrap" style={{ position: "relative", paddingTop: "clamp(50px,7.64vw,110px)", paddingBottom: "clamp(29px,4.44vw,64px)" }}>
            <div style={{ fontSize: "13px", letterSpacing: ".16em", textTransform: "uppercase", opacity: ".85", fontWeight: "600" }}>
              <span className="only-d">IEEE Robotics and Automation Society · Informatics Institute of Technology</span>
              <span className="only-m">IEEE RAS · IIT Colombo</span>
            </div>
            <h1 className="disp" style={{ fontSize: "clamp(40px,7.78vw,112px)", margin: "22px 0 28px", maxWidth: "1100px" }}>Robotics and automation, built at IIT.</h1>
            <p style={{ fontSize: "20px", lineHeight: "1.55", maxWidth: "640px", margin: "0", opacity: ".92" }}>
              <span className="only-d">We teach robotics through hands-on build camps, run national competitions, and connect students with the engineers who build robots for a living.</span>
              <span className="only-m">Build camps, national competitions and industry visits.</span>
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "36px", flexWrap: "wrap" }}>
              <Link href="/events" style={{ background: "#fff", color: "#540045", padding: "15px 22px", borderRadius: "3px", fontWeight: "600" }}>{"See what's next"}</Link>
              <Link href="/academy/esp32" className="hide-m" style={{ border: "1px solid rgba(255,255,255,.6)", padding: "15px 22px", borderRadius: "3px", fontWeight: "600" }}>Start learning robotics</Link>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,.2)", position: "relative" }}>
            <div className="wrap g4 stats" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}>
              <div className="hide-m" style={{ padding: "24px 0 28px" }}>
                <b className="disp" style={{ fontSize: "clamp(28px,2.36vw,34px)", display: "block" }}>2023</b>
                <span style={{ fontSize: "13.5px", opacity: ".8" }}>Founded at IIT</span>
              </div>
              <div style={{ padding: "24px 0 28px 24px", borderLeft: "1px solid rgba(255,255,255,.2)" }}>
                <b className="disp" style={{ fontSize: "clamp(28px,2.36vw,34px)", display: "block" }}>9</b>
                <span style={{ fontSize: "13.5px", opacity: ".8" }}>Flagship events</span>
              </div>
              <div style={{ padding: "24px 0 28px 24px", borderLeft: "1px solid rgba(255,255,255,.2)" }}>
                <b className="disp" style={{ fontSize: "clamp(28px,2.36vw,34px)", display: "block" }}>200+</b>
                <span style={{ fontSize: "13.5px", opacity: ".8" }}>MicroMaze season one</span>
              </div>
              <div className="hide-m" style={{ padding: "24px 0 28px 24px", borderLeft: "1px solid rgba(255,255,255,.2)" }}>
                <b className="disp" style={{ fontSize: "clamp(28px,2.36vw,34px)", display: "block" }}>2024</b>
                <span style={{ fontSize: "13.5px", opacity: ".8" }}>Emerging Chapter Award</span>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(45px,6.94vw,100px) 0 clamp(32px,5.0vw,72px)" }}>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "20px" }}>
            <div>
              <span className="lbl">Events rail</span>
              <h2 className="disp hide-m" style={{ fontSize: "clamp(32px,3.89vw,56px)", color: "var(--text)", margin: "16px 0 0" }}>{"What's on, and what we've run."}</h2>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button type="button" aria-label="Previous events" className="hide-m" style={{ width: "48px", height: "48px", border: "1px solid var(--line-strong)", borderRadius: "50%", background: "var(--page)", fontSize: "18px" }}>←</button>
              <button type="button" aria-label="Next events" className="hide-m" style={{ width: "48px", height: "48px", border: "1px solid var(--line-strong)", borderRadius: "50%", background: "var(--page)", fontSize: "18px" }}>→</button>
            </div>
          </div>
          <div className="wrap g4 rail" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "24px", marginTop: "clamp(24px,3.06vw,44px)" }}>
            <article>
              <div style={{ aspectRatio: "4/5", position: "relative", overflow: "hidden", background: "#540045", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "20px", boxSizing: "border-box" }}>
                <span style={{ position: "absolute", left: "12px", top: "12px", background: "#BA024A", color: "#fff", fontSize: "11.5px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", padding: "5px 9px" }}>Up next · Registration open</span>
                <b className="disp" style={{ fontSize: "30px" }}>RobotNexus 2026</b>
                <span style={{ fontSize: "14px", opacity: ".8", marginTop: "8px" }}>[Date] · IIT, Colombo</span>
              </div>
              <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>[Date to confirm]</div>
              <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0 6px", color: "var(--text)" }}>
                <Link href="/events/robotnexus-2026">RobotNexus 2026</Link>
              </h3>
              <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>Four-day build camp. Event kit, rules and sponsors live on the event page.</p>
            </article>
            <article>
              <div style={{ aspectRatio: "4/5", position: "relative", overflow: "hidden" }}>
                <img src="/img/micromaze.jpg" alt="MicroMaze poster" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", left: "12px", top: "12px", background: "#fff", color: "#540045", fontSize: "11.5px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", padding: "5px 9px" }}>Competition</span>
              </div>
              <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>Sep 2026</div>
              <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0 6px", color: "var(--text)" }}>
                <Link href="/competitions/micromaze">MicroMaze 3.0</Link>
              </h3>
              <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>100+ teams, 10 finalists, a 5.98 second winning run.</p>
            </article>
            <article>
              <div style={{ aspectRatio: "4/5", position: "relative", overflow: "hidden" }}>
                <img src="/img/techtrek-2.jpg" alt="TechTrek 2.0 poster" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", left: "12px", top: "12px", background: "#fff", color: "#540045", fontSize: "11.5px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", padding: "5px 9px" }}>Industry</span>
              </div>
              <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>Dec 2025</div>
              <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0 6px", color: "var(--text)" }}>TechTrek 2.0</h3>
              <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>Concept to core: how real companies build automated systems.</p>
            </article>
            <article>
              <div style={{ aspectRatio: "4/5", position: "relative", overflow: "hidden" }}>
                <img src="/img/tracktion.jpg" alt="Tracktion poster" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{ position: "absolute", left: "12px", top: "12px", background: "#fff", color: "#540045", fontSize: "11.5px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", padding: "5px 9px" }}>Workshop</span>
              </div>
              <div style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600", marginTop: "16px" }}>Feb 2025</div>
              <h3 style={{ fontSize: "22px", fontStretch: "115%", margin: "6px 0 6px", color: "var(--text)" }}>Tracktion</h3>
              <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--muted)", margin: "0" }}>Two days, one line-following robot each.</p>
            </article>
          </div>
        </section>
        <section style={{ background: "#540045", color: "#fff", padding: "clamp(45px,6.94vw,100px) 0" }}>
          <div className="wrap">
            <span className="lbl" style={{ color: "#fff" }}>Competitions</span>
            <h2 className="disp" style={{ fontSize: "clamp(32px,3.89vw,56px)", margin: "16px 0 0", maxWidth: "820px" }}>Three competitions. Rules, results and past seasons in one place.</h2>
            <div className="g3 flat" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "1px", background: "rgba(255,255,255,.2)", marginTop: "clamp(24px,3.33vw,48px)" }}>
              <Link href="/competitions/micromaze" style={{ background: "#540045", padding: "32px 28px 32px 0", display: "block" }}>
                <b className="disp" style={{ fontSize: "clamp(28px,2.36vw,34px)", display: "block" }}>MicroMaze</b>
                <p style={{ fontSize: "15.5px", lineHeight: "1.6", opacity: ".85", margin: "12px 0 18px" }}>Inter-university micromouse. A 16×16 maze the robot has never seen.</p>
                <span style={{ fontSize: "14px", fontWeight: "600" }}>Rules and results →</span>
              </Link>
              <Link href="/events/robotnexus-2026" style={{ background: "#540045", padding: "32px 28px", display: "block" }}>
                <b className="disp" style={{ fontSize: "clamp(28px,2.36vw,34px)", display: "block" }}>RobotNexus</b>
                <p style={{ fontSize: "15.5px", lineHeight: "1.6", opacity: ".85", margin: "12px 0 18px" }}>Build camp ending in a wall-following robot challenge.</p>
                <span style={{ fontSize: "14px", fontWeight: "600" }}>Rules and results →</span>
              </Link>
              <a href="#" style={{ background: "#540045", padding: "32px 28px", display: "block" }}>
                <b className="disp" style={{ fontSize: "clamp(28px,2.36vw,34px)", display: "block" }}>Tracktion</b>
                <p style={{ fontSize: "15.5px", lineHeight: "1.6", opacity: ".85", margin: "12px 0 18px" }}>Line-follower race with Arduino, IR sensors and PID.</p>
                <span style={{ fontSize: "14px", fontWeight: "600" }}>Rules and results →</span>
              </a>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(45px,6.94vw,100px) 0" }}>
          <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "clamp(29px,4.44vw,64px)", alignItems: "start" }}>
            <div>
              <span className="lbl">Academy</span>
              <h2 className="disp" style={{ fontSize: "clamp(32px,3.89vw,56px)", color: "var(--text)", margin: "16px 0 20px" }}>Learn robotics from zero, in your language.</h2>
              <p style={{ fontSize: "18px", lineHeight: "1.7", color: "var(--text-2)", margin: "0" }}>Step-by-step guides from your first LED to ROS 2, written by our members in English, Sinhala and Tamil.</p>
              <div style={{ display: "flex", gap: "8px", marginTop: "24px" }}>
                <a href="#" style={{ padding: "9px 16px", background: "#540045", color: "#fff", fontSize: "14px" }}>English</a>
                <a href="#" style={{ padding: "9px 16px", border: "1px solid var(--line-strong)", fontSize: "14px" }}>සිංහල</a>
                <a href="#" style={{ padding: "9px 16px", border: "1px solid var(--line-strong)", fontSize: "14px" }}>தமிழ்</a>
              </div>
            </div>
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "20px", padding: "20px 0", borderTop: "1px solid var(--line)" }}>
                <b style={{ fontSize: "13px", color: "var(--plum-text)" }}>01 Start</b>
                <span style={{ fontSize: "15.5px", lineHeight: "1.55" }}>Electronics basics, your first Arduino sketch</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "20px", padding: "20px 0", borderTop: "1px solid var(--line)" }}>
                <b style={{ fontSize: "13px", color: "var(--plum-text)" }}>02 Build</b>
                <span style={{ fontSize: "15.5px", lineHeight: "1.55" }}>Sensors, motors, ESP32 and Wi-Fi projects</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "20px", padding: "20px 0", borderTop: "1px solid var(--line)" }}>
                <b style={{ fontSize: "13px", color: "var(--plum-text)" }}>03 Control</b>
                <span style={{ fontSize: "15.5px", lineHeight: "1.55" }}>PID, line followers, micromouse algorithms</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "20px", padding: "20px", background: "#540045", color: "#fff" }}>
                <b style={{ fontSize: "13px" }}>04 Go further</b>
                <span style={{ fontSize: "15.5px", lineHeight: "1.55" }}>ROS 2, simulation, computer vision</span>
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "var(--raised)", color: "#fff", padding: "clamp(45px,6.94vw,100px) 0" }}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "20px", flexWrap: "wrap" }}>
              <div>
                <span className="lbl">Latest news</span>
                <h2 className="disp" style={{ fontSize: "clamp(32px,3.89vw,56px)", margin: "16px 0 0" }}>From the chapter.</h2>
              </div>
              <Link href="/news" style={{ fontWeight: "600", borderBottom: "1.5px solid #BA024A", paddingBottom: "2px" }}>All news →</Link>
            </div>
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "24px", marginTop: "clamp(24px,3.06vw,44px)" }}>
              <article>
                <img src="/img/micromaze.jpg" alt="" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }} />
                <div style={{ fontSize: "12px", letterSpacing: ".1em", textTransform: "uppercase", fontWeight: "700", color: "#ff6aa1", marginTop: "16px" }}>Event recap · 20 Sep 2026</div>
                <h3 style={{ fontSize: "22px", fontStretch: "112%", margin: "6px 0", lineHeight: "1.2" }}>MicroMaze 3.0: the maze solved in 5.98 seconds</h3>
              </article>
              <article>
                <div style={{ aspectRatio: "16/10", background: "linear-gradient(to top,#BA024A,#540045)", padding: "18px", boxSizing: "border-box", display: "flex", alignItems: "flex-end" }}>
                  <b className="disp" style={{ fontSize: "26px" }}>{"VERTEX'25 showcase"}</b>
                </div>
                <div style={{ fontSize: "12px", letterSpacing: ".1em", textTransform: "uppercase", fontWeight: "700", color: "#ff6aa1", marginTop: "16px" }}>Project · 13 Dec 2025</div>
                <h3 style={{ fontSize: "22px", fontStretch: "112%", margin: "6px 0", lineHeight: "1.2" }}>{"Network Hangman: our members' multiplayer game"}</h3>
              </article>
              <article>
                <img src="/img/techtrek-2.jpg" alt="" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover" }} />
                <div style={{ fontSize: "12px", letterSpacing: ".1em", textTransform: "uppercase", fontWeight: "700", color: "#ff6aa1", marginTop: "16px" }}>Announcement · 1 Dec 2025</div>
                <h3 style={{ fontSize: "22px", fontStretch: "112%", margin: "6px 0", lineHeight: "1.2" }}>TechTrek 2.0: Concept to core</h3>
              </article>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(45px,6.94vw,100px) 0 clamp(27px,4.17vw,60px)" }}>
          <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            <div style={{ padding: "clamp(24px,3.61vw,52px) clamp(24px,3.33vw,48px) clamp(24px,3.61vw,52px) 0" }}>
              <span className="lbl">Projects</span>
              <h3 className="disp" style={{ fontSize: "clamp(28px,2.36vw,34px)", color: "var(--plum-text)", margin: "14px 0 10px" }}>Student builds, from bench to showcase.</h3>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "var(--muted)", margin: "0 0 16px" }}>Robots, games and prototypes our members built, with the team and the code.</p>
              <Link href="/projects/network-hangman" style={{ fontWeight: "600", color: "var(--accent-text)" }}>See projects →</Link>
            </div>
            <div style={{ padding: "clamp(24px,3.61vw,52px) 0 clamp(24px,3.61vw,52px) clamp(24px,3.33vw,48px)", borderLeft: "1px solid var(--line)" }}>
              <span className="lbl">Impact</span>
              <h3 className="disp" style={{ fontSize: "clamp(28px,2.36vw,34px)", color: "var(--plum-text)", margin: "14px 0 10px" }}>Robotics beyond our campus.</h3>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "var(--muted)", margin: "0 0 16px" }}>School sessions and outreach: [schools reached], [students taught] this year.</p>
              <Link href="/impact" style={{ fontWeight: "600", color: "var(--accent-text)" }}>Our impact →</Link>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(24px,2.78vw,40px) 0 clamp(45px,6.94vw,100px)" }}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "20px", flexWrap: "wrap" }}>
              <div>
                <span className="lbl">Sponsors and partners</span>
                <h2 className="disp" style={{ fontSize: "clamp(32px,3.89vw,56px)", color: "var(--text)", margin: "16px 0 0" }}>Built with industry.</h2>
              </div>
              <Link href="/partner" style={{ background: "#BA024A", color: "#fff", padding: "14px 20px", borderRadius: "3px", fontWeight: "600" }}>Partner with us</Link>
            </div>
            <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", margin: "40px 0 12px", fontWeight: "600" }}>Title partner</div>
            <div style={{ height: "120px", border: "1px solid var(--line)", display: "grid", placeItems: "center", fontSize: "22px", fontWeight: "600", fontStretch: "112%", color: "var(--muted)" }}>[Title partner logo]</div>
            <div style={{ fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", margin: "28px 0 12px", fontWeight: "600" }}>Platinum to Collaborative, then in-kind</div>
            <div className="g6" style={{ display: "grid", gridTemplateColumns: "repeat(6,minmax(0,1fr))", borderLeft: "1px solid var(--line)", borderTop: "1px solid var(--line)" }}>
              <div style={{ height: "90px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)" }}>Zone24x7</div>
              <div style={{ height: "90px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)" }}>Virtusa</div>
              <div style={{ height: "90px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)" }}>WSO2</div>
              <div style={{ height: "90px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)" }}>Nagarro</div>
              <div style={{ height: "90px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)" }}>Blue Chip</div>
              <div style={{ height: "90px", borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)", display: "grid", placeItems: "center", fontWeight: "600", color: "var(--muted)" }}>Hackathons.lk</div>
            </div>
          </div>
        </section>
        <section style={{ background: "linear-gradient(to top,#BA024A,#540045)", color: "#fff", padding: "clamp(45px,6.94vw,100px) 0" }}>
          <div className="wrap">
            <span className="lbl" style={{ color: "#fff" }}>Get involved</span>
            <h2 className="disp" style={{ fontSize: "clamp(32px,3.89vw,56px)", margin: "16px 0 0" }}>There is a place for you here.</h2>
            <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "20px", marginTop: "clamp(24px,3.06vw,44px)" }}>
              <Link href="/events" style={{ border: "1px solid rgba(255,255,255,.35)", padding: "28px", display: "block" }}>
                <b style={{ fontSize: "22px", fontStretch: "115%", display: "block", marginBottom: "8px" }}>Students →</b>
                <span style={{ fontSize: "15px", opacity: ".88", lineHeight: "1.55" }}>Join a workshop and enter a competition.</span>
              </Link>
              <a href="#" style={{ border: "1px solid rgba(255,255,255,.35)", padding: "28px", display: "block" }}>
                <b style={{ fontSize: "22px", fontStretch: "115%", display: "block", marginBottom: "8px" }}>Volunteers →</b>
                <span style={{ fontSize: "15px", opacity: ".88", lineHeight: "1.55" }}>Help run events and lead a team.</span>
              </a>
              <Link href="/partner" style={{ border: "1px solid rgba(255,255,255,.35)", padding: "28px", display: "block" }}>
                <b style={{ fontSize: "22px", fontStretch: "115%", display: "block", marginBottom: "8px" }}>Companies →</b>
                <span style={{ fontSize: "15px", opacity: ".88", lineHeight: "1.55" }}>Sponsor an event, host a visit, mentor a team.</span>
              </Link>
            </div>
            <form id="join" style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "clamp(24px,3.06vw,44px)", alignItems: "end" }}>
              <label style={{ flex: "1", minWidth: "240px", fontSize: "14px", fontWeight: "600" }}>
                Join the RAS network by email
                <input type="email" placeholder="you@example.com" style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: "8px", padding: "14px 16px", border: "1px solid rgba(255,255,255,.5)", background: "transparent", color: "#fff", font: "inherit", borderRadius: "3px" }} />
              </label>
              <button type="button" style={{ background: "#fff", color: "#540045", padding: "15px 22px", border: "0", borderRadius: "3px", font: "inherit", fontWeight: "600" }}>Join</button>
            </form>
          </div>
        </section>
      </main>
      <HomeFooter />
    </>
  );
}

export default function Page() {
  return (
    <Responsive mobile={<MainScreen />}>
      <Desktop />
    </Responsive>
  );
}
