# Superior One Roofing website

Every page, article, photo and script for superioroneroofing.com. Nothing loads from the old site.

- `public/` the website. One folder per page. `_redirects` forwards old addresses to new ones.
- `public/static/estimate-form.js` puts the estimate form on every page.
- `wrangler.jsonc` Cloudflare settings.
- `tools/check_links.py` checks every link and image: `python3 tools/check_links.py`
- `chatbot/` the AI chat, switched off for now.

## The estimate form
It is the CRM's own form (`portal.superioroneroofing.net/embed/lead-widget.js`), the same one the previous site used. Requests go into the CRM with no extra connection. The CRM only allows it on superioroneroofing.com and www.superioroneroofing.com, so every other address shows a preview that sends nothing.

## Launch checklist
1. `npm install`, then `npm run deploy` in the company's Cloudflare account.
2. Look the site over on the workers.dev address.
3. Point www.superioroneroofing.com and superioroneroofing.com at the Worker.
4. Send one request through the form on the live site and confirm it reaches the CRM.

Visitor tracking (`public/static/tracking.js`) only runs on superioroneroofing.com.

## Bringing the chat back
The git tag `chatbot-version` is the last version of the site with the chat on every page. `chatbot/` holds its server code, page code and Cloudflare settings. It needs a KV store for leads, and a CRM booking API before it can book visits.
