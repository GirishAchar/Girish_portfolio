// App.jsx — Root component (FINAL FIXED WITH THEME)

import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';// ✅ Correct import
import Footer from './components/Footer';



function App() {
  const [theme, setTheme] = useState("dark");

  // ✅ Load saved theme on start
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);

    document.body.classList.remove("light", "dark");
    document.body.classList.add(savedTheme);
  }, []);

  // ✅ Apply theme when changed
  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // ✅ Toggle theme
  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  // ✅ Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      {/* Navbar with theme toggle */}
      <Navbar toggleTheme={toggleTheme} theme={theme} />

      <main>
        <Home />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Contact /> {/* ✅ Contact section */}
      </main>

      <Footer />
    </div>
  );
}

export default App;