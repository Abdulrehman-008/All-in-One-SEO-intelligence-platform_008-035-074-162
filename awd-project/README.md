# Rankwise — All-in-One SEO Intelligence

Rankwise is a responsive SEO workspace with 22 tools for keyword research, site audits, content planning, growth workflows, and print-ready reports.

## Run locally

1. Install dependencies with `npm install`.
2. Start MongoDB Community Server and set `MONGODB_URI` in `.env.local`. The default local connection is `mongodb://127.0.0.1:27017/awd_project`.
3. Start the app with `npm run dev`, then visit `http://localhost:3000`.
4. Create an account at `/register` and sign in to open `/dashboard`.

## MongoDB Compass

In MongoDB Compass, connect to `mongodb://127.0.0.1:27017` and open the `awd_project` database. The app creates its collections when records are first added. On the dashboard, choose **Database** in the sidebar to create, search, update, and delete records in the `users`, `categories`, `articles`, and `comments` collections. User passwords are hashed before storage and are not displayed in the dashboard.

## Tools included

Keyword research, keyword difficulty, search intent, meta analysis, robots.txt analysis, sitemap analysis, on-page SEO audit, schema analysis, broken links, internal linking, keyword clustering, SERP analysis, technical SEO audit, competitor analysis, content gap, backlink gap, SEO content brief, content optimization, ranking tracking, SEO monitoring, AI recommendations, and PDF SEO reports.

The SEO workspace currently runs local input-based checks and provides planning recommendations. Dashboard metrics are illustrative sample data. Live rankings, search volumes, analytics, site crawling, backlinks, and automated monitoring require integrations with third-party data providers; none are configured by default. The report tool uses the browser's print dialog to save a PDF.
