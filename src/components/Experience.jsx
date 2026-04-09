// Experience.jsx — Work experience / internships section

import React from 'react';

// ── Data ──────────────────────────────────────────────
const EXPERIENCE = [
  
  {
    role: 'E-Learning Developer Intern',
    company: 'Kidvento Education & Research pvt ltd',
    duration: 'Feb 2026 – May 2026 · 3 months',
    description:
      'Designed and developed interactive e-learning modules using Articulate Storyline 360. Built engaging learning experiences with triggers, animations, and assessments, and deployed SCORM content on LMS platforms.',
    tags: ['Articulate 360', 'Storyline', 'SCORM', 'LMS', 'E-learning'],
  },
  {
  role: 'Business Development & Developer Intern',
  company: 'Rankbook Software Solutions',
  duration: 'oct 2024 – dec 2024 · 3 months',
  description:
    'Worked on supporting business development activities while gaining hands-on experience in web development and UI design. Collaborated with the team to understand project requirements.',
  tags: ['Frontend Basics', 'Canva', 'Figma', 'UI Design', 'Client Interaction'],
}
];
// ──────────────────────────────────────────────────────

export default function Experience() {
  return (
    <section className="experience-section section" id="experience">
      <div className="container">

        {/* Section header */}
        <p className="section-label reveal">— Experience</p>
        <h2 className="section-title reveal">Work & Internships</h2>
        <p className="section-subtitle reveal">
          Real-world experience shaping real-world code.
        </p>

        <div className="exp-timeline">

          {EXPERIENCE.map((exp, idx) => (
            <div
              className={`exp-card card reveal reveal-delay-${idx + 1}`}
              key={idx}
            >

              {/* Left */}
              <div className="exp-left">
                <h3 className="exp-role">{exp.role}</h3>
                <p className="exp-company">@ {exp.company}</p>
                <p className="exp-desc">{exp.description}</p>

                <div className="exp-tags">
                  {exp.tags.map((tag) => (
                    <span className="exp-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="exp-right">
                <span className="exp-duration">{exp.duration}</span>
              </div>

            </div>
          ))}

          {/* Footer text */}
          <p
            className="reveal"
            style={{
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.05em',
              paddingLeft: '1rem',
              borderLeft: '1px solid var(--border)',
              marginTop: '1rem'
            }}
          >
            More experiences on the way...
          </p>

        </div>
      </div>
    </section>
  );
}