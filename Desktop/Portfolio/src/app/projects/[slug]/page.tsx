import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const projectDetails = {
  "orbit-studio": {
    number: "01",
    title: "Orbit Studio",
    type: "BRANDING",
    year: "2026",
    intro: "Visual identity for a creative space in motion.",
    role: "Art direction, identity, digital",
    tools: "Figma, Photoshop, After Effects",
    problem: "Orbit Studio needed a visual language that could feel energetic without losing its sense of focus.",
    result: "A flexible identity system built from orbit lines, expressive type, and a palette that shifts with each story.",
  },
  "noise-form": {
    number: "02",
    title: "Noise / Form",
    type: "DIGITAL",
    year: "2026",
    intro: "An expressive interface for sound and shape.",
    role: "UI design, motion direction",
    tools: "Figma, Prototyping, CSS",
    problem: "The experience needed to make an abstract archive of sound feel easy to explore and remember.",
    result: "A responsive interface that turns rhythm into navigation and gives each sound a visual signature.",
  },
  "field-notes": {
    number: "03",
    title: "Field Notes",
    type: "EDITORIAL",
    year: "2025",
    intro: "A visual archive of places, people, and process.",
    role: "Editorial design, photography",
    tools: "InDesign, Lightroom, Type direction",
    problem: "A growing collection of observations needed a system that could stay personal while remaining easy to browse.",
    result: "A tactile editorial format that gives every note room to breathe and keeps the archive connected.",
  },
} as const;

type ProjectSlug = keyof typeof projectDetails;

export function generateStaticParams() {
  return Object.keys(projectDetails).map((slug) => ({ slug }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectDetails[slug as ProjectSlug];

  if (!project) notFound();

  return (
    <main className="project-detail-page">
      <header className="project-detail-header">
        <Link className="dashboard-back" href="/dashboard">กลับ Dashboard</Link>
        <span>{project.number} / {project.type}</span>
        <span>{project.year}</span>
      </header>
      <section className="project-detail-hero">
        <p className="dashboard-kicker">Selected project</p>
        <h1>{project.title}</h1>
        <p className="project-detail-intro">{project.intro}</p>
        <div className="project-detail-art"><Image alt="Thanayud portrait placeholder for project visual" fill priority sizes="(max-width: 700px) 88vw, 62vw" src="/image/my%20photo.webp" /></div>
      </section>
      <section className="project-detail-grid">
        <div><span>ROLE</span><p>{project.role}</p></div>
        <div><span>TOOLS</span><p>{project.tools}</p></div>
        <div><span>THE CHALLENGE</span><p>{project.problem}</p></div>
        <div><span>THE RESULT</span><p>{project.result}</p></div>
      </section>
    </main>
  );
}
