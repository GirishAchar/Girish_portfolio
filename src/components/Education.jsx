// Education.jsx — Education cards section
import React from 'react';

// ── Data ──────────────────────────────────────────────
const EDUCATION = [
  {
    qualification: 'Masters of Computer Applications (MCA)',
    college: 'Vidyavardhaka College of Engineering, Mysore',
    year: '2024 – 2026',
    detail:
      'Currently pursuing a Master of Computer Applications (MCA) with strong emphasis on data structures, algorithms, full-stack web development, and AI/ML concepts, along with active participation in the college coding community.',
  },
  
  {
    qualification: 'Bachelor of Computer Applications (BCA)',
    college: 'BGS First Grade College, Mysore',
    year: '2021 – 2024',
    detail:
      'Completed Bachelor of Computer Applications (BCA) with hands-on experience in developing real-world applications, strong problem-solving skills, and exposure to modern development tools and practices.',
  },
];
// ──────────────────────────────────────────────────────

export default function Education() {
  return (
    <section className="education-section section" id="education">
      <div className="container">

        {/* Section header */}
        <p className="section-label reveal">— Education</p>
        <h2 className="section-title reveal">Academic Background</h2>
        <p className="section-subtitle reveal">
          Where the foundations were laid — one lecture at a time.
        </p>

        {/* Cards grid */}
        <div className="education-grid">
          {EDUCATION.map((edu, idx) => (
            <div
              className={`edu-card card reveal reveal-delay-${idx + 1}`}
              key={idx}
            >
              {/* Year badge */}
              <span className="edu-year">{edu.year}</span>

              {/* Qualification */}
              <h3 className="edu-qualification">{edu.qualification}</h3>

              {/* College */}
              <p className="edu-college">
                <svg
                  style={{ display: 'inline', marginRight: '5px', verticalAlign: 'middle' }}
                  width="12" height="12" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                {edu.college}
              </p>

              {/* Detail text */}
              <p className="edu-detail">{edu.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
