# SACCO templates

Website templates for Wananchi Mali client SACCOs.

## landing/

A one-page, neutral landing page: SACCO name, tagline, a link to the member portal, and optional contacts.

Deploy on Vercel with **Root Directory = `landing`**, then set these environment variables:

| Variable | Required | Example |
| --- | --- | --- |
| `SACCO_NAME` | yes | `Example Sacco` |
| `MEMBER_PORTAL_URL` | yes | `https://members.example.co.ke` |
| `SACCO_TAGLINE` | no | `Save together, grow together.` |
| `SACCO_COLOR` | no (default `#0f766e`) | `#1e3a8a` |
| `SACCO_LOGO_URL` | no (initials badge if empty) | `https://files.wananchimali.com/...` |
| `CONTACT_EMAIL` | no | `info@example.co.ke` |
| `CONTACT_PHONE` | no | `+254 700 000 000` |

The page is built statically, so redeploy after changing a variable. Later these values will come from the SACCO's API settings.

Local: `cd landing && cp .env.example .env.local && npm install && npm run dev`.
