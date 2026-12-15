import type { Metadata } from 'next';
import { TeamScreen } from '@/mobile/TeamScreen';
import { Responsive } from '@/mobile/Responsive';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "Team" };

function Desktop() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ background: "linear-gradient(to top,#BA024A,#540045)", color: "#fff" }}>
          <div className="wrap" style={{ paddingTop: "clamp(29px,4.44vw,64px)", paddingBottom: "clamp(25px,3.89vw,56px)", display: "flex", justifyContent: "space-between", alignItems: "end", gap: "24px", flexWrap: "wrap" }}>
            <div>
              <div style={{ fontSize: "13px", opacity: ".8" }}>
                <Link href="/about">About</Link>
                {" / Team"}
              </div>
              <h1 className="disp" style={{ fontSize: "clamp(32px,6.11vw,88px)", margin: "18px 0 14px" }}>The team</h1>
              <p style={{ fontSize: "19px", lineHeight: "1.55", maxWidth: "600px", margin: "0", opacity: ".9" }}>The students who run RAS of IIT this term, and everyone who came before.</p>
            </div>
            <label style={{ fontSize: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
              Term
              <select style={{ font: "inherit", padding: "11px 14px", border: "0", borderRadius: "3px", color: "var(--plum-text)", fontWeight: "600" }}>
                <option>2027 committee</option>
                <option>2026 committee</option>
                <option>2025 committee</option>
              </select>
            </label>
          </div>
        </section>
        <section style={{ padding: "clamp(32px,5.0vw,72px) 0 clamp(24px,2.78vw,40px)" }}>
          <div className="wrap">
            <span className="lbl">Executive committee</span>
            <div className="g4" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "24px", marginTop: "28px" }}>
              <div>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "13px" }}>Portrait</div>
                <h3 style={{ fontSize: "19px", margin: "14px 0 2px", color: "var(--text)" }}>[Name]</h3>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>Chairperson</span>
              </div>
              <div>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "13px" }}>Portrait</div>
                <h3 style={{ fontSize: "19px", margin: "14px 0 2px", color: "var(--text)" }}>[Name]</h3>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>Secretary</span>
              </div>
              <div>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "13px" }}>Portrait</div>
                <h3 style={{ fontSize: "19px", margin: "14px 0 2px", color: "var(--text)" }}>[Name]</h3>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>Industry outreach lead</span>
              </div>
              <div>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "13px" }}>Portrait</div>
                <h3 style={{ fontSize: "19px", margin: "14px 0 2px", color: "var(--text)" }}>Heshan Kavinda</h3>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>Webmaster and technical lead</span>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "clamp(24px,2.78vw,40px) 0 clamp(36px,5.56vw,80px)" }}>
          <div className="wrap">
            <span className="lbl">Teams</span>
            <div className="g4" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "1px", background: "var(--tint)", marginTop: "24px", border: "1px solid var(--line)" }}>
              <div style={{ background: "var(--page)", padding: "24px" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)" }}>Technical</b>
                <p style={{ fontSize: "14.5px", color: "var(--muted)", lineHeight: "1.55", margin: "8px 0 12px" }}>Event kits, projects, Academy guides.</p>
                <span style={{ fontSize: "13.5px", color: "var(--text-2)" }}>[6 members]</span>
              </div>
              <div style={{ background: "var(--page)", padding: "24px" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)" }}>PR and media</b>
                <p style={{ fontSize: "14.5px", color: "var(--muted)", lineHeight: "1.55", margin: "8px 0 12px" }}>Social posts, photos, video.</p>
                <span style={{ fontSize: "13.5px", color: "var(--text-2)" }}>[5 members]</span>
              </div>
              <div style={{ background: "var(--page)", padding: "24px" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)" }}>Secretarial</b>
                <p style={{ fontSize: "14.5px", color: "var(--muted)", lineHeight: "1.55", margin: "8px 0 12px" }}>News, minutes, event pages.</p>
                <span style={{ fontSize: "13.5px", color: "var(--text-2)" }}>[4 members]</span>
              </div>
              <div style={{ background: "var(--page)", padding: "24px" }}>
                <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)" }}>Industry outreach</b>
                <p style={{ fontSize: "14.5px", color: "var(--muted)", lineHeight: "1.55", margin: "8px 0 12px" }}>Sponsors and company visits.</p>
                <span style={{ fontSize: "13.5px", color: "var(--text-2)" }}>[3 members]</span>
              </div>
            </div>
            <div style={{ background: "var(--tint)", padding: "24px 28px", marginTop: "36px", display: "flex", justifyContent: "space-between", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: "16px", color: "var(--text-2)" }}>
                <b style={{ color: "var(--plum-text)" }}>Past committees</b>
                {" 2023 to 2026 are kept here, so nobody's work disappears at handover."}
              </span>
              <a href="#" style={{ fontWeight: "600", color: "var(--accent-text)" }}>See past teams →</a>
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
    <Responsive mobile={<TeamScreen />}>
      <Desktop />
    </Responsive>
  );
}
