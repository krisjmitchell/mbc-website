# MBC Control Specialists website

Static rebuild of the Wix site for www.mitchellbrooks.co.uk, hosted free on GitHub Pages.

## What's in here

| File or folder | What it is |
|---|---|
| `index.html` | Home |
| `what-we-do.html` | What we do (services and case studies) |
| `who-we-are.html` | Who we are (with contact form) |
| `where-we-work.html` | Where we work |
| `contact.html` | Free initial quote (contact form) |
| `accessibility-statement.html`, `legal-notice.html`, `privacy-policy.html` | Legal pages |
| `404.html` | "Page not found" page |
| `css/style.css` | All styling (colours are at the top) |
| `js/main.js` | Mobile menu, case-study slider, contact form |
| `images/`, `fonts/` | Images, logos and the Inter font |
| `CNAME` | Tells GitHub Pages to use www.mitchellbrooks.co.uk |

To change wording, open the page's `.html` file on GitHub, click the pencil icon, edit the text between the tags and click **Commit changes**. The site updates in about a minute.

## 1. Put it on GitHub

1. Sign in at github.com (or create a free account).
2. Click **+** (top right), then **New repository**. Name it `mbc-website`, set it to **Public** (free Pages needs a public repo on a free plan) and click **Create repository**.
3. On the new repo page, click **uploading an existing file**. Drag in everything inside this folder (files *and* the `css`, `js`, `images` and `fonts` folders), then click **Commit changes**.
   - The `.nojekyll` file is hidden on some computers. If it doesn't upload, it doesn't matter much.

## 2. Turn on GitHub Pages

1. In the repo, go to **Settings**, then **Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**. Click **Save**.
3. Because the `CNAME` file is included, the **Custom domain** box will show `www.mitchellbrooks.co.uk`. It will show a DNS warning until step 4 is done. That is expected.

**To preview before changing DNS:** temporarily delete the `CNAME` file in the repo. The site then appears at `https://krisjmitchell.github.io/mbc-website/`. Put `CNAME` back (or type the domain into the Custom domain box) when you're ready to go live.

## 3. Connect the contact form (Formspree)

1. Sign up free at formspree.io using info@mitchellbrooks.co.uk.
2. Create a new form. Formspree gives you an address like `https://formspree.io/f/abcdwxyz`.
3. In `contact.html` **and** `who-we-are.html`, replace `YOUR_FORM_ID` with your code (e.g. `abcdwxyz`). Commit.
4. Send yourself a test message and confirm it via the email Formspree sends.

Until this is done, the form tells visitors to email or phone instead.

## 4. Point the domain at GitHub (at IONOS) – only once you're happy

**Before you start:** screenshot every DNS record in IONOS (Domains & SSL, your domain, DNS).

**Change only these:**

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `krisjmitchell.github.io` |

- Delete any other `A` record for `@` and any `AAAA` record for `@`.
- **Do not touch** MX, TXT (SPF / Microsoft verification), the `autodiscover` CNAME, or anything starting with `_` or `selector`. Those run your Microsoft 365 email.
- Check GitHub's current IP addresses at docs.github.com ("Managing a custom domain for your GitHub Pages site") before entering them.

Then, back in **Settings → Pages**, wait for the DNS check to go green and tick **Enforce HTTPS** (the certificate can take up to an hour or so to appear).

Finally, send and receive a test email to confirm mail still works.
