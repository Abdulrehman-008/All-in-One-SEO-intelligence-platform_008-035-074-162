"use client";

import { useMemo, useState } from "react";
import { useSavedState } from "@/hooks/useSavedState";
import DataTable from "@/components/DataTable";

type Tool = {
  id: number;
  name: string;
  group: string;
  description: string;
  input: string;
  hint: string;
};

const tools: Tool[] = [
  { id: 1, name: "Keyword research", group: "Research", description: "Find focused keyword opportunities and related searches.", input: "A topic or seed keyword", hint: "e.g. sustainable running shoes" },
  { id: 2, name: "Keyword difficulty", group: "Research", description: "Estimate how competitive a keyword may be to rank for.", input: "Target keyword", hint: "e.g. best running shoes" },
  { id: 3, name: "Search intent", group: "Research", description: "Classify the likely intent behind a search query.", input: "Search query", hint: "e.g. how to choose running shoes" },
  { id: 4, name: "Meta analysis", group: "Site audit", description: "Review title tags and descriptions for length and clarity.", input: "Page URL", hint: "https://example.com/page" },
  { id: 5, name: "Robots.txt analysis", group: "Site audit", description: "Check robots.txt directives for common crawl blockers.", input: "Paste robots.txt contents", hint: "User-agent: *\nDisallow: /admin/" },
  { id: 6, name: "Sitemap analysis", group: "Site audit", description: "Inspect sitemap entries, URLs, and common formatting issues.", input: "Paste sitemap XML or sitemap URL", hint: "https://example.com/sitemap.xml" },
  { id: 7, name: "On-page SEO audit", group: "Site audit", description: "Audit page copy, headings, links, and basic metadata.", input: "Paste page text or HTML", hint: "Paste the page content you want to review…" },
  { id: 8, name: "Schema analysis", group: "Site audit", description: "Review structured data for common schema.org patterns.", input: "Paste JSON-LD or schema markup", hint: "{\"@context\":\"https://schema.org\", ...}" },
  { id: 9, name: "Broken links", group: "Site audit", description: "Find and validate links in pasted page content.", input: "Paste page HTML or a list of URLs", hint: "https://example.com/page-a\nhttps://example.com/page-b" },
  { id: 10, name: "Internal linking", group: "Site audit", description: "Review internal-link coverage and anchor text in page content.", input: "Paste page text or HTML", hint: "Paste content that includes internal links…" },
  { id: 11, name: "Keyword clustering", group: "Research", description: "Group related keywords into topic clusters.", input: "Keywords (one per line)", hint: "running shoes for beginners\nbest beginner running shoes" },
  { id: 12, name: "SERP analysis", group: "Research", description: "Frame a search-results review and identify what to compare.", input: "Target keyword", hint: "e.g. best running shoes" },
  { id: 13, name: "Technical SEO audit", group: "Site audit", description: "Run a practical checklist against the technical details you provide.", input: "Page URL", hint: "https://example.com" },
  { id: 14, name: "Competitor analysis", group: "Growth", description: "Compare your positioning with a competitor's public pages.", input: "Your domain and competitor domain", hint: "example.com, competitor.com" },
  { id: 15, name: "Content gap", group: "Growth", description: "Compare two topic or keyword lists to surface missing coverage.", input: "Your topics, then competitor topics", hint: "Your topics:\n...\nCompetitor topics:\n..." },
  { id: 16, name: "Backlink gap", group: "Growth", description: "Organize referring-domain opportunities for a competitor comparison.", input: "Your domain and competitor domains", hint: "example.com, competitor-a.com, competitor-b.com" },
  { id: 17, name: "SEO content brief", group: "Content", description: "Create a structured brief from a topic and audience.", input: "Topic and target audience", hint: "Topic: beginner trail running\nAudience: first-time trail runners" },
  { id: 18, name: "Content optimization", group: "Content", description: "Review a draft for topical focus, readability, and on-page basics.", input: "Paste draft and target keyword", hint: "Target keyword: …\n\nPaste your draft…" },
  { id: 19, name: "Ranking tracking", group: "Growth", description: "Set up a local keyword tracking list for a domain.", input: "Domain and keywords to track", hint: "example.com\nkeyword one\nkeyword two" },
  { id: 20, name: "SEO monitoring", group: "Growth", description: "Create a monitoring checklist for important site signals.", input: "Domain or page URL", hint: "https://example.com" },
  { id: 21, name: "AI recommendations", group: "Content", description: "Generate a prioritized action list from your page or goal.", input: "Page, goal, or SEO challenge", hint: "Improve organic traffic to my product pages" },
  { id: 22, name: "PDF SEO reports", group: "Reports", description: "Prepare a printable report from your current workspace.", input: "Report title or domain", hint: "Monthly SEO performance — example.com" },
];

