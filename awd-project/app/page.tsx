import Link from "next/link";

const capabilities = [
  ["01", "Discover opportunities", "Research keywords, understand search intent, estimate difficulty, and cluster topics."],
  ["02", "Fix what holds you back", "Review metadata, robots directives, sitemaps, schema, links, and technical SEO."],
  ["03", "Build better content", "Find content gaps, prepare briefs, optimize drafts, and get prioritized recommendations."],
  ["04", "Measure and share", "Organize rank tracking and monitoring, then create a print-ready SEO report."],
];

export default function Home() {
  return (
    <main className="landing">
      <section className="landing-hero">
        <div className="landing-kicker"><span /> YOUR SEARCH GROWTH WORKSPACE</div>
        <h1>Make every search<br /><span>opportunity count.</span></h1>
        <p>Research smarter, fix what matters, and create content built to rank — with your entire SEO workflow in one clear workspace.</p>
        <div className="hero-cta">
          <Link href="/register" className="btn primary lg">Get started free <span>→</span></Link>
          <Link href="/dashboard" className="btn landing-ghost lg">Explore the workspace</Link>
        </div>
        <div className="landing-proof"><span className="proof-avatars"><i>J</i><i>A</i><i>M</i></span><span>One workspace for your whole SEO workflow</span><span className="proof-divider">·</span><span>22 focused tools</span></div>
      </section>

      <section className="preview-wrap" aria-label="Rankwise workspace preview">
        <div className="preview-window">
          <div className="preview-sidebar"><div className="preview-brand"><i>✦</i> rank<span>wise</span></div><div className="preview-workspace"><i>N</i><span>Northstar Studio<small>Free workspace</small></span><b>⌄</b></div><small className="preview-label">WORKSPACE</small><div className="preview-nav selected"><i>▦</i> Overview</div><small className="preview-label">SEO TOOLS</small><div className="preview-nav"><i>⌕</i> Research</div><div className="preview-nav"><i>☷</i> Site audit</div><div className="preview-nav"><i>↗</i> Growth</div><div className="preview-nav"><i>▤</i> Content</div><div className="preview-nav"><i>▣</i> Reports</div></div>
          <div className="preview-main"><div className="preview-top"><span>Workspace　/　<strong>Overview</strong></span><i>JS</i></div><div className="preview-body"><small>ORGANIC GROWTH OVERVIEW</small><h2>Your search performance</h2><p>A clearer view of your organic growth.</p><div className="preview-stats"><div><small>Organic traffic</small><strong>24,891 <i>↗ 12.8%</i></strong><div className="preview-spark spark-one" /></div><div><small>Tracked keywords</small><strong>1,284 <i>↗ 8.4%</i></strong><div className="preview-spark spark-two" /></div><div><small>Site health</small><strong>86 <em>/ 100</em></strong><div className="preview-health"><i /></div></div></div><div className="preview-lower"><div className="preview-chart"><strong>Organic performance</strong><small>Illustrative workspace preview</small><div className="preview-chart-lines"><i /><i /><i /><i /></div><svg viewBox="0 0 500 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 95 C35 82 44 87 76 72 S115 82 145 63 S180 71 216 55 S254 67 286 42 S324 57 355 37 S399 49 430 25 S470 32 500 10" /></svg></div><div className="preview-actions"><strong>Quick actions</strong><p>⌕　 Research a keyword　 →</p><p>☷　 Run a site audit　 →</p><p>✦　 Optimize content　 →</p></div></div></div></div>
        </div>
        <div className="preview-caption"><span><i /> A calm command center for organic growth</span><span>Illustrative sample workspace</span></div>
      </section>

      <section className="landing-capabilities">
        <div className="capabilities-heading"><div><div className="landing-kicker">FROM RESEARCH TO RESULTS</div><h2>Your SEO toolkit,<br />working together.</h2></div><p>Skip the scattered spreadsheets. Get the tools to plan, improve, and track your organic search work in one place.</p></div>
        <div className="capability-grid">{capabilities.map(([number, title, description]) => <article className="capability-card" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p><i>↗</i></article>)}</div>
      </section>
      <section className="landing-bottom"><div><div className="landing-kicker">START WITH A CLEAR NEXT STEP</div><h2>Better SEO starts with<br />better decisions.</h2><p>Open your workspace and turn your next search opportunity into a plan.</p></div><Link href="/register" className="btn primary lg">Create your workspace <span>→</span></Link></section>
      <footer className="landing-footer"><Link href="/" className="brand"><span className="dot" />Rankwise</Link><span>SEO intelligence, made actionable.</span><span>© 2026 Rankwise</span></footer>
    </main>
  );
}
