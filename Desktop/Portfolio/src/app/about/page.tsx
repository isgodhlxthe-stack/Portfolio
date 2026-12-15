import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="standalone-page about-page">
      <header className="standalone-header"><Link className="dashboard-back" href="/dashboard">กลับ Dashboard</Link><span>THANAYUD / ABOUT</span><Link className="standalone-nav-link" href="/contact">Contact ↗</Link></header>
      <section className="standalone-content standalone-about-content">
        <p className="dashboard-kicker">02 / About</p>
        <h1>Ideas with<br /><em>intention.</em></h1>
        <div className="standalone-details"><p>ผมคือ Thanayud นักออกแบบที่สนใจการเล่าเรื่องผ่านภาพ ตัวอักษร และประสบการณ์ดิจิทัลที่มีจังหวะเป็นของตัวเอง</p><div className="skill-list"><span>Art direction</span><span>Visual identity</span><span>UI / UX design</span><span>Motion design</span></div><div className="experience-row"><span>2025 — NOW</span><strong>Independent designer</strong><small>Branding, digital experiences, and visual systems</small></div><Link className="resume-link" href="/resume">ดู CV / Resume ↗</Link></div>
      </section>
    </main>
  );
}