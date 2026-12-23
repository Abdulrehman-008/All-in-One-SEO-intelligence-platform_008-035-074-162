# Project Report: Rankwise SEO Intelligence Platform

**Report date:** December 16, 2026  
**Project:** Rankwise — All-in-One SEO Intelligence Platform

## 1. Executive summary

The original project was a small Next.js newsroom-management application. It has been reshaped into Rankwise, a responsive SEO workspace with a product landing page, an authenticated dashboard, categorized tool navigation, local input-based SEO workflows, illustrative dashboard metrics, and a print-to-PDF report flow.

All 22 requested tools are represented in the workspace and can be opened from their relevant category. Some provide concrete checks against pasted input; others provide a structured checklist or planning workflow. Live keyword databases, search results, website crawling, backlink data, analytics, scheduled monitoring, and an AI model are **not connected**. The app identifies the workspace as local analysis and labels dashboard metrics as illustrative.

## 2. Work completed

### Product experience

- Replaced the newsroom landing page with Rankwise product messaging, calls to action, a responsive workspace preview, and an overview of the SEO workflow.
- Replaced the old data-table dashboard with an SEO workspace containing:
  - Overview cards for organic traffic, tracked keywords, average position, and site health.
  - Sample performance charts and quick-action shortcuts.
  - Sidebar navigation for Overview, Research, Site audit, Growth, Content, and Reports.
  - Searchable tool listings and dedicated tool input/result views.
- Added responsive layouts for desktop, tablet, and mobile, plus print styles for the report workflow.
- Updated application metadata, navigation branding, and login/register copy.

### SEO tool workflows

| # | Tool | Current behavior |
|---:|---|---|
| 1 | Keyword research | Accepts a seed topic and suggests related topic opportunities. It does not provide live search volume. |
| 2 | Keyword difficulty | Gives a wording-based competition signal. It is not calculated from live SERP or backlink data. |
| 3 | Search intent | Classifies query wording as informational, navigational, commercial investigation, or transactional and suggests a page format. |
| 4 | Meta analysis | Provides title, description, and canonical review guidance for a supplied page target; it does not fetch the page's metadata. |
| 5 | Robots.txt analysis | Checks pasted directives for a global crawl block and a sitemap reference. |
| 6 | Sitemap analysis | Counts `<loc>` entries in pasted sitemap XML and provides URL hygiene checks. It does not fetch or validate remote URLs. |
| 7 | On-page SEO audit | Reviews supplied text for length and provides heading, relevance, and linking recommendations. |
| 8 | Schema analysis | Checks supplied markup for `@context` and `@type`; this is not a full schema or rich-results validator. |
| 9 | Broken links | Counts URLs found in supplied content and explains how to validate them. It does not request URLs or determine HTTP status. |
| 10 | Internal linking | Provides internal-link and anchor-text guidance based on supplied content; it does not crawl a site graph. |
| 11 | Keyword clustering | Accepts keyword lines and returns topic suggestions. It does not use semantic embeddings or live SERP overlap. |
| 12 | SERP analysis | Provides a checklist for comparing result formats and content patterns; it does not fetch live results. |
| 13 | Technical SEO audit | Provides a checklist for accessibility, crawlability, indexing, and performance; it does not crawl the target URL. |
| 14 | Competitor analysis | Accepts comparison targets and returns a comparison plan; it does not retrieve competitor metrics. |
| 15 | Content gap | Accepts topic lists and provides a gap-review workflow; automated list comparison is not connected. |
| 16 | Backlink gap | Provides a referring-domain comparison workflow; backlink-provider data is not connected. |
| 17 | SEO content brief | Creates a starter outline and editorial checklist from the supplied topic and audience. |
| 18 | Content optimization | Reviews supplied draft length and gives structural, relevance, and linking guidance. |
| 19 | Ranking tracking | Accepts a domain and keyword list and provides setup guidance; it does not collect or store live positions. |
| 20 | SEO monitoring | Provides a monitoring checklist; there are no scheduled checks or alerts. |
| 21 | AI recommendations | Returns local recommendations from supplied context; no AI model or external inference service is configured. |
| 22 | PDF SEO reports | Prints the current tool's findings through the browser print dialog, where the user can choose Save as PDF. It is not a server-generated PDF and does not assemble a full analytics report. |

## 3. Application structure

- `app/page.tsx` — public Rankwise landing page.
- `app/dashboard/page.tsx` — dashboard entry point; checks the existing browser login state.
- `components/SeoDashboard.tsx` — tool catalogue, workspace navigation, sample overview, local analysis logic, and result views.
- `app/globals.css` — shared account styles, workspace design system, responsive layouts, and print rules.
- `components/Navbar.tsx` — Rankwise branding and existing login/logout navigation.
- `components/AuthForm.tsx` — existing account forms with updated SEO product copy.
- `app/layout.tsx` — shared layout and Rankwise metadata.
- `lib/models.ts`, `lib/db.ts`, and `app/api/auth/*` — existing Mongoose connection, account model, and authentication APIs. The schema definition typing was adjusted so the project passes the current TypeScript build.
- `README.md` — updated setup steps and a summary of the tool suite and data limitations.

The SEO analyses run in the browser and do not send their input to a backend. The existing MongoDB connection is used for account registration and login, not for saving SEO projects or tool results. The workspace's selected tool and domain use the existing session-storage state helper.

## 4. Technology and setup

The project uses Next.js 15 App Router, React 19, TypeScript, CSS, and Mongoose 8. No additional UI or charting packages were introduced.

1. Install dependencies with `npm install`.
2. Set `MONGODB_URI` in `.env.local` and make MongoDB available for registration/login.
3. Run the development app with `npm run dev` and open `http://localhost:3000`.
4. Register at `/register`, log in, then open `/dashboard`.
5. For a production build, stop the development server before running `npm run build`, then use `npm run start` to serve the build.

Do not share `.env.local` values; they are intentionally excluded from this report.

## 5. Verification and runtime recovery

- `npm run build` completed successfully, including TypeScript checks and static page generation.
- The landing page was checked in a browser and returned HTTP 200.
- The dashboard rendered while authenticated in the browser, and a search-intent example correctly classified “best running shoes” as commercial investigation.
- A runtime error reporting a missing `.next` Webpack chunk was traced to development and production output sharing the generated `.next` directory. The project Next.js processes were stopped, only the generated `.next` directory was removed, and the development server was restarted. The landing page then returned HTTP 200.
- The printable report description was clarified to match the actual output: it prints the current tool findings.

Generated build output is disposable and should not be committed. Avoid running a production build while the development server is active, because both use `.next`.

## 6. Current limitations and next steps

The project currently provides a working SEO workspace shell and local analysis workflows, not a fully connected commercial SEO data platform. To make the data-dependent features authoritative, the next phase would need:

1. Provider selection and secure server-side credentials for keyword metrics, SERPs, backlinks, and analytics.
2. A server-side crawler with rate limits, URL validation, redirect handling, and safe network-access controls.
3. Persistent SEO projects, audits, keywords, and report history in MongoDB.
4. Background jobs and alert delivery for ranking tracking and SEO monitoring.
5. A configured AI provider for generated recommendations, with clear input handling and usage controls.
6. A report generator that combines saved audits and provider data into a downloadable PDF.
7. Automated tests for the analysis logic and authenticated workspace flows.

Until those integrations are added, values that imply traffic, rankings, or site health are illustrative, and tool outputs should be treated as local guidance rather than verified external SEO data.
