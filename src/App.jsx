
import { useEffect, useRef, useState } from 'react';
import './App.css';

const skills = [
  ['C', 'C Programming'],
  ['</>', 'HTML & CSS'],
  ['JS', 'JavaScript'],
  ['⚛', 'React'],
  ['🔥', 'Firebase'],
  ['◉', 'Git & GitHub'],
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
    link: 'https://cerulean-platypus-fb2d55.netlify.app',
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
  }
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
function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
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
           <div className="skill-chip" key={name}>
              <span>{icon}</span>
              <span>{name}</span>
         </div>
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
              <article className="project-card" key={project.number}>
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
                 {project.link && (
                <a
                   href={project.link}
                   className="project-arrow"
                   target="_blank"
                   rel="noopener noreferrer"
                   aria-label={`Open ${project.name}`}
                >
                 ↗
               </a>
)}
                </div>
              </article>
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

        <a href="mailto:qureshiriyan595@gmail.com" className="button-primary">
          SAY HELLO ↗
        </a>
      </section>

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
