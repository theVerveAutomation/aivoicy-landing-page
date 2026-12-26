# aivoicy.com

Website for AiVoicy, AI voice agents by Verve Automation Group of Companies. Next.js, plain CSS, no database.

- `npm install`, `npm run dev`, `npm run build`
- Agents: `data/agents.ts` (each entry creates its own page). Industries: `data/industries.ts`. Phones, emails and FAQs: `data/site.ts`
- Logo: `public/logo.svg` (light), `public/logo-white.svg` (dark), `public/logo-mark.svg` (icon). Rebuild with `python3 scripts/make-logo.py`
- The enquiry form opens WhatsApp or email. Nothing is stored.
