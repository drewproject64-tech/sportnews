# SportPulse / Sport news

A standalone sports feature reader with 18 original evergreen articles across eight sports. The website shuffles stories, supports search and category filters, and stores bookmarks on the device. No live scores, news API, database, fake headlines or current-event claims. Telegram bot reads the same local content directly in chat.

## Netlify
GitHub main branch; build npm run build; publish dist. No environment variables required. URL https://sportpulse-qofj.netlify.app.

## Render background worker
Create a Background Worker in My Workspace from drewproject64-tech/sportnews, main, Node runtime. Build npm install && npm test, start npm run worker. Worker plan starter (paid; review current pricing). Set BOT_TOKEN privately, BOT_USERNAME=Pulsesport_news_bot and WEB_APP_URL=https://sportpulse-qofj.netlify.app. Node 22. The worker uses long polling and deletes its old webhook at startup. Run only one polling worker with this token. No database, API key, webhook secret or public backend URL needed. The existing sportpulse-api web service is only a compatibility health server after this change, not a bot; it can be suspended manually once the worker is running.

Bot profile name Sport news, about, description, commands and chat menu are configured automatically when the worker authenticates. Set the profile photo and Main Mini App URL separately in BotFather. Rotate any token previously shared. Direct app link https://t.me/Pulsesport_news_bot?startapp. Telegram Ads approval is not guaranteed; use truthful advertising for the actual app.

## Tests
npm install; npm test; npm run build. Older sports/auth modules and database schema are retained but not used by this app.

## Direct Mini App launch
Enable the Main Mini App in BotFather with the Netlify URL. The worker logs the Telegram getMe has_main_web_app flag at startup. Direct link: https://t.me/Pulsesport_news_bot?startapp=home&mode=fullscreen . No /start needed. The website shows a transparent Open in Telegram landing screen outside Mini App context; this is a client-side UX restriction, not cryptographic access control. Telegram may show a native launch confirmation.
