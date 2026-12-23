# Security Notes

What this site actually enforces in production, and what it cannot.

Production host: **GitHub Pages** (`codesleeps/tropical-ai-chef`, built by
`.github/workflows/deploy.yml`, published from `docs/`, custom domain
`ailifejuices.online`).

## Enforced

### Content Security Policy — `<meta http-equiv>` in `index.html`

GitHub Pages does not send custom response headers, so the CSP is delivered in
the HTML `<head>` of `index.html` and applies to that document only. It is the
single source of truth: edit it there. Current directives:

```
default-src 'self';
script-src 'self' https://www.googletagmanager.com;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com data:;
img-src 'self' data: blob: https:;
connect-src 'self' https://*.supabase.co wss://*.supabase.co
  https://api.deepseek.com https://api.openai.com
  https://generativelanguage.googleapis.com
  https://api-inference.huggingface.co
  https://www.google-analytics.com https://region1.google-analytics.com
  https://fonts.googleapis.com;
frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'
```

Notes:
- `style-src` needs `'unsafe-inline'`: React and Tailwind set inline styles.
- `frame-ancestors` is **ignored** in a meta CSP (spec: meta cannot set it).
  Click-jacking protection therefore comes from `frame-src 'none'` (no embedded
  content) plus browser defaults — not from a frame-ancestors directive.
- Every origin in `connect-src` is an LLM/backend endpoint a user can reach with
  their own key, or Supabase for auth/data. Adding an origin without a matching
  feature will not work; removing one breaks that feature.

### Referrer policy — `<meta name="referrer">` in `index.html`

`strict-origin-when-cross-origin`.

### HTTPS — GitHub Pages setting

`https_enforced: true` on the Pages site (set 23 Dec 2026). The Pages
certificate for `ailifejuices.online` is issued and approved. Browsers that
have visited over HTTPS are protected; the setting also requests a redirect for
plain HTTP.

### Application layer — `src/utils/security.ts`, `src/hooks/use-security.ts`

- Input validation (`InputValidator`): recipe text, emails, URLs.
- HTML stripping / escaping before render.
- Rate limiting (`checkRateLimit`): recipe generation, form submissions.
- CSRF tokens on API requests.
- CSP violation reporting in the client (`SecurityMonitor`).

## Not possible on GitHub Pages

GitHub Pages serves static files with a fixed header set and ignores
`_headers` / `vercel.json` / `.htaccess` / nginx config. The following are
therefore **not** sent in production, whatever the repo contains:

| Header | Effect | Workaround |
| --- | --- | --- |
| `Strict-Transport-Security` | Forces HTTPS for the whole domain | Needs a proxy/CDN in front |
| `X-Frame-Options: DENY` | Blocks framing | `frame-ancestors` in a real header (meta cannot set it) |
| `X-Content-Type-Options: nosniff` | Stops MIME sniffing | Needs a real header |
| `Permissions-Policy` | Disables camera/mic/geolocation | Needs a real header |
| `Content-Security-Policy` header | Full CSP incl. `frame-ancestors` | Meta CSP covers the document; header needed for the rest |

To get these, one of:

1. **Cloudflare in front** (DNS hosted at Cloudflare or a CNAME setup). Add the
   headers with a Transform Rule or a Worker. The `_headers` file below is the
   intended policy when a host that reads it (Cloudflare Pages, Netlify) is in
   use.
2. **Move hosting** to Cloudflare Pages / Netlify, which read `_headers`.

Reference policy for those hosts (kept here so it does not drift):

```
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=(), magnetometer=(), gyroscope=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: (copy the meta CSP above, add frame-ancestors 'none')
```

Do not re-add a `public/_headers` file for GitHub Pages: it is silently
ignored for headers and published as a plain text file at `/_headers`.

## Verification

- Live HTML contains the meta CSP:
  `curl -s https://ailifejuices.online/ | grep Content-Security-Policy`
- Check for violations in a browser console (or via
  `securitypolicyviolation` events) after any change to `index.html` or to the
  origins the app calls.
- Header tools (securityheaders.com, Mozilla Observatory) will show the
  missing-header rows. That is the Pages limitation above, not a regression.
