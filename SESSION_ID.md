# SESSION_ID

## Get one
- Pairing site: `npm install` then `npm run pairsite`
- WhatsApp: `.pair 2547XXXXXXXX`
- Terminal: `npm start`, type your number, enter the code, then paste the ID when asked

The ID is sent to the paired number's own chat.

## Use it
Set `SESSION_ID` in the host's environment variables or `.env`, save it in `session.txt`,. Then `npm start`.

- Heroku: set the config var, then run the `worker` dyno (not `web`).
- Render: set the environment variable; start command `npm start`.
- Panels: use `.env` or `session.txt`; startup file `index.js`.
- Vercel is not supported: the bot needs a process that stays running.

## Rules
- The ID gives full access to your WhatsApp. Never share or commit it.
- Run one copy per ID.
- Hosts that wipe their disk on restart reload the ID each time. If messages stop decrypting or you get logged out, pair again.
