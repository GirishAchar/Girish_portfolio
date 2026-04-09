// Skills.jsx — Skills, tools, and soft skills section
import React, { useEffect, useRef, useState } from 'react';

// ── Data ──────────────────────────────────────────────
const TECH_SKILLS = [
  { name: 'Java',       pct: 88 },
  { name: 'OOPs Conecpts',   pct: 85 },
  { name: 'Node.js',    pct: 70 },
  { name: 'MongoDB',    pct: 79 },
  { name: 'React.js',   pct: 68 },
  { name: 'Python',     pct: 70 },
];

const TOOLS = [
  { icon: '⑂', label: 'Git & GitHub' },
  { icon: '◈', label: 'VS Code' },
  { icon: '◎', label: 'Articulate 360' },
  { icon: '✦', label: 'Canva' },
  { icon: '⬡', label: 'Eclipse' },
  { icon: '▲', label: 'Wix' },
  { icon: '☁', label: 'MongoDB Atlas' },
];

const SOFT_SKILLS = [
  'Clear & concise communication',
  'Team collaboration',
  'Analytical problem solving',
  'Quick learner & self-starter',
  'Time management & task prioritization',
  'Adaptability under deadlines',
];
// ──────────────────────────────────────────────────────

// Individual skill bar — animates when section enters viewport
function SkillBar({ name, pct }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Slight delay then animate
          setTimeout(() => setWidth(pct), 200);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [pct]);

  return (
    <div className="skill-item" ref={ref}>
      <div className="skill-top">
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{pct}%</span>
      </div>
      <div className="skill-bar-track">
        <div className="skill-bar-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="skills-section section" id="skills">
      <div className="container">

        {/* Section header */}
        <p className="section-label reveal">— Skills</p>
        <h2 className="section-title reveal">What I Work With</h2>
        <p className="section-subtitle reveal">
          A curated toolkit — constantly growing.
        </p>

        <div className="skills-grid">
          {/* ── Tech Skills ── */}
          <div className="skill-category-card card reveal reveal-delay-1">
            <div className="skill-cat-header">
              <span className="skill-cat-icon">⚡</span>
              <span className="skill-cat-title">Tech Stack</span>
            </div>
            {TECH_SKILLS.map((s) => (
              <SkillBar key={s.name} name={s.name} pct={s.pct} />
            ))}
          </div>

          {/* ── Tools ── */}
          <div className="skill-category-card card reveal reveal-delay-2">
            <div className="skill-cat-header">
              <span className="skill-cat-icon">🛠</span>
              <span className="skill-cat-title">Tools & Platforms</span>
            </div>
            <div className="tool-badges">
              {TOOLS.map((t) => (
                <span className="tool-badge" key={t.label}>
                  <span className="badge-icon">{t.icon}</span>
                  {t.label}
                </span>
              ))}
            </div>
          </div>

          {/* ── Soft Skills ── */}
          <div className="skill-category-card card reveal reveal-delay-3">
            <div className="skill-cat-header">
              <span className="skill-cat-icon">🤝</span>
              <span className="skill-cat-title">Soft Skills</span>
            </div>
            <ul className="soft-skill-list">
              {SOFT_SKILLS.map((s) => (
                <li className="soft-skill-item" key={s}>
                  <span className="soft-dot" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
