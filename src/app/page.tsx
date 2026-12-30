import Link from "next/link";

const capabilities = [
  {
    number: "01",
    title: "One place to integrate",
    description: "A dedicated developer experience for connecting your own product to KryptoPOS payment capabilities.",
    href: "/docs",
    link: "Explore the guides",
  },
  {
    number: "02",
    title: "Credentials built securely",
    description: "The planned account system is designed around scoped credentials, one-time secret display and revocation.",
    href: "/docs/security",
    link: "Read the security approach",
  },
  {
    number: "03",
    title: "Events you can rely on",
    description: "Webhook documentation will cover signature verification, delivery retries and safe event processing.",
    href: "/docs/webhooks",
    link: "Understand webhooks",
  },
];

const steps = [
  ["01", "Create your developer account", "Registration and organization management are part of the upcoming account release."],
  ["02", "Connect with an API credential", "Issue a scoped key for your environment and keep the secret on your server."],
  ["03", "Build and verify your payment flow", "Use server-side payment status and signed events—not a browser redirect—to confirm outcomes."],
];

export default function Home() {
  return (
    <main>
      <header className="site-header container">
        <Link className="wordmark" href="/" aria-label="KryptoPOS Developers home">
          <span className="brand-symbol">K</span>
          <span>KryptoPOS <em>Developers</em></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/docs">Documentation</Link>
          <Link href="/docs/security">Security</Link>
          <a href="mailto:developers@kryptopos.com">Support <span aria-hidden="true">↗</span></a>
        </nav>
        <Link className="nav-cta" href="/docs">Read the docs <span aria-hidden="true">↗</span></Link>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="status-pill"><span className="status-dot" /> Developer platform</div>
          <p className="eyebrow">THE PAYMENT INFRASTRUCTURE FOR YOUR PRODUCT</p>
          <h1>Build payments<br />into <span>what’s next.</span></h1>
          <p className="hero-description">
            Bring KryptoPOS payment capabilities into your website or application.
            Find the integration guides, security practices and developer resources in one place.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/docs">Explore documentation <span aria-hidden="true">↗</span></Link>
            <a className="button button-quiet" href="mailto:developers@kryptopos.com">Talk to the team</a>
          </div>
          <div className="hero-note"><span className="note-line" /> Independent developer portal · API integration resources</div>
        </div>
        <div className="hero-visual" aria-label="Illustration of an application connecting to payment infrastructure">
          <div className="visual-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="visual-card visual-card-top"><span className="mini-dot" /> YOUR APPLICATION <b>CONNECTED</b></div>
          <div className="core-card">
            <div className="core-mark">K</div>
            <strong>KryptoPOS</strong>
            <span>PAYMENT INFRASTRUCTURE</span>
            <div className="core-rule" />
            <div className="core-bars"><i /><i /><i /><i /><i /></div>
          </div>
          <div className="visual-card visual-card-bottom"><span className="signal-icon">↗</span><span>API integration layer</span><b>01</b></div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <span>BUILT FOR DEVELOPERS</span><i /><span>SERVER-SIDE FIRST</span><i /><span>SECURITY CONSCIOUS</span><i /><span>DOCUMENTATION LED</span>
        </div>
      </section>

      <section className="section container" id="capabilities">
        <div className="section-heading">
          <div><p className="eyebrow">THE TOOLKIT</p><h2>Everything starts<br />with a clear path.</h2></div>
          <p>From your first integration to production operations, the portal is being structured to make each step understandable and dependable.</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <div className="card-arrow" aria-hidden="true">↗</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link href={item.href}>{item.link} <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="steps-section">
        <div className="container steps-layout">
          <div><p className="eyebrow">THE JOURNEY</p><h2>From first request<br />to live integration.</h2><p className="steps-intro">A straightforward developer journey is the goal. Account and API functionality will be enabled only after the production API contract is confirmed.</p></div>
          <div className="steps-list">
            {steps.map(([number, title, description]) => (
              <div className="step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bottom-cta container">
        <div><p className="eyebrow">READY WHEN YOU ARE</p><h2>Start with the docs.</h2><p>Explore the current integration guidance and see what is being prepared for the developer platform.</p></div>
        <Link className="button button-primary" href="/docs">Open documentation <span aria-hidden="true">↗</span></Link>
      </section>

      <footer className="site-footer container">
        <Link className="wordmark footer-wordmark" href="/"><span className="brand-symbol">K</span><span>KryptoPOS <em>Developers</em></span></Link>
        <span>Developer resources for KryptoPOS.</span>
        <a href="mailto:developers@kryptopos.com">Developer support ↗</a>
        <small>© {new Date().getFullYear()} KryptoPOS. All rights reserved.</small>
      </footer>
    </main>
  );
}
