import Link from "next/link";

type Section = { heading: string; paragraphs?: string[]; bullets?: string[] };

export function DocsPage({ title, description, label, sections }: {
  title: string; description: string; label: string; sections: Section[];
}) {
  const links = [
    ["/docs", "Overview"], ["/docs/quickstart", "Quickstart"],
    ["/docs/security", "Authentication & security"], ["/docs/payments", "Payment lifecycle"],
    ["/docs/webhooks", "Webhooks"],
  ];
  return (
    <main>
      <header className="site-header container">
        <Link className="wordmark" href="/"><span className="brand-symbol">K</span><span>KryptoPOS <em>Developers</em></span></Link>
        <nav className="main-nav" aria-label="Main navigation"><Link href="/docs">Documentation</Link><Link href="/docs/security">Security</Link><a href="mailto:developers@kryptopos.com">Support ↗</a></nav>
        <Link className="nav-cta" href="/">Portal home <span aria-hidden="true">↗</span></Link>
      </header>
      <section className="docs-hero container">
        <p className="eyebrow">{label}</p><h1>{title}<span>.</span></h1>
        <p>{description}</p>
        <div className="notice"><span className="notice-icon">i</span><p><strong>Important: API contract pending</strong><br />This guide documents intended integration principles, not a live endpoint specification. Confirmed URLs, schemas, supported assets and production behavior will be published only after they are verified against the KryptoPOS payment engine.</p></div>
      </section>
      <section className="container docs-content">
        <aside className="docs-sidebar"><span>DOCUMENTATION</span>{links.map(([href, text]) => <Link href={href} key={href}>{text}</Link>)}</aside>
        <article className="docs-main article-content">{sections.map((section) => <section className="article-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}</article>
      </section>
      <footer className="site-footer container"><Link className="wordmark footer-wordmark" href="/"><span className="brand-symbol">K</span><span>KryptoPOS <em>Developers</em></span></Link><span>Developer resources for KryptoPOS.</span><a href="mailto:developers@kryptopos.com">Developer support ↗</a><small>© {new Date().getFullYear()} KryptoPOS.</small></footer>
    </main>
  );
}
