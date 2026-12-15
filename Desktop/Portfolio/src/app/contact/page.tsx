import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="standalone-page contact-page">
      <header className="standalone-header"><Link className="dashboard-back" href="/dashboard">กลับ Dashboard</Link><span>THANAYUD / CONTACT</span><Link className="standalone-nav-link" href="/projects">Projects ↗</Link></header>
      <section className="standalone-content standalone-contact-content">
        <p className="dashboard-kicker">03 / Contact</p>
        <h1>Let&apos;s make<br /><em>something.</em></h1>
        <div className="standalone-details"><p>กำลังมองหา designer สำหรับโปรเจกต์ใหม่อยู่หรือเปล่า ทักมาได้เลยครับ</p><a className="contact-email" href="mailto:hello@thanayud.dev">hello@thanayud.dev ↗</a><div className="social-links"><a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></div></div>
      </section>
    </main>
  );
}