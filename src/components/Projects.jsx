// Projects.jsx — Portfolio projects section
import React from 'react';

// ── Data ──────────────────────────────────────────────
const PROJECTS = [
  {
  name: 'MedStego',
  subtitle: 'AI-Powered Medical Image Steganography System',
  description:
    'A secure steganography system that hides sensitive data inside multi-slice medical images using AES-256 encryption, randomized LSB embedding, and intelligent slice selection. Designed for healthcare data protection with a Streamlit-based interactive interface.',
  stack: ['Python', 'Streamlit', 'NumPy', 'PIL', 'Cryptography', 'Machine Learning'],
  github: 'https://github.com/GirishAchar/Stego_System',
  demo: 'https://stegosystem.streamlit.app/',
},
  {
  name: 'NoteGPT',
  subtitle: 'AI-Powered Note Generator',
  description:
    'An AI-based note generation app that transforms prompts into structured notes using advanced language models. Features clean UI, fast response, and smart content generation for learning and productivity.',
  stack: ['React', 'Node.js', 'OpenAI API', 'Express'],
  github: 'https://github.com/GirishAchar/notegpt',
  demo: 'https://notegpt.lovable.app/',
},
  {
  name: 'Online Examination System',
  subtitle: 'Advanced Java-Based Exam Platform',
  description:
    'A robust online examination system developed using Advanced Java technologies. It enables efficient exam creation, user authentication, and real-time test evaluation. Integrated with JDBC and SQL for secure data handling, the system ensures smooth performance, accurate result processing, and a user-friendly interface for both administrators and students.',
  stack: ['Advanced Java', 'JDBC', 'SQL', 'Servlets', 'JSP'],
  github: 'https://github.com/GirishAchar/Online-Examination-system/tree/master', 
},
  {
  name: 'ThinkBoard',
  subtitle: 'MERN Stack Note-Taking Application',
  description:
    'A full-stack note-taking web application built using the MERN stack that allows users to create, manage, and organize notes efficiently. It features secure user authentication, responsive UI, and real-time data handling with MongoDB. Designed for productivity, the app provides a seamless experience for storing and accessing notes anytime, anywhere.',
  stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
  github: 'https://github.com/GirishAchar/thinkboard',
},
  
];
// ──────────────────────────────────────────────────────

// GitHub SVG icon
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.263.82-.582v-2.04c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.323 3.3 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.29-1.553 3.297-1.23 3.297-1.23.653 1.652.242 2.873.12 3.176.77.84 1.232 1.91 1.232 3.22 0 4.61-2.807 5.624-5.48 5.921.43.372.823 1.102.823 2.222v3.293c0 .322.218.7.825.58C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

// External link icon
const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

export default function Projects() {
  return (
    <section className="projects-section section" id="projects">
      <div className="container">

        {/* Section header */}
        <p className="section-label reveal">05 — Projects</p>
        <h2 className="section-title reveal">Things I've Built</h2>
        <p className="section-subtitle reveal">
          A selection of projects that showcase my skills across the full stack.
        </p>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => (
            <div
              className={`project-card card reveal reveal-delay-${(idx % 3) + 1}`}
              key={idx}
            >
              {/* Project number */}
              <span className="project-number">
                {String(idx + 1).padStart(2, '0')}
              </span>

              {/* Name & subtitle */}
              <div>
                <h3 className="project-name">{project.name}</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>
                  {project.subtitle}
                </p>
              </div>

              {/* Description */}
              <p className="project-desc">{project.description}</p>

              {/* Tech stack chips */}
              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span className="stack-chip" key={tech}>{tech}</span>
                ))}
              </div>

              {/* Links */}
              <div className="project-links">
                <a
                  className="project-link"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon />
                  GitHub
                </a>

                {project.demo && (
                  <a
                    className="project-link"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalIcon />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
