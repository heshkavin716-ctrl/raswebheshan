import Link from 'next/link';
import { TabBar } from './TabBar';
import { MobileRuntime } from './MobileRuntime';

export function SponsorsScreen() {
  return (
    <div className="scr" data-screen="Sponsors">
      <header className="ab">
        <Link href="/more" className="ib" aria-label="Back">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <b style={{ flex: "1", fontSize: "16px" }}>Partners</b>
        <Link href="/partners/apply" style={{ height: "36px", padding: "0 14px", borderRadius: "18px", background: "#BA024A", color: "#fff", fontWeight: "700", fontSize: "13.5px", display: "flex", alignItems: "center" }}>Talk to us</Link>
      </header>
      <main style={{ flex: "1" }}>
        <section className="hero" style={{ position: "relative", overflow: "hidden", background: "linear-gradient(to top,#BA024A 0%,#540045 100%)", color: "#fff", padding: "26px 20px 24px" }}>
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: "11.5px", letterSpacing: ".14em", textTransform: "uppercase", fontWeight: "700", color: "#ffb3cf" }}>Partner with us</div>
            <h1 className="d" style={{ fontSize: "34px", margin: "10px 0 8px" }}>{"Back Sri Lanka's next robotics engineers."}</h1>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.45", color: "#f1dfea" }}>One event or the whole year.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "8px", marginTop: "18px", textAlign: "center" }}>
              <div style={{ background: "rgba(0,0,0,.22)", borderRadius: "12px", padding: "10px 4px" }}>
                <b className="d" style={{ fontSize: "22px", display: "block" }}>15+</b>
                <span style={{ fontSize: "11.5px", color: "#f1dfea" }}>Events since 2023</span>
              </div>
              <div style={{ background: "rgba(0,0,0,.22)", borderRadius: "12px", padding: "10px 4px" }}>
                <b className="d" style={{ fontSize: "22px", display: "block" }}>350+</b>
                <span style={{ fontSize: "11.5px", color: "#f1dfea" }}>At MicroMaze 2.0</span>
              </div>
              <div style={{ background: "rgba(0,0,0,.22)", borderRadius: "12px", padding: "10px 4px" }}>
                <b className="d" style={{ fontSize: "22px", display: "block" }}>1,250</b>
                <span style={{ fontSize: "11.5px", color: "#f1dfea" }}>Instagram followers</span>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "20px 20px 0" }}>
          <span className="l">Why partner</span>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "8px", marginTop: "12px" }}>
            <div style={{ background: "#161616", border: "1px solid rgba(255,255,255,.08)", borderRadius: "14px", padding: "12px" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "22px", height: "22px" }}>
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a5 5 0 0 1 3.5 6" />
              </svg>
              <b style={{ display: "block", fontSize: "15px", color: "#fff", marginTop: "10px" }}>Reach</b>
              <span style={{ display: "block", fontSize: "12.5px", lineHeight: "1.4", color: "#a99ea5", marginTop: "4px" }}>Robotics students across Sri Lanka</span>
            </div>
            <div style={{ background: "#161616", border: "1px solid rgba(255,255,255,.08)", borderRadius: "14px", padding: "12px" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "22px", height: "22px" }}>
                <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />
              </svg>
              <b style={{ display: "block", fontSize: "15px", color: "#fff", marginTop: "10px" }}>Hire</b>
              <span style={{ display: "block", fontSize: "12.5px", lineHeight: "1.4", color: "#a99ea5", marginTop: "4px" }}>Opt-in CVs per event</span>
            </div>
            <div style={{ background: "#161616", border: "1px solid rgba(255,255,255,.08)", borderRadius: "14px", padding: "12px" }}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#ff5c96", width: "22px", height: "22px" }}>
                <rect x="6" y="6" width="12" height="12" rx="2" />
                <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
              </svg>
              <b style={{ display: "block", fontSize: "15px", color: "#fff", marginTop: "10px" }}>Proof</b>
              <span style={{ display: "block", fontSize: "12.5px", lineHeight: "1.4", color: "#a99ea5", marginTop: "4px" }}>Impact report after each event</span>
            </div>
          </div>
        </section>
        <section style={{ padding: "22px 20px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="l">Packages</span>
            <span style={{ fontSize: "12.5px", color: "#a99ea5" }}>Prices in the deck</span>
          </div>
          <div style={{ marginTop: "12px" }}>
            <div className="tier" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "14px", background: "#161616", border: "1px solid rgba(255,255,255,.08)" }}>
              <span style={{ width: "10px", alignSelf: "stretch", borderRadius: "5px", background: "#BA024A", flex: "none" }} />
              <span style={{ flex: "1" }}>
                <b style={{ display: "block", fontSize: "16px", color: "#fff" }}>Title partner</b>
                <span style={{ fontSize: "13px", color: "#a99ea5" }}>Event named for you</span>
              </span>
              <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#f07aa8", whiteSpace: "nowrap" }}>Slots: 1</span>
            </div>
            <div className="tier" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "14px", background: "#161616", border: "1px solid rgba(255,255,255,.08)", marginTop: "8px" }}>
              <span style={{ width: "10px", alignSelf: "stretch", borderRadius: "5px", background: "#d9d4e0", flex: "none" }} />
              <span style={{ flex: "1" }}>
                <b style={{ display: "block", fontSize: "16px", color: "#fff" }}>Platinum</b>
                <span style={{ fontSize: "13px", color: "#a99ea5" }}>Big logo, stall, video</span>
              </span>
              <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#f07aa8", whiteSpace: "nowrap" }}>Slots: 1</span>
            </div>
            <div className="tier" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "14px", background: "#161616", border: "1px solid rgba(255,255,255,.08)", marginTop: "8px" }}>
              <span style={{ width: "10px", alignSelf: "stretch", borderRadius: "5px", background: "#e3b341", flex: "none" }} />
              <span style={{ flex: "1" }}>
                <b style={{ display: "block", fontSize: "16px", color: "#fff" }}>Gold</b>
                <span style={{ fontSize: "13px", color: "#a99ea5" }}>Banners and a stall</span>
              </span>
              <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#f07aa8", whiteSpace: "nowrap" }}>Slots: 2</span>
            </div>
            <div className="tier" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "14px", background: "#161616", border: "1px solid rgba(255,255,255,.08)", marginTop: "8px" }}>
              <span style={{ width: "10px", alignSelf: "stretch", borderRadius: "5px", background: "#b8bcc4", flex: "none" }} />
              <span style={{ flex: "1" }}>
                <b style={{ display: "block", fontSize: "16px", color: "#fff" }}>Silver</b>
                <span style={{ fontSize: "13px", color: "#a99ea5" }}>Logo and banner</span>
              </span>
              <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#f07aa8", whiteSpace: "nowrap" }}>Slots: 2</span>
            </div>
            <div className="tier" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "14px", background: "#161616", border: "1px solid rgba(255,255,255,.08)", marginTop: "8px" }}>
              <span style={{ width: "10px", alignSelf: "stretch", borderRadius: "5px", background: "#c58a5a", flex: "none" }} />
              <span style={{ flex: "1" }}>
                <b style={{ display: "block", fontSize: "16px", color: "#fff" }}>Bronze</b>
                <span style={{ fontSize: "13px", color: "#a99ea5" }}>Logo and a thank-you post</span>
              </span>
              <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#f07aa8", whiteSpace: "nowrap" }}>Slots: 3</span>
            </div>
            <div className="tier" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "14px", background: "#161616", border: "1px solid rgba(255,255,255,.08)", marginTop: "8px" }}>
              <span style={{ width: "10px", alignSelf: "stretch", borderRadius: "5px", background: "#ff5c96", flex: "none" }} />
              <span style={{ flex: "1" }}>
                <b style={{ display: "block", fontSize: "16px", color: "#fff" }}>Collaborative</b>
                <span style={{ fontSize: "13px", color: "#a99ea5" }}>Logo on the website</span>
              </span>
              <span style={{ fontSize: "12.5px", fontWeight: "700", color: "#f07aa8", whiteSpace: "nowrap" }}>Slots: 2</span>
            </div>
          </div>
          <a href="mailto:ieeeras@iit.ac.lk?subject=Sponsor%20deck%20request" className="btn2" style={{ marginTop: "12px", minHeight: "46px" }}>Get the sponsor deck</a>
        </section>
        <section style={{ padding: "24px 0 0" }}>
          <span className="l" style={{ padding: "0 20px" }}>Past partners</span>
          <div className="mq" style={{ overflow: "hidden", marginTop: "12px", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)", maskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)" }}>
            <div className="mqt" style={{ display: "flex", gap: "10px", width: "max-content", padding: "0 20px" }}>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Tronic.lk</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>VXL Education</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Anka Technology</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>GAFE</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Aussizz Group</span>
              <span style={{ flex: "0 0 110px", height: "56px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", display: "grid", placeItems: "center", fontSize: "12px", color: "#a99ea5" }}>Zone24x7</span>
            </div>
          </div>
        </section>
        <section style={{ padding: "22px 20px 24px" }}>
          <span className="l">Also welcome</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
            <span className="chip">Prizes</span>
            <span className="chip">Media</span>
            <span className="chip">Food</span>
            <span className="chip">Hardware</span>
            <span className="chip">Printing</span>
          </div>
        </section>
      </main>
      <TabBar active={3} />
      <MobileRuntime />
    </div>
  );
}
