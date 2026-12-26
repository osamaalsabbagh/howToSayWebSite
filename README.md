# How To Say website

## Generated lesson snapshots

The published version 23 app reads the existing unversioned paths under `generated/`. Keep those files unchanged so its bundled sentences continue to match its lessons.

Starting with app API version 24, lessons live under `generated/v<apiVersion>/`. Keep every published snapshot unchanged and retain older snapshots for users who have not updated.

Prepare a new snapshot from the sibling app repository:

```bash
cd ../howToSay
npm run generated-lessons:sync -- --dry-run
npm run generated-lessons:sync
```

The command uses `constants/Constants.ts` as the version source and refuses to overwrite an existing version. Review and commit the new version directory in this website repository, then deploy it before releasing the matching app. Never run a sync with `--delete` against the entire website `generated/` directory.

## Languages

The site has four languages: Arabic (the default), Turkish, Spanish and English. Page names:

| Group | Arabic | Turkish | Spanish | English |
|---|---|---|---|---|
| index | `index.html` (served at `/`) | `index-tr.html` | `index-es.html` | `index-en.html` |
| download | `download.html` | `download-tr.html` | (none yet) | `download-en.html` |
| privacy-policy | `privacy-policy-ar.html` | `privacy-policy-tr.html` | `privacy-policy-es.html` | `privacy-policy.html` |
| terms-of-use | `terms-of-use-ar.html` | `terms-of-use-tr.html` | `terms-of-use-es.html` | `terms-of-use.html` |

`advice.html` and `house.html` are separate pages and are not part of these groups.

Every page that exists in more than one language shows a language menu at the top (`<details class="lang-switch"><summary>globe + current language + caret</summary><nav>links</nav></details>`, styled by `lang-switch.css`; owner, 2026-12-23: a compact menu instead of a row of buttons, so more languages fit; it works without JavaScript) and lists its translations as `<link rel="alternate" hreflang>` in the head, with `x-default` pointing to the Arabic page. Each page also has a `<link rel="canonical">` with its own URL. Owner, 2026-12-12: a visitor who opens any page in a language that isn't theirs must be able to switch language from that page.

Each language link has a `data-lang` attribute (`ar`, `tr`, `es`, `en`), and every page loads `lang-switch.js`, which saves the picked language in `localStorage` (`howtosay-lang`) when a language link is clicked and closes the open menu on an outside click or Escape. The current language has `aria-current="page"` and its name also appears in the `<summary>`. When `lang-switch.css` or `lang-switch.js` changes, bump the `?v=` query on their tags in every page.

The English pages are for English speakers who land on the site: HOW TO SAY teaches English to people who speak Arabic, Turkish or Spanish, and the app is in those languages, so every English page says so near the top. English pages use the official English store badges (`images/google-play-download-en.png`, `images/app-store-download-en.svg`), the English QR (`images/qr-code-en.png`, pointing to `/download-en.html`) and the English link preview image (`images/ogImage2-en.png`). Turkish pages use `images/ogImage2-tr.png` and `twitter:site` `@HowToSayAppTr`. The Spanish home page (2026-12-22) has no Spanish store badges or link preview image yet: it links the stores directly with the English badges (Play with `hl=es`, the App Store without a Custom Product Page, so a Spanish phone sees the Spanish listing) and uses `images/ogImage3-en.png`. The Spanish smart download page `download-es.html` (2026-12-26) works the same way, with the Spanish QR `images/qr-code-es.png` (pointing to `/download-es.html`; QR version 5, level H, like the Turkish and English ones), and the Spanish store videos' QR opens it. There are no English social channels, so the English home page links the Arabic main channels and says the posts are in Arabic. Every page's "home" link goes to the home page of the same language.

### Language detection (owner, 2026-12-13)

Only the Arabic entry pages, `index.html` and `download.html`, detect the language, with a small inline script at the top of `<head>`:

1. A language the visitor picked in the language links (`localStorage` `howtosay-lang`) always wins.
2. Otherwise, a visitor who came from another page of this site (same-origin referrer) stays, so a language link still works when `localStorage` is blocked.
3. Otherwise only the first browser language counts (`navigator.languages[0]`, or `navigator.language`): `ar*` keeps the Arabic page, `tr*` goes to the `-tr` page, `es*` goes to the `-es` page (home page only; there is no Spanish download page yet, so `download.html` sends `es*` to `-en`), and anything else goes to the `-en` page. Owner, 2026-12-13: someone whose phone is set to English can read English and should get English.
4. Crawlers and link-preview bots (user agent matching bot, crawl, spider and similar) are never redirected; `hreflang` tells search engines about each language page.

The redirect uses `location.replace` and keeps the query string (UTM parameters) and the hash. The `-tr`, `-es` and `-en` pages never redirect.

When a new learner language is added, add its pages, add its link to the `lang-switch` menu and its `hreflang` line on every page of the same group, in the same order everywhere, and add it to the detection script in `index.html` and `download.html`.
