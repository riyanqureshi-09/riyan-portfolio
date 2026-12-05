

import { useEffect, useRef, useState } from 'react';
import './App.css';

const skills = [
  ['C', 'C Programming'],
  ['</>', 'HTML & CSS'],
  ['JS', 'JavaScript'],
  ['⚛', 'React'],
  ['🔥', 'Firebase'],
  ['◉', 'Git & GitHub'],
  ['☁', 'Google Skills'],
];

const projects = [
  {
    number: '01',
    category: 'WEB DEVELOPMENT',
    name: 'MessMeter',
    description:
      'A crowd reporting platform designed to help students understand mess occupancy.',
    technologies: ['React', 'Firebase', 'Leaflet'],
    icon: '◉',
    status: 'IN DEVELOPMENT',
  },
  {
    number: '02',
    category: 'PROGRAMMING',
    name: 'C Programming',
    description:
      'My programming journey through logic, problem solving and fundamental concepts.',
    technologies: ['C', 'GCC', 'VS Code'],
    icon: '</>',
    status: 'LEARNING',
  },
];

const navigation = [
  ['⌂', 'home', '#home'],
  ['♟', 'about', '#about'],
  ['⌘', 'skills', '#skills'],
  ['▣', 'projects', '#projects'],
  ['↗', 'contact', '#contact'],
];
function WaveCursor() {
  const rippleCanvasRef = useRef(null);

  useEffect(() => {
    const canvas = rippleCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let ripples = [];
    let animationId;
    let lastX = 0;
    let lastY = 0;
    let lastTime = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      canvas.style.width = '100%';
      canvas.style.height = '100%';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (e) => {
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const distance = Math.hypot(dx, dy);

      if (distance > 12 && now - lastTime > 100) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 2,
          opacity: 0.35,
        });

        lastX = e.clientX;
        lastY = e.clientY;
        lastTime = now;
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      ripples.forEach((ripple) => {
        ripple.radius += 0.8;
        ripple.opacity -= 0.006;

        ctx.beginPath();
        ctx.arc(
          ripple.x,
          ripple.y,
          ripple.radius,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle = `rgba(0, 255, 145, ${ripple.opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      ripples = ripples.filter((r) => r.opacity > 0);
      animationId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handleMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
    };
  }, []);

  return (
    <canvas
      ref={rippleCanvasRef}
      className="water-ripple-canvas"
    />
  );
}


function BackgroundEffects() {
  return (
    <div className="background-effects" aria-hidden="true">
      <div className="background-grid" />
      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <div className="glow glow-three" />

      <div className="particle-field">
        {Array.from({ length: 45 }, (_, i) => (
          <span
            key={i}
            style={{
              '--i': i,
              '--x': `${(i * 37) % 100}%`,
              '--y': `${(i * 61) % 100}%`,
            }}
          />
        ))}
      </div>

      <div className="side-wave side-wave-left" />
      <div className="side-wave side-wave-right" />
      <div className="bottom-wave" />
    </div>
  );
}

function Laptop() {
  return (
    <div className="laptop-wrap">
      <div className="laptop-orbit" />
      <div className="laptop-light" />

      <div className="laptop">
        <div className="laptop-display">
          <div className="display-top">
            <span className="window-dots">
              <i /><i /><i />
            </span>
            <span className="display-brand">✳ Riyan.dev</span>
            <span className="display-controls">− □ ×</span>
          </div>

          <div className="display-workspace">
            <aside className="editor-sidebar">
              <b>EXPLORER</b>
              <span>▸ portfolio</span>
              <span>▾ src</span>
              <span className="active-file">　App.jsx</span>
              <span>　App.css</span>
              <span>▸ public</span>
              <span>package.json</span>
            </aside>

            <div className="editor-main">
              <div className="editor-tab">App.jsx</div>
              <div className="editor-content">
                <p><em>const</em> developer = {'{'}</p>
                <p>　name: <strong>'Riyan Qureshi'</strong>,</p>
                <p>　role: <strong>'CSE Student'</strong>,</p>
                <p>　mindset: <strong>'Always learning'</strong>,</p>
                <p>　passion: <strong>'Building the future'</strong></p>
                <p>{'}'};</p>
              </div>
              <div className="editor-terminal">
                <b>Terminal</b>
                <p><span>✓</span> Ready to build something amazing.</p>
                <p><span>✓</span> Vite development server running.</p>
              </div>
            </div>
          </div>

          <div className="display-footer">
            <span>● LIVE</span>
            <span>React · JavaScript · CSS</span>
          </div>
        </div>

        <div className="laptop-hinge" />

        <div className="laptop-base">
          <div className="laptop-keyboard">
            {Array.from({ length: 60 }, (_, i) => (
              <span key={i} />
            ))}
          </div>
          <div className="laptop-trackpad" />
          <div className="laptop-edge" />
        </div>
      </div>
    </div>
  );
}

function DeveloperCard() {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <div className="developer-card">
      <div className="developer-card-top">
        <span>DEVELOPER_ID</span>
        <span className="live-label">● LIVE</span>
      </div>
 
       <img
        className="developer-avatar"
        src="/anime-avatar.png"
        alt="Riyan - Anime Developer Avatar"
       />
      <div className="developer-card-bottom">
        <strong>RIYAN QURESHI</strong>
        <span>CREATIVE MIND · FUTURE DEVELOPER</span>
      </div>
    </div>
  );
}
const cPrograms = [
  {
    title: 'Even or Odd',
    topic: 'Conditions',
    code: `#include <stdio.h>\n\nint main(void) {\n    int number;\n    printf("Enter a number: ");\n    scanf("%d", &number);\n\n    if (number % 2 == 0)\n        printf("Even number\\n");\n    else\n        printf("Odd number\\n");\n\n    return 0;\n}`,
  },
  {
    title: 'Factorial using a loop',
    topic: 'Loops',
    code: `#include <stdio.h>\n\nint main(void) {\n    int n, i;\n    unsigned long long factorial = 1;\n\n    printf("Enter a number: ");\n    scanf("%d", &n);\n\n    for (i = 1; i <= n; i++)\n        factorial *= i;\n\n    printf("Factorial = %llu\\n", factorial);\n    return 0;\n}`,
  },
  {
    title: 'Prime number checker',
    topic: 'Loops + Conditions',
    code: `#include <stdio.h>\n\nint main(void) {\n    int n, i, isPrime = 1;\n    printf("Enter a number: ");\n    scanf("%d", &n);\n\n    if (n <= 1) isPrime = 0;\n    for (i = 2; i * i <= n; i++) {\n        if (n % i == 0) {\n            isPrime = 0;\n            break;\n        }\n    }\n\n    printf(isPrime ? "Prime\\n" : "Not prime\\n");\n    return 0;\n}`,
  },
  {
    title: 'Function-based calculator',
    topic: 'Functions',
    code: `#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    int x, y;\n    printf("Enter two numbers: ");\n    scanf("%d %d", &x, &y);\n    printf("Sum = %d\\n", add(x, y));\n    return 0;\n}`,
  },
];

const googleBadges = [
  'The Basics of Google Cloud Compute',
  'Configure Service Accounts and IAM Roles for Google Cloud',
  'Implement Speech and Language Solutions with Pre-trained APIs',
  'Explore Generative AI in Agent Platform',
  'Using the Google Cloud Speech API',
  'Store, Process, and Manage Data on Google Cloud – Console',
  'Build a Website on Google Cloud',
  'Create Your First Gemini Enterprise Application',
  'Analyze Images with the Cloud Vision API',
  'Develop AI-Powered Prototypes in Google AI Studio',
];

function DetailModal({ panel, onClose }) {
  const [activeCode, setActiveCode] = useState(0);

  useEffect(() => {
    if (!panel) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [panel, onClose]);

  if (!panel) return null;

  return (
    <div
      className="detail-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
      >
        <button
          className="detail-close"
          type="button"
          onClick={onClose}
          aria-label="Close details"
        >
          ×
        </button>

        {/* MESSMETER PROJECT */}
        {panel === 'messmeter' && (
          <>
            <span className="section-label">
              PROJECT / 01 — CASE STUDY
            </span>

            <h2 id="detail-title">
              MESS<span> METER.</span>
            </h2>

            <p className="detail-lead">
              Know the crowd. Save your time. A student-focused
              crowd-awareness platform designed to help students
              check mess occupancy before visiting.
            </p>

            <div className="detail-meta">
              <span>React</span>
              <span>JavaScript</span>
              <span>Firebase</span>
              <span>Cloud Firestore</span>
              <span>Leaflet</span>
              <span>CSS</span>
            </div>

            <h3>01 / PROJECT OVERVIEW</h3>
            <p>
              MessMeter is a web application designed to help
              college students understand how crowded their mess
              is before visiting. Students can explore an
              interactive map, submit crowd-level reports and
              view reports shared by other users.
            </p>

            <h3>02 / THE PROBLEM</h3>
            <p>
              Students often visit the college mess without
              knowing how crowded it is. This can lead to
              unnecessary waiting and inconvenience,
              especially during busy meal hours.
            </p>

            <h3>03 / OUR SOLUTION</h3>
            <p>
              MessMeter provides a map-based platform where
              students can report the current crowd level and
              view crowd information shared by other students,
              helping them make better decisions before visiting.
            </p>

            <h3>04 / HOW IT WORKS</h3>
            <ol className="detail-list">
              <li>Students open the MessMeter interactive map.</li>
              <li>They select a crowd level: Low, Moderate or High.</li>
              <li>Their crowd report is stored in Firebase Cloud Firestore.</li>
              <li>Other users can view the submitted crowd reports.</li>
            </ol>

            <h3>05 / KEY FEATURES</h3>
            <div className="lesson-grid">
              {[
                'Interactive map powered by Leaflet',
                'Three crowd levels: Low, Moderate and High',
                'Crowd reports stored in Firebase Cloud Firestore',
                'Crowd reports visible to other users',
              ].map((feature, index) => (
                <div className="lesson-item" key={feature}>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <h3>06 / CURRENTLY IN DEVELOPMENT</h3>
            <div className="detail-faq">
              <details>
                <summary>Automatic location detection</summary>
                <p>
                  Developing location detection to identify a
                  user's current position and improve the
                  location-based experience.
                </p>
              </details>

              <details>
                <summary>Mess-area location restriction</summary>
                <p>
                  Working on restricting crowd reporting to
                  users within the designated mess area.
                </p>
              </details>

              <details>
                <summary>Automatic crowd-status updates</summary>
                <p>
                  Exploring ways to keep crowd information
                  updated with less dependence on repeated
                  manual reporting.
                </p>
              </details>
            </div>

            <h3>07 / TECHNOLOGY STACK</h3>
            <div className="detail-meta">
              <span>React — Frontend</span>
              <span>JavaScript — Application logic</span>
              <span>Firebase — Backend platform</span>
              <span>Cloud Firestore — Database</span>
              <span>Leaflet — Interactive mapping</span>
              <span>CSS — Styling</span>
            </div>

            <h3>08 / CHALLENGES &amp; LEARNINGS</h3>
            <p>
              Building MessMeter is helping me understand how
              frontend applications connect with cloud databases,
              how interactive maps work and how to develop
              practical solutions for real-world campus problems.
            </p>

            <h3>09 / PROJECT STATUS</h3>
            <p className="detail-note">
              MessMeter is an ongoing project. The core map and
              crowd-reporting functionality is working. Automatic
              location detection, mess-area restrictions and
              automatic crowd-status updates are currently
              under development.
            </p>

            <a
              className="button-primary detail-action"
              href="https://cerulean-platypus-fb2d55.netlify.app"
              target="_blank"
              rel="noreferrer"
            >
              VISIT LIVE PROJECT ↗
            </a>
          </>
        )}

        {/* C PROGRAMMING */}
        {panel === 'c' && (
          <>
            <span className="section-label">
              LEARNING JOURNEY / 02
            </span>

            <h2 id="detail-title">
              C PROGRAMMING<span>.</span>
            </h2>

            <p className="detail-lead">
              My journey learning C from the fundamentals,
              practising logic and building confidence with
              problem solving.
            </p>

            <h3>COMPLETED FOUNDATIONS</h3>

            <div className="lesson-grid">
              {[
                'Program structure & header files',
                'printf() and scanf()',
                'Variables & data types',
                'Operators & expressions',
                'if, else & switch',
                'for, while & do-while loops',
              ].map((lesson, index) => (
                <div className="lesson-item" key={lesson}>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <span>{lesson}</span>
                </div>
              ))}
            </div>

            <h3>CURRENTLY LEARNING</h3>
            <div className="lesson-grid">
              <div className="lesson-item">
                <b>07</b>
                <span>Functions — learning and practising</span>
              </div>
            </div>

            <h3>UP NEXT</h3>
            <p>Arrays, pointers, recursion and file handling.</p>

            <p className="detail-note">
              The examples below are practice programs prepared
              to demonstrate the concepts. They are illustrative
              examples, not claims that every program was
              previously submitted as original coursework.
            </p>

            <h3>PROGRAMMING SHOWCASE</h3>

            <div className="code-tabs">
              {cPrograms.map((program, index) => (
                <button
                  type="button"
                  key={program.title}
                  className={activeCode === index ? 'active' : ''}
                  onClick={() => setActiveCode(index)}
                >
                  {program.title}
                </button>
              ))}
            </div>

            <div className="code-example">
              <div className="code-example-top">
                <span>{cPrograms[activeCode].topic}</span>
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard?.writeText(
                      cPrograms[activeCode].code
                    )
                  }
                >
                  COPY CODE
                </button>
              </div>

              <pre>
                <code>{cPrograms[activeCode].code}</code>
              </pre>
            </div>

            <p className="detail-note">
              Written in C and suitable for compiling with GCC.
            </p>
          </>
        )}

        {/* GOOGLE CLOUD SKILLS */}
        {panel === 'google' && (
          <>
            <span className="section-label">
              CLOUD LEARNING / 03
            </span>

            <h2 id="detail-title">
              GOOGLE CLOUD<span> SKILLS.</span>
            </h2>

            <p className="detail-lead">
              Google Cloud Skills Boost is a learning platform
              where learners build practical cloud and AI skills
              through guided courses, hands-on labs and skill badges.
            </p>

            <div className="google-profile-card">
              <div>
                <b>PUBLIC PROFILE ID</b>
                <code>
                  9af592bb-3995-46f2-9d41-7fa5d9b19556
                </code>
              </div>

              <a
                href="https://www.skills.google/public_profiles/9af592bb-3995-46f2-9d41-7fa5d9b19556"
                target="_blank"
                rel="noreferrer"
              >
                VIEW VERIFIED PROFILE ↗
              </a>
            </div>

            <h3>LEARNING HIGHLIGHTS</h3>
            <p>
              Hands-on learning across Google Cloud fundamentals,
              IAM, APIs, speech, computer vision, Gemini and
              generative AI.
            </p>

            <h3>COMPLETED BADGES</h3>

            <div className="badge-grid">
              {googleBadges.map((badge, index) => (
                <div className="achievement-badge" key={badge}>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <span>{badge}</span>
                </div>
              ))}
            </div>

            <p className="detail-note">
              Open the public profile above to verify the current
              badge list and completion status.
            </p>
          </>
        )}
      </section>
    </div>
  );
}


function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState(null);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setActivePanel(null);
      }
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
  
  
   <div className="portfolio">
      <BackgroundEffects />
      <WaveCursor />

      {/* HEADER */}
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">{'{K}'}</span>
          <span>Riyan<span className="brand-green">.dev</span></span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navigation.map(([icon, label, href]) => (
            <a
              href={href}
              key={label}
              className={label === 'home' ? 'nav-active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              <span>{icon}</span> {label}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <span className="online-status">
            <i /> ONLINE
          </span>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* HERO */}
      <main id="home" className="hero">

        <section className="hero-content">
          <div className="eyebrow">
            <i /> FIRST YEAR CSE STUDENT
          </div>

             <h1>
              I BUILD{" "}
             <span className="hero-green">DIGITAL</span>{" "}
              EXPERIENCES <span className="hero-code">&lt;/&gt;</span>
             </h1>

          <div className="hero-tagline">
            <i />
            BUILDING THE FUTURE, ONE LINE OF CODE AT A TIME.
          </div>

          <p className="hero-description">
            Hi, I'm <strong>Riyan Qureshi</strong> — a Computer Science
            student exploring technology, creating projects and turning
            ideas into digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">
              EXPLORE MY WORK ↗
            </a>
            <a href="#about" className="button-outline">
              DISCOVER MY STORY
            </a>
          </div>

          <div className="hero-scroll">
            <span><b>01 /</b> INTRODUCTION</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <section className="hero-visual">
          <div className="floating-note">
            <span>ϟ</span>
            <div>
              <b>CREATIVE MIND</b>
              <small>Always exploring.</small>
            </div>
          </div>

          <Laptop />

          <div className="developer-position">
            <DeveloperCard />
          </div>

          <div className="floating-status">
            <span>◇</span>
            <div>
              <b>STATUS</b>
              <small>Learning & building.</small>
            </div>
          </div>

          <span className="floating-code">&lt;/&gt;</span>
        </section>
      </main>

      {/* ABOUT */}
      <section id="about" className="features">
        <article className="feature">
          <span className="feature-icon">ϟ</span>
          <div>
            <h3>CURIOUS MIND</h3>
            <p>Always learning and exploring new technologies.</p>
          </div>
        </article>

        <article className="feature">
          <span className="feature-icon">◇</span>
          <div>
            <h3>CREATIVE THINKING</h3>
            <p>Finding interesting ways to approach problems.</p>
          </div>
        </article>

        <article className="feature">
          <span className="feature-icon">⌘</span>
          <div>
            <h3>BUILD & EXPLORE</h3>
            <p>Turning concepts into practical projects.</p>
          </div>
        </article>

        <article className="feature">
          <span className="feature-icon">◎</span>
          <div>
            <h3>GROWING EVERY DAY</h3>
            <p>Building a strong foundation in computer science.</p>
          </div>
        </article>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills-section">
        <div className="skills-heading">
          <span className="section-label">01 / TECHNOLOGY</span>
          <h2>TOOLS I'M <em>EXPLORING.</em></h2>
        </div>

        <p className="skills-description">
          My learning journey in technology and development.
        </p>

        <div className="skills-list">
          {skills.map(([icon, name]) => (
           <button type="button" className="skill-chip" key={name} onClick={() => { if (name === 'C Programming') setActivePanel('c'); if (name === 'Google Skills') setActivePanel('google'); }} aria-label={name === 'C Programming' || name === 'Google Skills' ? `Open ${name} details` : name}>
              <span>{icon}</span>
              <span>{name}</span>
         </button>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects-section">
        <div className="projects-heading">
          <div>
            <span className="section-label">02 / SELECTED WORK</span>
            <h2>PROJECTS THAT <em>SPEAK.</em></h2>
            <p>Some of the things I'm building and learning through.</p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <button type="button" className="project-card" key={project.number} onClick={() => setActivePanel(project.name === 'MessMeter' ? 'messmeter' : 'c')} aria-label={`View ${project.name} details`}>
                <div className="project-top">
                  <span><b>{project.number}</b>　{project.category}</span>
                  <span className="project-status"><i />{project.status}</span>
                </div>

                <div className="project-body">
                  <span className="project-symbol">{project.icon}</span>
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-tech">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                  <span className="project-arrow">↗</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div>
          <span className="section-label">03 / GET IN TOUCH</span>
          <h2>LET'S BUILD SOMETHING <em>TOGETHER.</em></h2>
        </div>

        <p>Have an idea, a project or just want to connect?</p>

        <div className="contact-actions">
          <a href="mailto:qureshiriyan595@gmail.com" className="button-primary">SAY HELLO ↗</a>
          <a href="https://www.linkedin.com/in/riyan-qureshi-9292b539b/" className="button-outline linkedin-button" target="_blank" rel="noreferrer">LINKEDIN PROFILE ↗</a>
        </div>
      </section>

      <DetailModal panel={activePanel} onClose={() => setActivePanel(null)} />

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          Riyan<span className="brand-green">.dev</span>
        </a>
        <span>DESIGNED & BUILT WITH CURIOSITY © 2026</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
