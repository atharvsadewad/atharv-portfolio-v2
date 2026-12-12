# ATHARV. — Engineering the Digital Frontier
Next.js App Router / TypeScript / Three.js portfolio. Node.js 22 recommended.

## Local setup
`npm install` then `npm run dev`; open http://localhost:3000.
Run `npm run typecheck` and `npm run build` before publishing; `npm start` serves the production build. Commit the generated package-lock.json after installation. Import the GitHub repository into Vercel using the Next.js preset.

## Personalization
- `data/projects.ts`: project case studies, public links and profile. Verify all claims and links before publishing. Architecture diagrams are conceptual, not audited source-code diagrams.
- Add `public/portrait.jpg` and set `hasPortrait: true` in the profile. The default is a monogram, not a synthetic photograph.
- `data/journeys.ts`: add travel stories and local image paths for `/beyond`.
- GitHub: public API, up to 30 recently updated repositories; language chart counts primary languages, not lines of code. Optional server-only `GITHUB_TOKEN` in `.env.local` or Vercel environment settings. Never commit tokens. No private repository access needed.
- Audio is a synthesized ambient tone, off by default; no external audio assets.
- Three.js is used in the hero, with a CSS background fallback. Project visuals are abstract CSS artwork; case studies are separate routes. No actual project screenshots or contribution heatmap included.
- Add your verified resume, LinkedIn URL and final domain when available. No analytics or tracking included.

## Verification status
Source package prepared for local testing. Dependency installation, production build, browser rendering, live GitHub and external links must be verified before deployment.

## V2 spatial journey
The homepage now mounts one persistent Three.js scene with nine procedural environments. Native scroll drives reversible camera travel and chapter progress; pointer movement adds parallax. Existing project routes and Beyond remain intact. Reduced-motion preferences disable continuous world rotation and interpolate-free chapter travel. WebGL failure leaves readable HTML. No new dependencies. Verify on desktop/mobile using npm run typecheck and npm run build; this revision has not been browser-tested in the generation environment.
