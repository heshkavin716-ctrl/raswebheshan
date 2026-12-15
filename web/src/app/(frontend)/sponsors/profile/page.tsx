import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = { title: "Sponsor profile" };

export default function Page() {
  return (
    <>
      <SiteHeader variant="page" />
      <main>
        <section style={{ padding: "clamp(25px,3.89vw,56px) 0 clamp(24px,3.33vw,48px)", borderBottom: "1px solid var(--line)" }}>
          <div className="wrap" style={{ display: "flex", gap: "clamp(24px,2.78vw,40px)", alignItems: "center", flexWrap: "wrap" }}>
            <div data-picture-slot="contain" style={{ width: "220px", height: "140px", background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--plum-text)", fontSize: "14px" }}>Zone24x7 logo</div>
            <div style={{ flex: "1", minWidth: "280px" }}>
              <div style={{ fontSize: "13.5px", color: "var(--faint)" }}>
                <Link href="/sponsors">Sponsors</Link>
                {" / Zone24x7"}
              </div>
              <div style={{ display: "flex", gap: "8px", margin: "14px 0 10px", flexWrap: "wrap" }}>
                <span className="pill" style={{ background: "#540045", color: "#fff" }}>Gold · RobotNexus 2026</span>
                <span className="pill" style={{ background: "var(--tint)", color: "var(--plum-text)" }}>Partner since 2024</span>
              </div>
              <h1 className="disp" style={{ fontSize: "clamp(32px,4.17vw,60px)", color: "var(--text)", margin: "0 0 12px" }}>Zone24x7</h1>
              <p style={{ fontSize: "17.5px", lineHeight: "1.6", color: "var(--text-2)", margin: "0", maxWidth: "720px" }}>[One or two lines about the company, supplied by them.]</p>
            </div>
            <a href="#" style={{ border: "1px solid var(--plum-line)", color: "var(--plum-text)", padding: "13px 20px", borderRadius: "3px", fontWeight: "600" }}>Visit website</a>
          </div>
        </section>
        <section style={{ padding: "clamp(25px,3.89vw,56px) 0 clamp(32px,5.0vw,72px)" }}>
          <div className="wrap g2" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "clamp(25px,3.89vw,56px)", alignItems: "start" }}>
            <div>
              <span className="lbl">Events they supported</span>
              <a href="#" style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "18px", padding: "18px 0", borderTop: "1px solid var(--line)", marginTop: "20px", alignItems: "center" }}>
                <img src="/img/robotnexus.jpg" alt="" style={{ width: "110px", aspectRatio: "4/3", objectFit: "cover" }} />
                <span>
                  <b style={{ display: "block", fontSize: "18px", fontStretch: "112%" }}>RobotNexus 2026</b>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>[Dates] · Gold · live deal</span>
                </span>
              </a>
              <a href="#" style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "18px", padding: "18px 0", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <img src="/img/techtrek.jpg" alt="" style={{ width: "110px", aspectRatio: "4/3", objectFit: "cover" }} />
                <span>
                  <b style={{ display: "block", fontSize: "18px", fontStretch: "112%" }}>TechTrek</b>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>Sep 2024 · Industry visit host</span>
                </span>
              </a>
              <a href="#" style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "18px", padding: "18px 0", borderTop: "1px solid var(--line)", alignItems: "center" }}>
                <img src="/img/micromaze.jpg" alt="" style={{ width: "110px", aspectRatio: "4/3", objectFit: "cover" }} />
                <span>
                  <b style={{ display: "block", fontSize: "18px", fontStretch: "112%" }}>MicroMaze 3.0</b>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>Sep 2026 · Gold sponsor</span>
                </span>
              </a>
            </div>
            <div style={{ background: "#540045", color: "#fff", padding: "32px" }}>
              <b className="disp" style={{ fontSize: "30px", display: "block" }}>Want your company here?</b>
              <p style={{ fontSize: "16px", lineHeight: "1.6", opacity: ".88", margin: "12px 0 20px" }}>{"Every package includes a page like this one. Tell our sponsorship team what you'd like to support."}</p>
              <Link href="/partner" style={{ background: "#fff", color: "#540045", padding: "13px 20px", borderRadius: "3px", fontWeight: "600", display: "inline-block" }}>Partner with us</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
