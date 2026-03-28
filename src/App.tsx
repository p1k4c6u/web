import './App.css'

const features = [
  {
    title: 'Composable flows',
    body: 'Wire sections, data, and interactions without fighting the layout. The demo stays readable on every breakpoint.',
  },
  {
    title: 'Ship-ready build',
    body: 'Vite bundles fast; `npm run build` emits static assets you can drop on any CDN or static host.',
  },
  {
    title: 'Accessible by default',
    body: 'Semantic landmarks, visible focus, and copy that works with screen readers — not an afterthought.',
  },
] as const

const metrics = [
  { value: '48ms', label: 'Median interaction' },
  { value: '99.2%', label: 'Lighthouse perf*' },
  { value: '0', label: 'Runtime deps added' },
] as const

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg viewBox="0 0 400 320" className="hero-svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(201,168,124,0.35)" />
            <stop offset="55%" stopColor="rgba(201,168,124,0.05)" />
            <stop offset="100%" stopColor="rgba(232,220,198,0.08)" />
          </linearGradient>
          <filter id="blur">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>
        <ellipse cx="200" cy="160" rx="180" ry="140" fill="url(#g1)" filter="url(#blur)" />
        <g className="hero-lines" fill="none" stroke="rgba(201,168,124,0.45)" strokeWidth="1.2">
          <path d="M40 240 Q200 80 360 200" />
          <path d="M60 100 Q200 220 340 120" opacity="0.6" />
          <path d="M100 280 Q220 40 320 260" opacity="0.35" />
        </g>
        <circle cx="200" cy="150" r="6" fill="var(--accent)" className="hero-pulse" />
      </svg>
    </div>
  )
}

function App() {
  return (
    <div className="page">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />

      <header className="site-header">
        <div className="site-header__inner">
          <span className="mark">Atelier</span>
          <nav className="nav" aria-label="Primary">
            <a href="#features">Product</a>
            <a href="#showcase">Showcase</a>
            <a href="#cta">Contact</a>
          </nav>
          <a className="btn btn--ghost btn--sm" href="#cta">
            Book a walkthrough
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="hero__grid">
            <div className="hero__copy">
              <p className="eyebrow reveal" style={{ animationDelay: '0.05s' }}>
                Website demo
              </p>
              <h1 className="hero__title reveal" style={{ animationDelay: '0.12s' }}>
                A calm surface for a loud product story.
              </h1>
              <p className="hero__lede reveal" style={{ animationDelay: '0.2s' }}>
                This repository is configured as a single-page marketing demo: fast dev
                server, production build, and hosting-friendly asset paths — so you can
                focus on narrative and polish.
              </p>
              <div className="hero__actions reveal" style={{ animationDelay: '0.28s' }}>
                <a className="btn btn--primary" href="#cta">
                  Start the tour
                </a>
                <a className="btn btn--ghost" href="#features">
                  See what&apos;s inside
                </a>
              </div>
            </div>
            <div className="hero__art reveal" style={{ animationDelay: '0.22s' }}>
              <HeroVisual />
            </div>
          </div>
        </section>

        <section className="strip" aria-label="Highlights">
          <div className="strip__inner">
            {metrics.map((m) => (
              <div key={m.label} className="strip__item">
                <span className="strip__value">{m.value}</span>
                <span className="strip__label">{m.label}</span>
              </div>
            ))}
          </div>
          <p className="strip__note">*Illustrative figures for this demo layout.</p>
        </section>

        <section className="features" id="features" aria-labelledby="features-heading">
          <div className="section-head">
            <h2 id="features-heading">Built for the handoff</h2>
            <p>
              Designers get atmosphere; engineers get a predictable stack. Everything
              here is plain React and CSS — no theme runtime, no surprise globals.
            </p>
          </div>
          <ul className="feature-grid">
            {features.map((f) => (
              <li key={f.title} className="feature-card">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="showcase" id="showcase" aria-labelledby="showcase-heading">
          <div className="showcase__panel">
            <div className="showcase__copy">
              <h2 id="showcase-heading">Room to breathe</h2>
              <p>
                Negative space, restrained motion, and one accent color keep the story
                legible. Swap the name, metrics, and body copy — the structure stays.
              </p>
              <ul className="showcase__list">
                <li>Editorial serif pairing (Fraunces + Newsreader)</li>
                <li>Film grain overlay and soft mesh glow</li>
                <li>Relative Vite base for static hosts</li>
              </ul>
            </div>
            <div className="showcase__mock" aria-hidden="true">
              <div className="mock-window">
                <div className="mock-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="mock-body">
                  <div className="mock-bar" />
                  <div className="mock-bar mock-bar--short" />
                  <div className="mock-cards">
                    <div />
                    <div />
                    <div />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta" id="cta" aria-labelledby="cta-heading">
          <div className="cta__inner">
            <h2 id="cta-heading">Ready when you are</h2>
            <p>
              Run <code>npm run dev</code> locally, or <code>npm run build</code> then{' '}
              <code>npm run preview</code> to verify the production bundle.
            </p>
            <a className="btn btn--primary btn--lg" href="#main">
              Back to top
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          <strong>Atelier</strong> — demo page · {new Date().getFullYear()}
        </p>
        <p className="site-footer__meta">Vite + React + TypeScript</p>
      </footer>
    </div>
  )
}

export default App
