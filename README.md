# Superior One Roofing website

Every page, article, photo and script for superioroneroofing.com. Nothing loads from the old site.

- `public/` the website. One folder per page. `_redirects` forwards old addresses to new ones.
- `src/index.js` the chat (`/api/chat`), running on Cloudflare Workers AI.
- `wrangler.jsonc` Cloudflare settings.
- `tools/check_links.py` checks every link and image: `python3 tools/check_links.py`

## Launch checklist
1. In the company's Cloudflare account run `npx wrangler kv namespace create LEADS` and put the id in `wrangler.jsonc`. Chat leads are saved there.
2. Set `CRM_BASE_URL` and the `CRM_API_KEY` secret once the CRM has a booking API: `GET /availability?zip=&days=7` and `POST /appointments`. Until then the chat takes requested times and says a sales rep will confirm.
3. `npm install`, then `npm run deploy`.
4. Test on the workers.dev address, then point www.superioroneroofing.com and superioroneroofing.com at the Worker.

Visitor tracking (`public/static/tracking.js`) only runs on superioroneroofing.com.
