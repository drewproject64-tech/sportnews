# SportPulse

Telegram sports news Mini App. React/TypeScript frontend (Netlify), Node/Express backend and webhook bot (Render), PostgreSQL (Neon).

## Setup

- Node 22. Run npm install, npm test, npm run build.
- Copy .env.example to .env locally; never commit secrets. Run npm run migrate then npm run server and npm run dev.
- In demo mode without DB, news is explicitly labeled demo, scores are never fabricated.
- In production set DATABASE_URL, BOT_TOKEN, BOT_USERNAME, WEB_APP_URL, PUBLIC_API_URL, TELEGRAM_WEBHOOK_SECRET, ADMIN_TELEGRAM_IDS and FOOTBALL_API_KEY. Configure RSS_ALLOWED_HOSTS only for authorized publishers; then add their feeds inside the admin screen. Summary/image rights are separate opt-ins.
- Render: Node 22, build npm install, start npm run migrate && npm start, health endpoint /api/health. Set DEMO_MODE=false after credentials are configured.
- Netlify: connect THIS GitHub repo, build npm run build, publish dist, set VITE_API_URL to Render HTTPS origin. Redeploy after changing build-time environment.
- Set WEB_APP_URL to Netlify HTTPS origin and PUBLIC_API_URL to Render origin. Redeploy Render to register webhook and menu button.
- BotFather: configure Main Mini App using Netlify HTTPS URL, upload genuine bot profile icon (public/logo.svg can be rendered to PNG), test /start and Launch App. Direct URL https://t.me/YOUR_BOT_USERNAME?startapp.
- Never use demo content for advertising. Live scores depend on API-Football plan/coverage; non-football sports currently news categories only. The bot requires an actual bot token and a configured Main Mini App. Free hosting may sleep.

## Remaining verification

Run CI and browser/Telegram integration tests after installing dependencies and providing credentials. Automated sports-triggered notifications, multilingual translations, full match persistence and full publisher licensing verification are not complete. Manual opt-in broadcasts are implemented. No betting promotions.
