# KhabarManch

Independent India and Assam news-network directory.

## Current release
The initial static MVP includes:
- Searchable channel directory with national/Assam and language filters
- Channel reference prompts with copy and ChatGPT handoff
- Pinned channels stored locally in the visitor's browser
- IST clock and text-size controls
- Channel dossier view framework, System Architect attribution, About and Link Policy pages
- Responsive editorial newsroom design

## Important product boundaries
KhabarManch is an independent directory, not an official broadcaster or government/municipal portal. Listing a network does not imply endorsement or a formal partnership. Channel data and links should be verified before production use.

## Deployment
Cloudflare Pages is configured to serve the static `index.html` from the repository root. Future pushes to `main` can trigger production deployment.

## Roadmap
The current release is a public directory MVP. Multi-tenant publisher workspaces, authenticated editorial roles, article drafting/review/publishing, media uploads, audit logs, billing and subscription enforcement require a backend and production Supabase configuration before being represented as live features.


KhabarManch static release is deployed through Cloudflare Pages.