const groups = ["Research", "Site audit", "Growth", "Content", "Reports"];
const keywordTools = new Set([1, 2, 3, 11, 12]);
const siteTools = new Set([4, 5, 6, 7, 8, 9, 10, 13]);

type Finding = { title: string; detail: string; status: "Good" | "Review" | "Opportunity" };
type Analysis = { heading: string; summary: string; findings: Finding[]; score: number };

function makeAnalysis(tool: Tool, rawInput: string): Analysis {
  const value = rawInput.trim();
  const words = value.split(/\s+/).filter(Boolean);
  const lines = value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const urlCount = (value.match(/https?:\/\/[^\s"'<>]+/gi) || []).length;
  const score = Math.max(42, Math.min(98, 68 + Math.min(words.length, 20) - (value.length < 20 ? 10 : 0)));
  const host = (() => {
    try { return new URL(value.includes("://") ? value : `https://${value}`).hostname; } catch { return "your target"; }
  })();

  if (tool.id === 1 || tool.id === 11) {
    const seeds = lines.length > 1 ? lines : [value || "your topic"];
    const clusters = seeds.slice(0, 6).map((seed, index) => ({
      title: index === 0 ? `Core topic: ${seed}` : `Related topic: ${seed}`,
      detail: `Review search demand, SERP overlap, and audience fit before prioritizing "${seed}".`,
      status: index === 0 ? "Opportunity" as const : "Review" as const,
    }));
    return { heading: tool.id === 1 ? "Keyword opportunities" : "Suggested topic clusters", summary: `${clusters.length} seed${clusters.length === 1 ? "" : "s"} organized for ${value || "your topic"}. Search volume and difficulty are not connected to a live data provider.`, findings: clusters, score };
  }
  if (tool.id === 2 || tool.id === 3 || tool.id === 12) {
    if (tool.id === 3) {
      const intent = /\b(buy|price|order|coupon|discount|near me|book|hire|purchase)\b/i.test(value)
        ? "Transactional"
        : /\b(best|top|review|vs\.?|versus|compare|alternative|alternatives)\b/i.test(value)
          ? "Commercial investigation"
          : /\b(login|sign in|official site|website|brand)\b/i.test(value)
            ? "Navigational"
            : "Informational";
      return { heading: "Search intent classification", summary: `Likely intent for "${value || "your query"}": ${intent}. This is a local language-based estimate; verify against the live search results page.`, findings: [
        { title: "Primary intent", detail: `${intent} — inferred from the words and modifiers in the query.`, status: "Opportunity" },
        { title: "Recommended page format", detail: intent === "Transactional" ? "Use a clear product, service, or booking page with pricing and a focused conversion path." : intent === "Commercial investigation" ? "Create a comparison, review, or best-of page with useful evaluation criteria." : intent === "Navigational" ? "Make the brand's official destination easy to find and clearly labeled." : "Answer the question directly with a well-structured guide and trustworthy sources.", status: "Good" },
        { title: "Validate the result", detail: "Review current top-ranking pages to confirm the dominant intent and content format.", status: "Review" },
      ], score };
    }
    if (tool.id === 2) {
      const difficulty = /\b(near me|cheap|for beginners|how to|best .{1,20} for)\b/i.test(value) || words.length >= 5
        ? "Lower competition signal"
        : words.length <= 2
          ? "Higher competition signal"
          : "Moderate competition signal";
      return { heading: "Keyword difficulty estimate", summary: `${difficulty} for "${value || "your keyword"}". This heuristic uses query wording only; actual difficulty requires live SERP and backlink data.`, findings: [
        { title: "Competition signal", detail: `${difficulty} based on query length and specific modifiers, not measured ranking data.`, status: "Review" },
        { title: "Validate the SERP", detail: "Compare ranking-page authority, topical relevance, and the strength of referring domains.", status: "Opportunity" },
        { title: "Next step", detail: "Target a more specific phrase when your site has limited topical authority, then build supporting content.", status: "Good" },
      ], score: words.length <= 2 ? 44 : words.length >= 5 ? 79 : 62 };
    }
    const details = ["Compare the top results' page types, headings, freshness, and SERP features.", "Note the topics and questions repeated across competing results.", "Use a live search provider to populate actual rankings and features."];
    return { heading: "SERP review checklist", summary: `Review for "${value || "your query"}". This workspace does not fetch live search results, volume, or ranking data.`, findings: details.map((detail, i) => ({ title: ["Result formats", "Content patterns", "Live data"][i], detail, status: i === 1 ? "Opportunity" : "Review" })), score };
  }
  if (tool.id === 5) {
    const hasDisallowAll = /disallow:\s*\/\s*(?:\r?\n|$)/i.test(value);
    const hasSitemap = /sitemap:\s*https?:\/\//i.test(value);
    return { heading: "Robots.txt checks", summary: `${lines.length} non-empty directive${lines.length === 1 ? "" : "s"} checked.`, findings: [
      { title: "Global crawl block", detail: hasDisallowAll ? "A Disallow: / directive may block all crawling for the matched user-agent. Confirm it is intentional." : "No global Disallow: / directive found in the supplied text.", status: hasDisallowAll ? "Review" : "Good" },
      { title: "Sitemap reference", detail: hasSitemap ? "A sitemap directive is present." : "Consider adding a Sitemap: directive with your canonical sitemap URL.", status: hasSitemap ? "Good" : "Opportunity" },
      { title: "Scope", detail: "Check each User-agent group and ensure important public pages are crawlable.", status: "Review" },
    ], score: hasDisallowAll ? 48 : 86 };
  }
  if (tool.id === 6) {
    const entries = (value.match(/<loc>[\s\S]*?<\/loc>/gi) || []);
    return { heading: "Sitemap checks", summary: `${entries.length} <loc> entr${entries.length === 1 ? "y" : "ies"} detected in the supplied content.`, findings: [
      { title: "URL entries", detail: entries.length ? `Found ${entries.length} URL entr${entries.length === 1 ? "y" : "ies"} to review.` : "No XML <loc> entries detected. Paste sitemap XML to inspect its URL list.", status: entries.length ? "Good" : "Review" },
      { title: "Canonical URLs", detail: "Check that every submitted URL returns successfully and points to its canonical version.", status: "Review" },
      { title: "Freshness", detail: "Remove redirected, noindex, and non-canonical URLs from the sitemap.", status: "Opportunity" },
    ], score: entries.length ? 82 : 50 };
  }
  if (tool.id === 8) {
    const hasContext = /"@context"\s*:/i.test(value);
    const hasType = /"@type"\s*:/i.test(value);
    return { heading: "Structured data checks", summary: `Basic markup checks for ${hasType ? "the supplied schema" : "the provided input"}; this is not a full schema validator.`, findings: [
      { title: "@context", detail: hasContext ? "A schema context property is present." : "Add a valid @context property, usually https://schema.org.", status: hasContext ? "Good" : "Review" },
      { title: "@type", detail: hasType ? "A schema type is present. Verify it matches the visible page content." : "No @type property detected in the supplied markup.", status: hasType ? "Good" : "Review" },
      { title: "Rich result eligibility", detail: "Validate required properties with Google's Rich Results Test before deployment.", status: "Opportunity" },
    ], score: hasContext && hasType ? 85 : 55 };
  }
  if (tool.id === 9) {
    return { heading: "Link review", summary: `${urlCount} URL${urlCount === 1 ? "" : "s"} found in the pasted input. Link availability cannot be verified without a crawl provider.`, findings: [
      { title: "URLs found", detail: urlCount ? `Review the ${urlCount} extracted URL${urlCount === 1 ? "" : "s"} for redirects, 4xx responses, and canonical destinations.` : "No full URLs found. Paste HTML or a list of links to inspect.", status: urlCount ? "Review" : "Opportunity" },
      { title: "Validate responses", detail: "Check each link's HTTP response code and redirect chain with a crawler or server-side integration.", status: "Review" },
      { title: "Link context", detail: "Make sure link text is descriptive and the destination is relevant.", status: "Good" },
    ], score: urlCount ? 72 : 48 };
  }
  if (tool.id === 14 || tool.id === 15 || tool.id === 16 || tool.id === 19) {
    const entries = lines.length || words.length;
    return { heading: tool.id === 14 ? "Competitor comparison plan" : tool.id === 15 ? "Content gap review" : tool.id === 16 ? "Backlink gap review" : "Tracking list ready", summary: `${entries} input line${entries === 1 ? "" : "s"} captured. Competitive, backlink, or ranking data requires a connected provider.`, findings: [
      { title: "Normalize targets", detail: "Use consistent domain formats and select the same market, device, and language for comparisons.", status: "Review" },
      { title: tool.id === 15 ? "Find missing coverage" : tool.id === 16 ? "Compare referring domains" : tool.id === 19 ? "Choose a baseline" : "Compare visibility", detail: tool.id === 15 ? "Compare keyword and topic coverage, then prioritize gaps that fit your audience." : tool.id === 16 ? "Look for relevant domains linking to competitors but not to your site." : tool.id === 19 ? "Record a starting position and review the same keywords on a regular schedule." : "Compare landing pages, topic depth, search intent, and visible SERP features.", status: "Opportunity" },
      { title: "Prioritize actions", detail: "Rank opportunities by relevance, effort, and likely business impact.", status: "Good" },
    ], score: Math.min(90, 60 + entries * 4) };
  }
  if (tool.id === 17) {
    const topic = lines[0] || value || "Your topic";
    return { heading: "SEO content brief", summary: `A starter outline for ${topic}. Confirm intent and competitor coverage before writing.`, findings: [
      { title: "Audience and intent", detail: lines[1] ? `Audience: ${lines[1]}. Define the reader's problem and desired next step.` : "Specify the audience and whether they want to learn, compare, or take action.", status: "Review" },
      { title: "Suggested outline", detail: `H1: ${topic}\nH2: What readers need to know\nH2: Key considerations and examples\nH2: Common questions\nH2: Recommended next steps`, status: "Opportunity" },
      { title: "Editorial checklist", detail: "Add first-hand expertise, cite reliable sources, answer related questions, and include a clear call to action.", status: "Good" },
    ], score };
  }
  if (tool.id === 22) {
    return { heading: "Print-ready SEO report", summary: `${value || "SEO workspace"} report prepared. Use the button below to open your browser's print dialog and save as PDF.`, findings: [
      { title: "Report scope", detail: "The printable report contains the SEO analysis findings shown here. Run the relevant tools first, then print the findings you want to share.", status: "Good" },
      { title: "Data source", detail: "Only information entered in this local workspace is included; no live analytics connection is configured.", status: "Review" },
      { title: "Export", detail: "Choose “Save as PDF” in the print dialog. For a full report, run the relevant audits first.", status: "Opportunity" },
    ], score: 76 };
  }
  const checks: Finding[] = tool.id === 4
    ? [
      { title: "Title tag", detail: "Keep one descriptive title per page and aim for a concise title that accurately reflects the content.", status: "Review" },
      { title: "Meta description", detail: "Write a unique summary that sets expectations and gives searchers a reason to visit.", status: "Opportunity" },
      { title: "Canonical URL", detail: `Confirm that ${host} uses the intended canonical URL and redirects consistently.`, status: "Review" },
    ]
    : tool.id === 7 || tool.id === 10 || tool.id === 18
      ? [
        { title: "Content depth", detail: `The supplied input contains ${words.length} words. Cover the topic thoroughly without adding filler.`, status: words.length >= 100 ? "Good" : "Opportunity" },
        { title: "Structure and headings", detail: "Use one clear H1, descriptive H2 sections, and a logical reading order.", status: "Review" },
        { title: tool.id === 10 ? "Internal links" : "On-page relevance", detail: urlCount ? `Found ${urlCount} URL${urlCount === 1 ? "" : "s"} to review for relevance and descriptive anchor text.` : "Add relevant internal links to supporting pages and use descriptive anchor text.", status: urlCount ? "Review" : "Opportunity" },
      ]
      : [
        { title: "Page accessibility", detail: "Confirm the page is publicly accessible, returns a successful response, and works on mobile.", status: "Review" },
        { title: "Crawlability and indexing", detail: "Check robots directives, canonical tags, status codes, and indexability.", status: "Opportunity" },
        { title: "Performance and experience", detail: "Measure Core Web Vitals with field or lab data and investigate any failing metrics.", status: "Review" },
      ];
  return { heading: tool.id === 4 ? "Meta tag review" : tool.id === 13 ? "Technical SEO checklist" : tool.id === 18 ? "Content optimization review" : "On-page audit", summary: `Review prepared for ${value ? `"${value.slice(0, 70)}${value.length > 70 ? "…" : ""}"` : "your input"}. Results are local checks and recommendations, not a live site crawl.`, findings: checks, score };
}

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    grid: "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
    search: "M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z M16 16l5 5",
    audit: "M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",
    growth: "M3 17l6-6 4 4 8-9 M15 6h6v6",
    content: "M5 3h10l4 4v14H5z M14 3v5h5 M8 12h8 M8 16h8",
    chart: "M3 3v18h18 M8 15v3 M13 10v8 M18 5v13",
    report: "M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5",
    spark: "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z M19 14l1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1z",
    arrow: "M5 12h14 M13 6l6 6-6 6",
    plus: "M12 5v14 M5 12h14",
    database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  };
  return <svg className="seo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] || paths.spark} /></svg>;
}

export default function SeoDashboard() {
  const [activeGroup, setActiveGroup] = useState("Overview");
  const [activeToolId, setActiveToolId] = useSavedState<number | null>("seo:tool", null);
  const [query, setQuery] = useState("");
  const [input, setInput] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [savedDomain, setSavedDomain] = useSavedState("seo:domain", "northstar.co");

  const visibleTools = useMemo(() => tools.filter((tool) => {
    const inGroup = activeGroup === "Overview" || tool.group === activeGroup;
    const matches = !query || tool.name.toLowerCase().includes(query.toLowerCase());
    return inGroup && matches;
  }), [activeGroup, query]);
  const activeTool = tools.find((tool) => tool.id === activeToolId) || null;
  const groupedTools = activeGroup === "Overview" ? tools : visibleTools;

  const openTool = (tool: Tool) => {
    setActiveToolId(tool.id);
    setInput("");
    setAnalysis(null);
    setActiveGroup(tool.group);
  };
  const runAnalysis = () => {
    if (!activeTool || !input.trim()) return;
    setAnalysis(makeAnalysis(activeTool, input));
  };
  const exportReport = () => window.print();

  return (
    <div className="seo-app">
      <aside className="seo-sidebar">
        <a className="seo-logo" href="/dashboard"><span className="seo-logo-mark"><Icon name="spark" /></span><span>rank<span className="logo-accent">wise</span></span></a>
        <div className="workspace-picker"><span className="workspace-avatar">N</span><span className="workspace-copy"><strong>Northstar Studio</strong><small>Free workspace</small></span><span className="workspace-caret">⌄</span></div>
        <div className="sidebar-label">WORKSPACE</div>
        <button className={`side-link ${activeGroup === "Overview" && !activeTool ? "selected" : ""}`} onClick={() => { setActiveGroup("Overview"); setActiveToolId(null); setAnalysis(null); }}><Icon name="grid" /> Overview</button>
        <div className="sidebar-label tools-label">SEO TOOLS</div>
        {groups.map((group) => (
          <button key={group} className={`side-link ${activeGroup === group ? "selected" : ""}`} onClick={() => { setActiveGroup(group); setActiveToolId(null); setAnalysis(null); }}>
            <Icon name={group === "Research" ? "search" : group === "Site audit" ? "audit" : group === "Growth" ? "growth" : group === "Content" ? "content" : "report"} />
            <span>{group}</span>
            <span className="side-count">{tools.filter((tool) => tool.group === group).length}</span>
          </button>
        ))}
        <button className={`side-link ${activeGroup === "Database" ? "selected" : ""}`} onClick={() => { setActiveGroup("Database"); setActiveToolId(null); setAnalysis(null); }}>
          <Icon name="database" />
          <span>Database</span>
        </button>
        <div className="sidebar-bottom">
          <div className="plan-card"><div className="plan-icon"><Icon name="spark" /></div><strong>Unlock your growth</strong><p>Bring your SEO workflow together in one place.</p><button onClick={() => setActiveGroup("Overview")}>Explore tools <Icon name="arrow" /></button></div>
          <div className="sidebar-user"><span className="user-avatar">JS</span><span><strong>Jordan Smith</strong><small>Workspace admin</small></span><span className="user-dots">···</span></div>
        </div>
      </aside>

      <main className="seo-main">
        <header className="seo-topbar">
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{activeTool?.name || activeGroup}</strong></div>
          <div className="topbar-actions"><span className="data-status"><i /> Local workspace</span><button className="icon-button" aria-label="Notifications">♧<span className="notification-dot" /></button><span className="topbar-avatar">JS</span></div>
        </header>
        <div className="seo-content">
          {activeTool ? (
            <section className="tool-page">
              <button className="back-link" onClick={() => { setActiveToolId(null); setAnalysis(null); }}>← Back to {activeGroup}</button>
              <div className="page-heading-row"><div><div className="eyebrow">{activeTool.group} · TOOL {String(activeTool.id).padStart(2, "0")}</div><h1>{activeTool.name}</h1><p>{activeTool.description}</p></div><span className="tool-heading-icon"><Icon name={activeTool.group === "Research" ? "search" : activeTool.group === "Site audit" ? "audit" : activeTool.group === "Growth" ? "growth" : activeTool.group === "Content" ? "content" : "report"} /></span></div>
              <div className="notice-banner"><span className="notice-symbol">i</span><span><strong>Local analysis mode.</strong> Results are generated from the input you provide. Live rankings, search volumes, crawls, and backlink data need a connected data provider.</span></div>
              <div className="tool-layout">
                <section className="panel tool-input-panel">
                  <div className="panel-heading"><div><span className="step-number">01</span><h2>Configure analysis</h2></div><span className="optional-label">Your data stays in this browser</span></div>
                  <label className="field-label" htmlFor="tool-input">{activeTool.input}</label>
                  <textarea id="tool-input" rows={activeTool.id === 5 || activeTool.id === 6 || activeTool.id === 7 || activeTool.id === 8 || activeTool.id === 9 || activeTool.id === 10 || activeTool.id === 11 || activeTool.id === 15 || activeTool.id === 18 || activeTool.id === 19 ? 8 : 4} placeholder={activeTool.hint} value={input} onChange={(event) => setInput(event.target.value)} />
                  <div className="input-footnote">For best results, provide specific URLs, keywords, or page content.</div>
                  <button className="run-button" onClick={runAnalysis} disabled={!input.trim()}><Icon name="spark" /> Run analysis <Icon name="arrow" /></button>
                </section>
                <section className="panel tips-panel">
                  <div className="tips-title"><span className="tips-icon"><Icon name="spark" /></span><h3>Get better results</h3></div>
                  <ul><li>Start with one clear page, topic, or goal.</li><li>Use current, first-party content where possible.</li><li>Validate recommendations against live search data before acting.</li></ul>
                  <div className="tips-divider" /><div className="privacy-note"><span>◈</span> Inputs are processed locally and aren’t sent to a service.</div>
                </section>
              </div>
              {analysis && (
                <section className="panel results-panel">
                  <div className="results-header"><div><div className="eyebrow">ANALYSIS COMPLETE</div><h2>{analysis.heading}</h2><p>{analysis.summary}</p></div><div className="score-ring" style={{ "--score": `${analysis.score}%` } as React.CSSProperties}><span>{analysis.score}</span><small>score</small></div></div>
                  <div className="findings-list">{analysis.findings.map((finding, index) => <div className="finding-row" key={`${finding.title}-${index}`}><span className={`finding-marker marker-${finding.status.toLowerCase()}`}>{finding.status === "Good" ? "✓" : finding.status === "Review" ? "!" : "↗"}</span><div className="finding-copy"><strong>{finding.title}</strong><p>{finding.detail}</p></div><span className={`finding-status status-${finding.status.toLowerCase()}`}>{finding.status}</span></div>)}</div>
                  {activeTool.id === 22 && <button className="secondary-button print-button" onClick={exportReport}><Icon name="report" /> Print or save as PDF</button>}
                </section>
              )}
            </section>
          ) : activeGroup === "Database" ? (
            <section className="group-page database-page">
              <div className="eyebrow">MONGODB COLLECTIONS</div>
              <h1>Database records</h1>
              <p className="group-intro">Create, search, update, and delete records in your MongoDB database.</p>
              <div className="database-tables">
                <DataTable resource="users" title="Users" cols={[
                  { key: "name", label: "Name", required: true },
                  { key: "email", label: "Email", type: "email", required: true },
                  { key: "role", label: "Role", options: ["user", "admin"] },
                  { key: "password", label: "Password", type: "password", required: true, createOnly: true },
                ]} />
                <DataTable resource="categories" title="Categories" cols={[
                  { key: "name", label: "Name", required: true },
                  { key: "description", label: "Description" },
                ]} />
                <DataTable resource="articles" title="Articles" cols={[
                  { key: "title", label: "Title", required: true },
                  { key: "source", label: "Source" },
                  { key: "url", label: "URL", type: "url" },
                  { key: "category", label: "Category" },
                ]} />
                <DataTable resource="comments" title="Comments" cols={[
                  { key: "author", label: "Author", required: true },
                  { key: "text", label: "Comment", required: true },
                  { key: "article", label: "Article" },
                ]} />
              </div>
            </section>
          ) : activeGroup === "Overview" ? (
            <>
              <section className="welcome-row"><div><div className="eyebrow">SEO WORKSPACE OVERVIEW <span className="live-pill"><i /> YOUR WORKSPACE</span></div><h1>Your search performance <span className="wave">✦</span></h1><p>Here’s a snapshot of your organic growth workspace.</p></div><button className="primary-button" onClick={() => openTool(tools[0])}><Icon name="plus" /> New analysis</button></section>
              <section className="overview-stats">
                <article className="stat-card"><div className="stat-top"><span>Organic traffic</span><span className="stat-icon mint"><Icon name="chart" /></span></div><div className="stat-value">24,891 <span className="stat-change">↗ 12.8%</span></div><div className="stat-caption">vs. previous 30 days</div><div className="mini-chart traffic-chart"><svg viewBox="0 0 240 40" preserveAspectRatio="none" aria-label="Sample organic traffic trend"><path d="M0 33 C18 30 18 24 38 27 S56 19 75 22 S95 27 113 17 S139 22 157 12 S183 19 199 9 S222 15 240 3" /></svg></div></article>
                <article className="stat-card"><div className="stat-top"><span>Tracked keywords</span><span className="stat-icon lavender"><Icon name="search" /></span></div><div className="stat-value">1,284 <span className="stat-change">↗ 8.4%</span></div><div className="stat-caption">keywords in top 100</div><div className="mini-chart keyword-chart"><svg viewBox="0 0 240 40" preserveAspectRatio="none" aria-label="Sample keyword trend"><path d="M0 29 C19 34 21 21 41 25 S60 15 78 21 S97 13 117 18 S140 8 159 14 S179 16 195 7 S223 13 240 2" /></svg></div></article>
                <article className="stat-card"><div className="stat-top"><span>Avg. position</span><span className="stat-icon peach"><Icon name="growth" /></span></div><div className="stat-value">18.6 <span className="stat-change">↗ 2.3</span></div><div className="stat-caption">positions gained this month</div><div className="mini-chart position-chart"><svg viewBox="0 0 240 40" preserveAspectRatio="none" aria-label="Sample average position trend"><path d="M0 34 C18 22 22 31 42 21 S66 26 81 15 S104 22 121 13 S141 18 162 9 S182 18 202 8 S222 11 240 2" /></svg></div></article>
                <article className="stat-card"><div className="stat-top"><span>Site health</span><span className="stat-icon blue"><Icon name="audit" /></span></div><div className="health-value"><span className="health-ring"><span>86</span></span><span><strong>Good</strong><small>12 issues to review</small></span></div><div className="health-progress"><span /></div><div className="stat-caption">Last audit · 2 days ago</div></article>
              </section>
              <section className="overview-grid">
                <article className="panel trend-panel"><div className="panel-title-row"><div><h2>Organic performance</h2><p>A snapshot of your search visibility</p></div><select aria-label="Performance time period" defaultValue="30"><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></div><div className="chart-legend"><span><i className="legend-traffic" /> Organic clicks</span><span><i className="legend-impressions" /> Impressions</span></div><div className="chart-placeholder"><div className="chart-y-labels"><span>8k</span><span>6k</span><span>4k</span><span>2k</span><span>0</span></div><div className="chart-area"><div className="chart-grid-lines"><i /><i /><i /><i /><i /></div><svg viewBox="0 0 700 190" preserveAspectRatio="none" aria-label="Illustrative search performance graph"><defs><linearGradient id="trafficFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0d9b80" stopOpacity=".18" /><stop offset="1" stopColor="#0d9b80" stopOpacity="0" /></linearGradient></defs><path className="area-path" d="M0 150 C32 143 41 128 70 137 S102 114 130 127 S165 118 196 121 S224 96 259 108 S292 120 326 91 S359 103 389 91 S422 77 456 90 S493 64 520 71 S550 82 585 57 S619 69 650 38 S679 51 700 29 L700 190 L0 190 Z" /><path className="line-path" d="M0 150 C32 143 41 128 70 137 S102 114 130 127 S165 118 196 121 S224 96 259 108 S292 120 326 91 S359 103 389 91 S422 77 456 90 S493 64 520 71 S550 82 585 57 S619 69 650 38 S679 51 700 29" /><path className="secondary-line" d="M0 167 C35 162 44 156 70 158 S105 144 130 150 S169 140 196 145 S229 132 259 139 S299 135 326 124 S360 131 389 117 S429 119 456 111 S490 115 520 101 S558 104 585 89 S622 98 650 80 S680 84 700 69" /></svg><div className="chart-x-labels"><span>Sep 22</span><span>Sep 29</span><span>Oct 06</span><span>Oct 13</span><span>Oct 20</span></div></div></div><div className="demo-caption">Illustrative sample data · connect a search analytics provider for live metrics</div></article>
                <article className="panel actions-panel"><div className="panel-title-row"><div><h2>Quick actions</h2><p>Keep your momentum going</p></div><span className="action-dots">···</span></div><button className="quick-action" onClick={() => openTool(tools[0])}><span className="quick-icon quick-lavender"><Icon name="search" /></span><span><strong>Research a keyword</strong><small>Discover your next opportunity</small></span><Icon name="arrow" /></button><button className="quick-action" onClick={() => openTool(tools[6])}><span className="quick-icon quick-mint"><Icon name="audit" /></span><span><strong>Run a site audit</strong><small>Find issues affecting your pages</small></span><Icon name="arrow" /></button><button className="quick-action" onClick={() => openTool(tools[17])}><span className="quick-icon quick-peach"><Icon name="content" /></span><span><strong>Optimize content</strong><small>Improve a page you already own</small></span><Icon name="arrow" /></button><button className="quick-action" onClick={() => openTool(tools[21])}><span className="quick-icon quick-blue"><Icon name="report" /></span><span><strong>Create an SEO report</strong><small>Share progress with your team</small></span><Icon name="arrow" /></button></article>
              </section>
              <section className="tools-section"><div className="section-title-row"><div><h2>Explore your SEO toolkit</h2><p>Everything you need to plan, improve, and grow organic search.</p></div><button className="text-button" onClick={() => setActiveGroup("Research")}>Browse all tools <Icon name="arrow" /></button></div><div className="tool-cards">{tools.slice(0, 6).map((tool) => <button key={tool.id} className="tool-card" onClick={() => openTool(tool)}><span className={`tool-card-icon tool-color-${tool.group.toLowerCase().replace(" ", "-")}`}><Icon name={keywordTools.has(tool.id) ? "search" : siteTools.has(tool.id) ? "audit" : "spark"} /></span><span className="tool-card-copy"><strong>{tool.name}</strong><small>{tool.description}</small></span><span className="tool-open"><Icon name="arrow" /></span></button>)}</div></section>
              <div className="workspace-footer"><span>Workspace domain</span><div className="domain-edit"><span>◉</span><input aria-label="Workspace domain" value={savedDomain} onChange={(event) => setSavedDomain(event.target.value)} /><span className="saved-check">✓ Saved</span></div><span className="footer-note">Demo workspace · Metrics shown are illustrative</span></div>
            </>
          ) : (
            <section className="group-page"><div className="eyebrow">SEO TOOLKIT</div><h1>{activeGroup}</h1><p className="group-intro">{activeGroup === "Research" ? "Understand demand, uncover topics, and plan your search strategy." : activeGroup === "Site audit" ? "Find and prioritize on-page and technical improvements." : activeGroup === "Growth" ? "Monitor progress and discover competitive opportunities." : activeGroup === "Content" ? "Plan, optimize, and improve content for organic search." : "Turn SEO work into clear, shareable reports."}</p><div className="group-search"><Icon name="search" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a tool…" /></div><div className="group-tool-grid">{groupedTools.map((tool) => <button key={tool.id} className="group-tool-card" onClick={() => openTool(tool)}><span className={`tool-card-icon tool-color-${tool.group.toLowerCase().replace(" ", "-")}`}><Icon name={keywordTools.has(tool.id) ? "search" : siteTools.has(tool.id) ? "audit" : tool.id === 22 ? "report" : tool.group === "Growth" ? "growth" : "content"} /></span><span className="group-tool-number">TOOL {String(tool.id).padStart(2, "0")}</span><strong>{tool.name}</strong><p>{tool.description}</p><span className="group-tool-link">Open tool <Icon name="arrow" /></span></button>)}</div><div className="group-count">{visibleTools.length} tools available · Local analysis mode</div></section>
          )}
        </div>
      </main>
    </div>
  );
}
