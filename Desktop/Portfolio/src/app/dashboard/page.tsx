"use client";

import Link from "next/link";
import { useState } from "react";

const projects = [
  { slug: "orbit-studio", number: "01", title: "Orbit Studio", type: "BRANDING", description: "Visual identity for a creative space in motion.", art: "project-art-pink", label: "ORBIT\nSTUDIO" },
  { slug: "noise-form", number: "02", title: "Noise / Form", type: "DIGITAL", description: "An expressive interface for sound and shape.", art: "project-art-blue", label: "NOISE\n/ FORM" },
  { slug: "field-notes", number: "03", title: "Field Notes", type: "EDITORIAL", description: "A visual archive of places, people, and process.", art: "project-art-gold", label: "FIELD\nNOTES" },
];

const filters = ["ALL", "BRANDING", "DIGITAL", "EDITORIAL"];

export default function DashboardPage() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const visibleProjects = activeFilter === "ALL" ? projects : projects.filter((project) => project.type === activeFilter);

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link className="dashboard-back" href="/intro">กลับหน้าแนะนำตัว</Link>
        <p className="dashboard-index">THANAYUD / 2026</p>
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          <Link href="/projects">Projects</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
        </nav>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-heading">
          <p className="dashboard-kicker">02 / Dashboard</p>
          <h1>Selected<br /><em>work.</em></h1>
          <p className="dashboard-copy">พื้นที่รวมผลงาน โปรเจกต์ และสิ่งที่กำลังสร้างสรรค์ของ Thanayud</p>
        </div>

        <div className="dashboard-stats" aria-label="สรุปข้อมูลผลงาน">
          <div><strong>03</strong><span>PROJECTS</span></div>
          <div><strong>03</strong><span>IN PROGRESS</span></div>
          <div><strong>01</strong><span>YEAR ACTIVE</span></div>
        </div>

        <div className="dashboard-workspace">
          <div className="dashboard-projects" id="projects">
            <div className="dashboard-section-label"><span>01 / Featured projects</span><span>{visibleProjects.length.toString().padStart(2, "0")} ITEMS</span></div>
            <div className="dashboard-filters" aria-label="กรองประเภทโปรเจกต์">
              {filters.map((filter) => (
                <button className={activeFilter === filter ? "is-active" : ""} key={filter} onClick={() => setActiveFilter(filter)} type="button">{filter}</button>
              ))}
            </div>
            <div className="project-grid project-grid-filtered">
              {visibleProjects.map((project, index) => (
                <Link className={`project-card${index === 0 && activeFilter === "ALL" ? " project-card-main" : ""}`} href={`/projects/${project.slug}`} key={project.title}>
                  <div className={`project-art ${project.art}`}><span>{project.number}</span><b>{project.label.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</b></div>
                  <div className="project-info"><span>{project.type} / 2026</span><h2>{project.title}</h2><p>{project.description}</p><b className="project-arrow">↗</b></div>
                </Link>
              ))}
            </div>
          </div>

          <aside className="dashboard-activity">
            <div className="dashboard-section-label"><span>02 / Activity</span><span>LIVE</span></div>
            <div className="activity-line"><i className="activity-dot pink" /><div><strong>Portfolio refresh</strong><span>Design system updated</span></div><time>NOW</time></div>
            <div className="activity-line"><i className="activity-dot blue" /><div><strong>Orbit Studio</strong><span>Case study in progress</span></div><time>02.18</time></div>
            <div className="activity-line"><i className="activity-dot gold" /><div><strong>Field Notes</strong><span>Published to archive</span></div><time>01.24</time></div>
            <div className="activity-quote">“Make it clear.<br /><em>Make it yours.</em>”</div>
          </aside>
        </div>

      </section>
    </main>
  );
}