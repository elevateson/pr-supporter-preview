# Partia Republikane — faqe mbështetësish (version prove)

This is a **supporter preview**, not the official website of the Republican Party of Albania (Partia Republikane e Shqipërisë). It is bilingual: Albanian (`/sq`, the default) and English (`/en`). The address `/` sends people to `/sq`.

A yellow-navy strip at the top of every page says this is a test version. Search engines are asked not to index it (`noindex` and `robots.txt`).

Forms on **Bashkohu / Join** do not save or send anything. After you press Send, the page only shows a notice that nothing was submitted.

## Edit the words

All buttons, menus, headings and paragraphs live in two files:

- `messages/sq.json` — Albanian
- `messages/en.json` — English

Change a sentence in **both** files, and keep the labels (the words in quotes before the colon) the same. Do not delete a label from one file only.

Example. To change the top warning, edit `common` → `banner` in each file.

The biography of Fatmir Mediu is `leadership` → `bio`. The same text is used on the leadership page and on the home-page snapshot. The label above it (`draftLabel`) must stay, so readers can see it is a supporter draft.

Albanian spelling needs **ë** and **ç**. The ministry name uses **Ujërave**, not “Ujrave”.

## Swap the logo

The emblem file is `public/brand/logo.svg`.

Replace that file with a new SVG of the **same name** when the party wordmark arrives. Do not recolor, crop or redraw the current file. On navy areas the site places the file on a white rectangle. That rectangle is not part of the logo.

This file is the party emblem from Wikimedia Commons:

https://commons.wikimedia.org/wiki/File:Republican_Party_of_Albania.svg

The Commons page carries a public-domain tag. Trademark rights still apply. Public use needs authorization from the party. The current wordmark will replace this file when it is supplied.

## Swap the colors and fonts

Open `styles/theme.css`. The colors and the font names are at the top. Components do not contain their own brand colors.

- Navy `#20267A`
- Dark navy `#151A55`
- Star yellow `#F4DC3C`
- Text `#1B1F3B`
- Light background `#F4F5FA`
- White `#FFFFFF`

Headings use **Libre Baskerville**. Body text uses **IBM Plex Sans**. Both include Latin Extended, so Albanian letters render correctly. The font files are loaded in `app/[locale]/layout.tsx`. If you change the typeface, update the name in `styles/theme.css` and the matching lines in that layout file.

## Add news

Open `content/news.json`. Copy one of the existing blocks, change the `id`, and fill in:

- `date` — `YYYY-MM-DD`
- `title.sq` and `title.en`
- `summary.sq` and `summary.en`
- `sourceName` — the publication
- `sourceUrl` — the link
- `sample` — `true` while it is still a placeholder, `false` when it is a real item

Items marked as samples show a **SHEMBULL / SAMPLE** label. Newest dates appear first. You do not need to sort the file yourself.

## Add media and links

- `content/media.json` — photos, video, press and events. `type` must be one of `photo`, `video`, `press`, `event`.
- `content/links.json` — curated external coverage.

Use the same bilingual `title` and `summary`, plus `date`, `sourceUrl` or `url`, and `sample`.

## The X link

The only social icon is X. It currently points at `#`. There is a `TODO` comment in `components/x-link.tsx`. Replace `#` with the real account address when one exists. Do not add Facebook or Instagram.

## Run it on your computer

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000 — it redirects to http://localhost:3000/sq. Use **SQ | EN** in the top bar to switch language without leaving the page.

```bash
npm run build
```

checks that the site builds. Vercel can deploy this repository with no extra settings.

## Still a placeholder

- Contact address, phone and email
- Platform text (“Së shpejti / Coming soon”)
- Three leadership cards (“Për t'u konfirmuar / To be confirmed”)
- News, media and curated links (sample entries)
- The X account
- The party wordmark (the Commons emblem stands in until then)
- Forms: test only, nothing is stored or sent
