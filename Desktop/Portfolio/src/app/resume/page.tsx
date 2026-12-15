import Link from "next/link";

export default function ResumePage() {
  return (
    <main className="resume-page">
      <header className="resume-header"><Link className="dashboard-back" href="/dashboard">กลับ Dashboard</Link><span>THANAYUD / CV</span></header>
      <section className="resume-content">
        <p className="dashboard-kicker">Curriculum vitae</p>
        <h1>Thanayud<br /><em>in brief.</em></h1>
        <div className="resume-grid">
          <div><span>PROFILE</span><p>นักออกแบบที่สร้าง visual identity, digital experience และ motion ที่มีคาแรกเตอร์ชัดเจน</p></div>
          <div><span>EXPERIENCE</span><p>2025 — Now<br /><strong>Independent designer</strong><br />Branding, UI/UX, art direction</p></div>
          <div><span>SKILLS</span><p>Art direction<br />Visual identity<br />UI / UX design<br />Motion design</p></div>
          <div><span>CONTACT</span><p><a href="mailto:hello@thanayud.dev">hello@thanayud.dev</a><br />Bangkok, Thailand</p></div>
        </div>
      </section>
    </main>
  );
}