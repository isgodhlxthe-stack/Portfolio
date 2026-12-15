import Link from "next/link";

const projects = [
  { slug: "orbit-studio", number: "01", title: "Orbit Studio", type: "BRANDING", description: "Visual identity for a creative space in motion.", art: "project-art-pink", label: "ORBIT\nSTUDIO" },
  { slug: "noise-form", number: "02", title: "Noise / Form", type: "DIGITAL", description: "An expressive interface for sound and shape.", art: "project-art-blue", label: "NOISE\n/ FORM" },
  { slug: "field-notes", number: "03", title: "Field Notes", type: "EDITORIAL", description: "A visual archive of places, people, and process.", art: "project-art-gold", label: "FIELD\nNOTES" },
];

export default function ProjectsPage() {
  return (
    <main className="standalone-page projects-page">
      <header className="standalone-header"><Link className="dashboard-back" href="/dashboard">กลับ Dashboard</Link><span>THANAYUD / PROJECTS</span><Link className="standalone-nav-link" href="/about">About ↗</Link></header>
      <section className="standalone-content">
        <p className="dashboard-kicker">01 / Selected work</p>
        <h1>Projects<br /><em>in motion.</em></h1>
        <p className="standalone-intro">รวมผลงานที่เกิดจากการสำรวจภาพ ตัวอักษร และประสบการณ์ดิจิทัลในรูปแบบต่าง ๆ</p>
        <div className="standalone-project-grid">
          {projects.map((project) => <Link className="project-card" href={`/projects/${project.slug}`} key={project.slug}>
            <div className={`project-art ${project.art}`}><span>{project.number}</span><b>{project.label.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</b></div>
            <div className="project-info"><span>{project.type} / 2026</span><h2>{project.title}</h2><p>{project.description}</p><b className="project-arrow">↗</b></div>
          </Link>)}
        </div>
      </section>
    </main>
  );
}