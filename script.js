:root {
  --bg: #06050a;
  --bg-2: #0b0914;
  --panel: rgba(16, 12, 28, 0.82);
  --ink: #f3f0ff;
  --muted: #9a94b2;
  --violet: #8b5cf6;
  --cyan: #22d3ee;
  --line: rgba(139, 92, 246, 0.22);
  --line-soft: rgba(255, 255, 255, 0.08);
  --font-display: 'Syne', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
  line-height: 1.6;
  overflow-x: hidden;
  position: relative;
}

.bg-glow {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  background:
    radial-gradient(circle at 15% 15%, rgba(139, 92, 246, 0.22), transparent 42%),
    radial-gradient(circle at 85% 20%, rgba(34, 211, 238, 0.16), transparent 40%),
    radial-gradient(circle at 50% 85%, rgba(124, 58, 237, 0.12), transparent 50%);
}

.grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.03;
  z-index: 999;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.mono, .eyebrow {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cyan);
}

.grad-text {
  background: linear-gradient(90deg, var(--violet), var(--cyan));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* NAV */
.nav {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 5vw;
  background: rgba(6, 5, 10, 0.86);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--ink);
}

.brand-logo {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.3rem;
  padding: 6px 12px;
  background: linear-gradient(135deg, var(--violet), var(--cyan));
  color: #04020a;
  border-radius: 4px;
  letter-spacing: -0.03em;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-text strong {
  font-family: var(--font-display);
  font-size: 0.82rem;
  letter-spacing: 0.08em;
}

.brand-text small {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-links a {
  color: var(--muted);
  text-decoration: none;
  font-size: 0.82rem;
  transition: 0.2s;
}

.nav-links a:hover { color: var(--ink); }

.nav-cta {
  padding: 9px 16px;
  border: 1px solid var(--cyan);
  border-radius: 4px;
  color: var(--cyan) !important;
  font-family: var(--font-mono);
  font-size: 0.72rem !important;
  letter-spacing: 0.08em;
}

.nav-cta:hover {
  background: linear-gradient(90deg, var(--violet), var(--cyan));
  color: #04020a !important;
}

.menu-btn {
  display: none;
  background: none;
  border: 1px solid var(--line);
  color: var(--ink);
  padding: 8px 12px;
  cursor: pointer;
}

/* HERO */
.hero {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 40px;
  padding: 8vh 5vw 6vh;
  max-width: 1350px;
  margin: 0 auto;
  align-items: center;
}

.hero h1 {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 5.8vw, 5.3rem);
  line-height: 0.96;
  letter-spacing: -0.03em;
  margin: 14px 0 20px;
}

.hero-copy {
  color: #c2bdd6;
  max-width: 560px;
  margin-bottom: 28px;
}

.hero-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}

.btn-primary, .btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 22px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  border-radius: 4px;
  transition: 0.25s;
  cursor: pointer;
}

.btn-primary {
  background: linear-gradient(90deg, var(--violet), var(--cyan));
  color: #04020a;
  font-weight: 600;
  border: none;
}

.btn-primary:hover { opacity: 0.9; }

.btn-ghost {
  border: 1px solid var(--line);
  color: var(--ink);
  background: rgba(255, 255, 255, 0.02);
}

.btn-ghost:hover {
  border-color: var(--cyan);
  color: var(--cyan);
}

.hero-pillars {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
  border-top: 1px solid var(--line);
  padding-top: 18px;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  color: var(--muted);
}

.hero-pillars span {
  color: var(--violet);
  margin-right: 6px;
}

/* DASHBOARD MOCK */
.dashboard-mock {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 18px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.55);
}

.dash-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line-soft);
}

.dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
.dot.red { background: #ff5f56; }
.dot.yellow { background: #ffbd2e; }
.dot.green { background: #27c93f; }

.dash-title {
  margin-left: 8px;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  color: var(--muted);
  letter-spacing: 0.1em;
}

.dash-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.dash-card {
  background: rgba(8, 6, 16, 0.85);
  border: 1px solid var(--line-soft);
  border-radius: 6px;
  padding: 14px;
}

.dash-card.span-2 { grid-column: span 2; }

.d-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--muted);
  letter-spacing: 0.12em;
  margin-bottom: 6px;
}

.d-val { font-family: var(--font-display); font-size: 1.45rem; display: block; }
.d-val.cyan { color: var(--cyan); }
.d-val.violet { color: var(--violet); }
.d-val.white { color: var(--ink); font-size: 1.1rem; }

.d-note { font-size: 0.75rem; color: var(--muted); }

.sparkline {
  height: 26px;
  margin-top: 10px;
  border-radius: 3px;
  background:
    linear-gradient(180deg, rgba(34, 211, 238, 0.35), transparent),
    repeating-linear-gradient(90deg, var(--cyan) 0 2px, transparent 2px 8px);
  opacity: 0.7;
}

/* ECOSYSTEM STRIP */
.ecosystem-strip {
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  padding: 22px 5vw;
  background: rgba(11, 9, 20, 0.65);
}

.strip-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  color: var(--cyan);
  letter-spacing: 0.14em;
  margin-bottom: 14px;
}

.logo-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

