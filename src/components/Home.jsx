// Home.jsx — Hero with Profile Image

import React from 'react';

export default function Home() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="home-section section" id="home">
      <div className="container">

        {/* 🔥 NEW WRAPPER */}
        <div className="home-wrapper">

          {/* LEFT SIDE (TEXT) */}
          <div className="home-content">

            <p className="home-eyebrow">Available for opportunities</p>

            <h1 className="home-name">
              Girish
              <span className="line-accent">Kumar</span>
            </h1>

            <p className="home-role">
              Full Stack Developer with a Passion for Technology
              <span className="cursor" />
            </p>

            <p className="home-description">
              I create <strong>scalable web applications</strong>,{" "}
              <strong>AI-driven solutions</strong>, and write efficient code using{" "}
              <strong>strong DSA principles</strong> — transforming ideas into high-performance, user-friendly digital products.
            </p>

            {/* Buttons */}
            <div className="home-actions">

              <button
                className="btn btn-primary"
                onClick={() => scrollTo('projects')}
              >
                View Projects
              </button>

              <a
                className="btn btn-outline"
                href="/Girish_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Resume
              </a>

              <a
                className="btn btn-outline"
                href="/Girish_resume.pdf"
                download
              >
                Download CV
              </a>

            </div>

            {/* Stats */}
            <div className="home-stats">
              <div className="stat-item">
                <span className="stat-number">4+</span>
                <span className="stat-label">Projects Built</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2</span>
                <span className="stat-label">Internship</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Tech Skills</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">∞</span>
                <span className="stat-label">Lines of Code</span>
              </div>
            </div>

          </div>

          {/* 🔥 RIGHT SIDE (PROFILE IMAGE) */}
          <div className="home-image">
            <div className="image-container">
              <img src="/profile.jpeg" alt="Girish Kumar" />
            </div>
          </div>

        </div>
      </div>

      <div className="home-scroll-hint">
        <span className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
}