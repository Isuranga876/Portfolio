import SectionTitle from "../components/SectionTitle";
import SectionFX from "../components/SectionFX";

// ✅ Add images (place them in: src/assets/projects/)
import lmsImg from "../assets/projects/lmslogo.png";
import portfolioImg from "../assets/projects/portfolio.png";
import miniAppsImg from "../assets/projects/todoapp.png";
import audioMasterImg from "../assets/projects/audiomaster.svg";
import newYummyImg from "../assets/projects/Newyummy.png";

const PROJECTS = [
  {
    title: "LMS System",
    desc: "A group LMS project with separate dashboards for Students, Teachers, and Admins. I supported the React frontend development and created the UI design. We also added a quiz feature where teachers can create quizzes and students can attempt them.",
    tag: "React",
    image: lmsImg,
    github: "https://github.com/ThanujKularathna/Edvora.git",
    live: "",
    status: "Done",
  },
  {
    title: "Portfolio Website",
    desc: "My personal portfolio built with React to showcase my projects, skills, and contact details. Includes smooth animations, a modern UI, and a responsive layout for all devices.",
    tag: "UI/UX",
    image: portfolioImg,
    github: "https://github.com/Isuranga876/Portfolio.git",
    live: "",
    status: "done",
  },
  {
    title: "Mini Apps",
    desc: "Mini apps built to practice UI and reusable components — includes forms, to-do, and dashboards with a cute design style. Next updates will include theme switching and new feature improvements.",
    tag: "Frontend",
    image: miniAppsImg,
    github: "https://github.com/YOUR_USERNAME/mini-apps",
    live: "",
    status: "ongoing",
  },
  {
    title: "AudioMaster",
    subtitle: "AI-Powered Audio Processing Web Application",
    desc: "An AI-powered web application for audio separation, mastering, pitch shifting, and interactive waveform visualization.",
    image: audioMasterImg,
    features: [
      "AI-based vocal and instrument separation using Demucs",
      "Audio mastering and effects",
      "Pitch shifting and transposing",
      "Interactive audio waveform visualization",
      "User authentication using Supabase",
    ],
    technologies: "React, Python, FastAPI, Demucs, Supabase, Tailwind CSS, FFmpeg.",
    github: "https://github.com/Isuranga876/AudioMaster",
    status: "In Development",
    expandable: true,
  },

  {
    title: "New Yummy – Business Management System",
    desc: "An Android business management application developed for my own tea business, New Yummy. Built with Flutter and Supabase, it manages product inventory, FIFO stock allocation, sales, digital invoices, outstanding payments and profit analytics, with separate Admin and Salesman dashboards.",
    shortDesc: "A Flutter and Supabase business management app built for my own tea business.",
    compact: true,
    technologies: "Flutter, Dart, Supabase, PostgreSQL",
    image: newYummyImg,
    github: "https://github.com/Isuranga876/new-yummy",
    live: "",
    hideWeb: true,
    expandable: true,
    status: "ongoing",
  },

];

export default function Projects() {
  return (
    <div>
      <SectionFX variant="projects" intensity={1.1} />
      <SectionTitle title="Projects" subtitle="A few things I’ve built recently." />

      <div className="grid-3" data-stagger>
        {PROJECTS.map((p) => (
          <div
            className="card glass hover-glow project-card"
            key={p.title}
            data-reveal
          >
            {/* ✅ Image top */}
            <div className="project-media">
              <img src={p.image} alt={p.title} className="project-img" />
              <div className="project-imgOverlay" />
            </div>

            <h3>{p.title}</h3>
            {p.subtitle && <strong className="accent">{p.subtitle}</strong>}
            <p className="muted project-desc">{p.shortDesc || p.desc}</p>
            {p.compact && !p.expandable && (
              <details className="project-details">
                <summary className="accent project-details-summary">
                  <span>View project details</span>
                  <span className="project-details-arrow" aria-hidden="true">⌄</span>
                </summary>
                <p className="muted project-desc">{p.desc}</p>
                <p className="muted"><strong>Technologies:</strong> {p.technologies}</p>
              </details>
            )}
            {p.technologies && !p.features && !p.compact && (
              <p className="muted"><strong>Technologies:</strong> {p.technologies}</p>
            )}
            {p.features && !p.expandable && (
              <details className="project-details">
                <summary className="accent project-details-summary">
                  <span>Key Features & Technologies</span>
                  <span className="project-details-arrow" aria-hidden="true">⌄</span>
                </summary>
                <ul className="list muted">
                  {p.features.map(feature => <li key={feature}>{feature}</li>)}
                </ul>
                <p className="muted"><strong>Technologies:</strong> {p.technologies}</p>
              </details>
            )}

            {p.expandable && (
              <details className="project-details project-details-card">
                <summary className="project-details-footer">
                  <span
                    className={
                      "project-status " +
                      (p.status === "done" ? "status-done" : "status-ongoing")
                    }
                    title={p.status === "done" ? "Completed Project" : "Work in Progress"}
                  >
                    <span className="status-dot" />
                    {p.status === "done" ? "Completed" : p.status === "ongoing" ? "Ongoing" : p.status}
                  </span>
                  <a
                    className="btn btn-primary hover-lift project-details-github"
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) => event.stopPropagation()}
                  >
                    GitHub
                  </a>
                  <span className="project-expand-button" aria-label="Expand project details">⌄</span>
                </summary>
                <div className="project-details-content">
                  {p.compact && <p className="muted project-desc">{p.desc}</p>}
                  {p.features && (
                    <ul className="list muted">
                      {p.features.map(feature => <li key={feature}>{feature}</li>)}
                    </ul>
                  )}
                  <p className="muted"><strong>Technologies:</strong> {p.technologies}</p>
                </div>
              </details>
            )}

            {!p.expandable && <div className="project-actions">
              {p.private ? (
                <span className="project-status">Private Project</span>
              ) : (
                <>
                  {!p.hideWeb && (
                    <a className="btn btn-secondary hover-lift" href={p.live} target="_blank" rel="noreferrer">
                      Web
                    </a>
                  )}
                  <a className="btn btn-primary hover-lift" href={p.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </>
              )}

              {/* ✅ Status */}
              <span
                className={
                  "project-status " +
                  (p.status === "done" ? "status-done" : "status-ongoing")
                }
                title={p.status === "done" ? "Completed Project" : "Work in Progress"}
              >
                <span className="status-dot" />
                {p.status === "done" ? "Completed" : p.status === "ongoing" ? "Ongoing" : p.status}
              </span>
            </div>}
          </div>
        ))}
      </div>
    </div>
  );
}
