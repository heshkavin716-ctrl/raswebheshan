import type { Metadata } from 'next';
import { ProjectScreen } from '@/mobile/ProjectScreen';
import { Responsive } from '@/mobile/Responsive';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "Network Hangman" };

function Desktop() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ padding: "clamp(25px,3.89vw,56px) 0 clamp(24px,2.78vw,40px)" }}>
          <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "clamp(25px,3.89vw,56px)", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: "13.5px", color: "var(--faint)" }}>
                <Link href="/projects/network-hangman">Projects</Link>
                {" / Network Hangman"}
              </div>
              <span className="pill" style={{ background: "#540045", color: "#fff", marginTop: "22px" }}>{"Showcased at VERTEX'25"}</span>
              <h1 className="disp" style={{ fontSize: "clamp(32px,5.0vw,72px)", color: "var(--text)", margin: "18px 0 18px" }}>Network Hangman</h1>
              <p style={{ fontSize: "19px", lineHeight: "1.6", color: "var(--text-2)", margin: "0" }}>The classic word game, rebuilt so several players can play together across a network. Every guess shows on every screen at once.</p>
              <div style={{ display: "flex", gap: "12px", marginTop: "28px", flexWrap: "wrap" }}>
                <a href="#" style={{ background: "#BA024A", color: "#fff", padding: "14px 20px", borderRadius: "3px", fontWeight: "600" }}>Play the demo</a>
                <a href="#" style={{ border: "1px solid var(--plum-line)", color: "var(--plum-text)", padding: "14px 20px", borderRadius: "3px", fontWeight: "600" }}>Code on GitHub</a>
              </div>
            </div>
            <div data-picture-slot="" style={{ width: "100%", aspectRatio: "4/3", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "14px" }}>Screenshot or demo video</div>
          </div>
        </section>
        <section style={{ padding: "clamp(24px,2.78vw,40px) 0 clamp(36px,5.56vw,80px)" }}>
          <div className="wrap stack-m" style={{ display: "flex", gap: "clamp(29px,4.44vw,64px)", flexWrap: "wrap", alignItems: "flex-start" }}>
            <div style={{ flex: "999 1 560px", minWidth: "0" }}>
              <span className="lbl">How it works</span>
              <div className="g3 flat" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "1px", background: "var(--tint)", marginTop: "22px" }}>
                <div style={{ background: "var(--page)", padding: "22px 20px 22px 0" }}>
                  <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)", display: "block" }}>Server</b>
                  <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--text-2)", margin: "8px 0 0" }}>Holds the word and the turn order.</p>
                </div>
                <div style={{ background: "var(--page)", padding: "22px 20px" }}>
                  <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)", display: "block" }}>Clients</b>
                  <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--text-2)", margin: "8px 0 0" }}>Each player joins from their own device.</p>
                </div>
                <div style={{ background: "var(--page)", padding: "22px 20px" }}>
                  <b className="disp" style={{ fontSize: "22px", color: "var(--plum-text)", display: "block" }}>Sync</b>
                  <p style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--text-2)", margin: "8px 0 0" }}>Messages keep every screen in step.</p>
                </div>
              </div>
              <h2 className="disp" style={{ fontSize: "30px", color: "var(--text)", margin: "44px 0 14px" }}>Gallery</h2>
              <div className="g3" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "8px" }}>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "13px" }}>Photo</div>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "13px" }}>Photo</div>
                <div data-picture-slot="" style={{ width: "100%", aspectRatio: "1", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "13px" }}>Photo</div>
              </div>
            </div>
            <aside style={{ flex: "1 1 260px", maxWidth: "320px", background: "var(--tint)", padding: "24px" }}>
              <div style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Built with</div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", margin: "10px 0 22px" }}>
                <span style={{ fontSize: "13px", border: "1px solid var(--line-strong)", padding: "4px 10px", borderRadius: "999px" }}>Sockets</span>
                <span style={{ fontSize: "13px", border: "1px solid var(--line-strong)", padding: "4px 10px", borderRadius: "999px" }}>[Language]</span>
                <span style={{ fontSize: "13px", border: "1px solid var(--line-strong)", padding: "4px 10px", borderRadius: "999px" }}>[Framework]</span>
              </div>
              <div style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Team</div>
              <div style={{ display: "grid", gap: "10px", margin: "12px 0 22px" }}>
                <a href="#" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#540045", color: "#fff", display: "grid", placeItems: "center", fontSize: "13px", fontWeight: "700" }}>A</span>
                  <span style={{ fontSize: "15px" }}>[Member name]</span>
                </a>
                <a href="#" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#BA024A", color: "#fff", display: "grid", placeItems: "center", fontSize: "13px", fontWeight: "700" }}>B</span>
                  <span style={{ fontSize: "15px" }}>[Member name]</span>
                </a>
              </div>
              <div style={{ fontSize: "12px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--faint)", fontWeight: "700" }}>Shown at</div>
              <a href="#" style={{ display: "block", fontWeight: "600", color: "var(--plum-text)", marginTop: "8px" }}>{"VERTEX'25, 13 Dec 2025 →"}</a>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function Page() {
  return (
    <Responsive mobile={<ProjectScreen />}>
      <Desktop />
    </Responsive>
  );
}
