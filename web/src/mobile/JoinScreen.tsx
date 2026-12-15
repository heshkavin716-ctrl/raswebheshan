import Link from 'next/link';
import { MobileRuntime } from './MobileRuntime';

export function JoinScreen() {
  return (
    <div className="scr" data-screen="Join">
      <header className="ab">
        <Link href="/" className="ib" aria-label="Back">
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <b style={{ flex: "1", fontSize: "16px" }}>Join RAS</b>
      </header>
      <main style={{ flex: "1", padding: "18px 20px 24px" }}>
        <div style={{ display: "flex", gap: "6px", alignItems: "center", fontSize: "12.5px", fontWeight: "700", color: "#f07aa8" }}>
          <span style={{ flex: "1", height: "5px", borderRadius: "3px", background: "#BA024A" }} />
          <span style={{ flex: "1", height: "5px", borderRadius: "3px", background: "#BA024A" }} />
          <span style={{ flex: "1", height: "5px", borderRadius: "3px", background: "#2a2027" }} />
          Step 2 of 3
        </div>
        <h1 className="d" style={{ fontSize: "30px", margin: "16px 0 8px", color: "#ffffff" }}>Register for TechTrek IV</h1>
        <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#cdc4c9" }}>TechTrek IV is for IEEE RAS members. Fill this in to save your place.</p>
        <div style={{ marginTop: "16px" }}>
          <label htmlFor="j1" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>Full name</label>
          <input id="j1" type="text" placeholder="" style={{ width: "100%", boxSizing: "border-box", height: "50px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "0 14px", font: "inherit", fontSize: "16px", background: "#161616" }} />
        </div>
        <div style={{ marginTop: "16px" }}>
          <label htmlFor="j2" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>Email</label>
          <input id="j2" type="email" placeholder="" style={{ width: "100%", boxSizing: "border-box", height: "50px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "0 14px", font: "inherit", fontSize: "16px", background: "#161616" }} />
        </div>
        <div style={{ marginTop: "16px" }}>
          <label htmlFor="j3" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>University or school</label>
          <input id="j3" type="text" placeholder="" style={{ width: "100%", boxSizing: "border-box", height: "50px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "0 14px", font: "inherit", fontSize: "16px", background: "#161616" }} />
        </div>
        <div style={{ marginTop: "16px" }}>
          <label htmlFor="j4" style={{ display: "block", fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>Team name</label>
          <input id="j4" type="text" placeholder="" style={{ width: "100%", boxSizing: "border-box", height: "50px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", padding: "0 14px", font: "inherit", fontSize: "16px", background: "#161616" }} />
          <div style={{ fontSize: "12.5px", color: "#a99ea5", marginTop: "5px" }}>2 to 4 members, add them on the next step</div>
        </div>
        <fieldset style={{ border: "0", padding: "0", margin: "18px 0 0" }}>
          <legend style={{ fontSize: "14px", fontWeight: "600", marginBottom: "8px", padding: "0" }}>Year of study</legend>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 14px", border: "1px solid rgba(255,255,255,.4)", borderRadius: "12px", fontSize: "15px", background: "#121012", fontWeight: "600" }}>
              <input type="radio" name="y" defaultChecked style={{ width: "20px", height: "20px", accentColor: "#BA024A" }} />
              First year
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 14px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", fontSize: "15px" }}>
              <input type="radio" name="y" style={{ width: "20px", height: "20px", accentColor: "#BA024A" }} />
              Second year
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 14px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "12px", fontSize: "15px" }}>
              <input type="radio" name="y" style={{ width: "20px", height: "20px", accentColor: "#BA024A" }} />
              Third year or above
            </label>
          </div>
        </fieldset>
        <div style={{ marginTop: "22px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "16px", padding: "16px", background: "#0F0F0F" }}>
          <b style={{ fontSize: "15.5px" }}>Share your CV (optional)</b>
          <p style={{ margin: "6px 0 0", fontSize: "13.5px", lineHeight: "1.5", color: "#cdc4c9" }}>[Company name] asked for CVs from this event. Only they get it, and we delete it on [date].</p>
          <button type="button" style={{ marginTop: "12px", width: "100%", minHeight: "50px", border: "1.5px dashed rgba(255,255,255,.12)", borderRadius: "12px", background: "#161616", font: "inherit", fontWeight: "600", color: "#f07aa8" }}>Upload PDF, up to 5 MB</button>
          <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", marginTop: "12px", fontSize: "13.5px", lineHeight: "1.45" }}>
            <input type="checkbox" style={{ width: "22px", height: "22px", accentColor: "#BA024A", flex: "none", margin: "0" }} />
            I agree to send my CV to [Company name] only.
          </label>
        </div>
        <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", marginTop: "18px", fontSize: "14px", lineHeight: "1.45" }}>
          <input type="checkbox" style={{ width: "22px", height: "22px", accentColor: "#BA024A", flex: "none", margin: "0" }} />
          I agree to the event rules and the privacy notice.
        </label>
        <button type="button" className="btn" style={{ width: "100%", marginTop: "18px" }}>Continue</button>
      </main>
      <MobileRuntime />
    </div>
  );
}