.logo-item {
  background: rgba(16, 12, 28, 0.7);
  border: 1px solid var(--line-soft);
  padding: 14px;
  border-radius: 6px;
}

.logo-item.highlight { border-color: var(--cyan); }

.logo-item strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1rem;
  color: var(--ink);
}

.logo-item span {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--muted);
  letter-spacing: 0.08em;
}

/* SECTIONS */
.section {
  padding: 9vh 5vw;
  max-width: 1350px;
  margin: 0 auto;
}

.section-head { margin-bottom: 40px; }

.section-head h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.2vw, 3.5rem);
  line-height: 1.02;
  margin: 10px 0 12px;
}

.section-head p {
  color: var(--muted);
  max-width: 600px;
}

/* SERVICES */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.service-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 26px;
  transition: 0.25s;
}

.service-card:hover {
  border-color: var(--cyan);
  transform: translateY(-3px);
}

.s-num {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--cyan);
}

.service-card h3 {
  font-family: var(--font-display);
  font-size: 1.15rem;
  margin: 10px 0;
}

.service-card p { color: var(--muted); font-size: 0.92rem; }

/* SUBJECT ZERO */
.subject-section {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 40px;
  border-top: 1px solid var(--line);
}

.subject-copy h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.4vw, 3.6rem);
  line-height: 1.02;
  margin: 10px 0 18px;
}

.subject-copy p {
  color: #c2bdd6;
  margin-bottom: 14px;
  max-width: 580px;
}

.subject-list {
  list-style: none;
  margin: 20px 0 26px;
  border-top: 1px solid var(--line);
  padding-top: 16px;
}

.subject-list li {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
  padding: 6px 0;
  letter-spacing: 0.04em;
}

.subject-list strong { color: var(--cyan); }

.subject-panel {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.panel-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-bottom: 1px solid var(--line-soft);
  padding-bottom: 12px;
}

.panel-row span {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  color: var(--muted);
  letter-spacing: 0.12em;
}

.panel-row strong {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--ink);
}

.panel-row strong.cyan { color: var(--cyan); }

/* ECOSYSTEM */
.eco-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

.eco-box {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 24px;
}

.eco-box h3 {
  font-family: var(--font-display);
  font-size: 1.15rem;
  margin: 10px 0 8px;
}

.eco-box p { color: var(--muted); font-size: 0.9rem; margin-bottom: 14px; }

.eco-box a {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--cyan);
  text-decoration: none;
  letter-spacing: 0.08em;
}

.pill {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  color: var(--violet);
  border: 1px solid var(--line);
  padding: 4px 10px;
  border-radius: 20px;
}

/* WORK */
.work-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}

.work-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 24px;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  color: var(--cyan);
  letter-spacing: 0.12em;
}

.work-card h3 {
  font-family: var(--font-display);
  font-size: 1.12rem;
  margin: 10px 0;
}

.work-card p { color: var(--muted); font-size: 0.9rem; margin-bottom: 16px; }

.work-meta {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  color: var(--violet);
  border-top: 1px solid var(--line-soft);
  padding-top: 10px;
}

/* ABOUT */
.about-section {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 40px;
  border-top: 1px solid var(--line);
}

.about-section h2 {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.8vw, 3rem);
  line-height: 1.03;
  margin-top: 10px;
}

.about-text p { color: #c2bdd6; margin-bottom: 14px; }

.about-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.about-facts span {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  color: var(--cyan);
  border: 1px solid var(--line);
  padding: 6px 10px;
  border-radius: 4px;
}

/* CONTACT */
.contact-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 44px;
  border-top: 1px solid var(--line);
}

.contact-left h2 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.3rem);
  line-height: 1.02;
  margin: 10px 0 14px;
}

.contact-left p { color: var(--muted); max-width: 420px; margin-bottom: 20px; }

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--cyan);
  letter-spacing: 0.08em;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.contact-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--muted);
  letter-spacing: 0.1em;
}

.contact-form input,
.contact-form select,
.contact-form textarea {
  background: var(--panel);
  border: 1px solid var(--line);
  color: var(--ink);
  padding: 12px 14px;
  border-radius: 4px;
  font-family: var(--font-body);
  font-size: 0.95rem;
}

.contact-form input:focus,
.contact-form select:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: var(--cyan);
}

/* FOOTER */
.footer {
  border-top: 1px solid var(--line);
  background: #040308;
  padding: 36px 5vw;
}

.footer-top {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 20px;
}

.footer-top p { color: var(--muted); font-size: 0.84rem; margin-top: 4px; }

.footer-links {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.footer-links a {
  color: var(--muted);
  text-decoration: none;
  font-size: 0.82rem;
}

.footer-links a:hover { color: var(--cyan); }

.footer-bottom {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  border-top: 1px solid var(--line-soft);
  padding-top: 16px;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  color: #66607c;
}

/* MOBILE */
@media (max-width: 900px) {
  .hero,
  .subject-section,
  .about-section,
  .contact-section {
    grid-template-columns: 1fr;
  }

  .menu-btn { display: block; }

  .nav-links {
    position: absolute;
    top: 72px;
    left: 5vw;
    right: 5vw;
    background: #0b0914;
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 18px;
    flex-direction: column;
    align-items: flex-start;
    display: none;
  }

  .nav-links.open { display: flex; }
}
