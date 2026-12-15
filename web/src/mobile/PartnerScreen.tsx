import Link from 'next/link';
import { MobileRuntime } from './MobileRuntime';

export function PartnerScreen() {
  return (
    <div className="scr" data-screen="Partner">
      <header className="ab">
        <Link href="/partners" className="ib" aria-label="Back">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <b style={{ flex: "1", fontSize: "16px" }}>Partner with us</b>
      </header>
      <main style={{ flex: "1", padding: "18px 20px 24px" }}>
        <h1 className="d" style={{ fontSize: "30px", margin: "0 0 8px", color: "#ffffff" }}>Tell us about your company</h1>
        <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#cdc4c9" }}>Our sponsors team replies within [N] working days.</p>
        <div style={{ marginTop: "16px" }}>
          <label htmlFor="c1" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>Company name</label>
          <input id="c1" type="text" placeholder="" style={{ width: "100%", boxSizing: "border-box", height: "50px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "0 14px", font: "inherit", fontSize: "16px", background: "#161616" }} />
        </div>
        <div style={{ marginTop: "16px" }}>
          <label htmlFor="c2" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>Your name</label>
          <input id="c2" type="text" placeholder="" style={{ width: "100%", boxSizing: "border-box", height: "50px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "0 14px", font: "inherit", fontSize: "16px", background: "#161616" }} />
        </div>
        <div style={{ marginTop: "16px" }}>
          <label htmlFor="c3" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>Work email</label>
          <input id="c3" type="email" placeholder="name@company.com" style={{ width: "100%", boxSizing: "border-box", height: "50px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "0 14px", font: "inherit", fontSize: "16px", background: "#161616" }} />
        </div>
        <div style={{ marginTop: "16px" }}>
          <label htmlFor="c4" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>Phone (optional)</label>
          <input id="c4" type="tel" placeholder="" style={{ width: "100%", boxSizing: "border-box", height: "50px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "0 14px", font: "inherit", fontSize: "16px", background: "#161616" }} />
        </div>
        <fieldset style={{ border: "0", padding: "0", margin: "18px 0 0" }}>
          <legend style={{ fontSize: "14px", fontWeight: "600", marginBottom: "8px", padding: "0" }}>What are you thinking of?</legend>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 14px", border: "1px solid rgba(255,255,255,.4)", borderRadius: "12px", fontSize: "15px", background: "#121012", fontWeight: "600" }}>
              <input type="radio" name="k" defaultChecked style={{ width: "20px", height: "20px", accentColor: "#BA024A" }} />
              One event
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 14px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", fontSize: "15px" }}>
              <input type="radio" name="k" style={{ width: "20px", height: "20px", accentColor: "#BA024A" }} />
              The whole year
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 14px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", fontSize: "15px" }}>
              <input type="radio" name="k" style={{ width: "20px", height: "20px", accentColor: "#BA024A" }} />
              In-kind support (hardware, food, printing and more)
            </label>
          </div>
        </fieldset>
        <div style={{ marginTop: "16px" }}>
          <label htmlFor="c5" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>Anything else?</label>
          <textarea id="c5" rows={4} placeholder="Which event, goals, questions" style={{ width: "100%", boxSizing: "border-box", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "12px 14px", font: "inherit", fontSize: "16px", resize: "vertical" }} />
        </div>
        <p style={{ fontSize: "12.5px", color: "#a99ea5", lineHeight: "1.5", margin: "14px 0 0" }}>We only use these details to reply to you.</p>
        <button type="button" className="btn" style={{ width: "100%", marginTop: "16px" }}>Send to the sponsors team</button>
      </main>
      <MobileRuntime />
    </div>
  );
}
