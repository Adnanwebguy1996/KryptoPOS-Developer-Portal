const features = [
  { tag: "01 / ACCESS", title: "Developer accounts", text: "A dedicated space for developers to register, manage their profile and access integration resources." },
  { tag: "02 / CREDENTIALS", title: "API key management", text: "The planned credential workflow will support secure key creation, one-time display, rotation and revocation." },
  { tag: "03 / INTEGRATION", title: "Clear API documentation", text: "Explore payment flows, request and response examples, webhook events and practical integration guides." },
];

export default function Home() {
  return <main className="shell">
    <header className="nav"><a className="brand" href="/">Krypto<span>POS</span> <span style={{color:"#9aa7b7",fontWeight:400}}>Developers</span></a><nav className="navlinks"><a href="#features">Platform</a><a href="/docs">API docs</a><a href="mailto:developers@kryptopos.com">Support</a></nav></header>
    <section className="hero"><div className="eyebrow"><span>●</span> Developer platform foundation</div><h1>Payments that fit<br/>your product.</h1><p>Build crypto payment experiences into your website or application with KryptoPOS. This is the independent home for developer access, integration guides and API tooling.</p><div className="actions"><a className="btn primary" href="/docs">Explore API docs ↗</a><a className="btn secondary" href="mailto:developers@kryptopos.com">Contact developer support</a></div></section>
    <section id="features"><p className="sectionhead">The developer experience</p><div className="grid">{features.map(f=><article className="tile" key={f.tag}><small>{f.tag}</small><h2>{f.title}</h2><p>{f.text}</p></article>)}</div></section>
    <footer className="footer"><span>© {new Date().getFullYear()} KryptoPOS. Developer platform.</span><span>Independent developer portal</span></footer>
  </main>;
}
