import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Explore KryptoPOS developer guides, integration concepts and security practices.",
};

const guides = [
  { label: "GETTING STARTED", title: "Quickstart", description: "Understand the intended integration flow and what you need before connecting an application.", href: "/docs/quickstart", number: "01" },
  { label: "AUTHENTICATION", title: "API security", description: "Learn the planned credential model and the rules for protecting server-side secrets.", href: "/docs/security", number: "02" },
  { label: "PAYMENTS", title: "Payment lifecycle", description: "See the payment lifecycle concepts an integration must handle safely.", href: "/docs/payments", number: "03" },
  { label: "EVENTS", title: "Webhooks", description: "Prepare for signed event delivery, retries and idempotent processing.", href: "/docs/webhooks", number: "04" },
];

export default function DocsPage() {
  return (
    <main>
      <header className="site-header container">
        <Link className="wordmark" href="/"><span className="brand-symbol">K</span><span>KryptoPOS <em>Developers</em></span></Link>
        <nav className="main-nav" aria-label="Main navigation"><Link href="/docs">Documentation</Link><Link href="/docs/security">Security</Link><a href="mailto:developers@kryptopos.com">Support ↗</a></nav>
        <Link className="nav-cta" href="/">Portal home <span aria-hidden="true">↗</span></Link>
      </header>
      <section className="docs-hero container">
        <p className="eyebrow">DEVELOPER RESOURCE CENTER</p>
        <h1>Documentation<span>.</span></h1>
        <p>Guidance for integrating KryptoPOS into your product. The pages below describe the integration model and security expectations while the live API contract is being finalized.</p>
        <div className="notice"><span className="notice-icon">i</span><p><strong>Foundation documentation</strong><br />Production endpoints, request schemas and supported assets are intentionally not published yet. They must match the verified KryptoPOS payment engine before developers rely on them.</p></div>
      </section>
      <section className="container docs-content">
        <div className="docs-sidebar"><span>DOCUMENTATION</span><Link className="active" href="/docs">Overview</Link><Link href="/docs/quickstart">Quickstart</Link><Link href="/docs/security">Authentication & security</Link><Link href="/docs/payments">Payment lifecycle</Link><Link href="/docs/webhooks">Webhooks</Link></div>
        <div className="docs-main"><p className="eyebrow">GUIDES</p><h2>Choose your starting point</h2><div className="guide-list">{guides.map((guide) => <Link className="guide-row" href={guide.href} key={guide.number}><span className="guide-number">{guide.number}</span><div><small>{guide.label}</small><h3>{guide.title}</h3><p>{guide.description}</p></div><span className="guide-arrow">↗</span></Link>)}</div></div>
      </section>
      <footer className="site-footer container"><Link className="wordmark footer-wordmark" href="/"><span className="brand-symbol">K</span><span>KryptoPOS <em>Developers</em></span></Link><span>Developer resources for KryptoPOS.</span><a href="mailto:developers@kryptopos.com">Developer support ↗</a><small>© {new Date().getFullYear()} KryptoPOS.</small></footer>
    </main>
  );
}
