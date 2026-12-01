# PoW Bot website

Public website for PoW Bot, a Guild Wars 2 Discord bot: https://alykill.github.io/powbot-legal/

It is a static site served by GitHub Pages from the root of the `main` branch. There is no build step, backend, analytics or third-party request: fonts, icons and illustrations are all hosted in this repository.

## Files

| File | Purpose |
|---|---|
| `index.html` | Landing page: hero, product showcase, features, getting started, FAQ, support. |
| `guide.html` | Guide and full command reference. |
| `style.css` | Styling for both pages. |
| `script.js` | Optional enhancements: showcase tabs, header background, mobile menu closing, command search, table-of-contents highlight. Everything works without it. |
| `img/` | PoW logo in web sizes, favicon, Apple touch icon and the link-preview image (generated from the source logo; the white lettering is filled in so it reads on the dark background). |
| `fonts/` | Marcellus and Barlow (WOFF2, latin subset) with their SIL Open Font License texts. |
| `_layouts/` | Page template that GitHub Pages wraps around `terms.md` and `privacy.md`, giving them the site header, footer and styling. `page.html` only points to `default.html`. |
| `terms.md` | Terms of Service, published at `terms.html`. |
| `privacy.md` | Privacy Policy, published at `privacy.html`. |

The Discord messages shown on the landing page are HTML/CSS illustrations with demo data. To use real screenshots instead, replace the contents of a `.show-panel` figure (or the `.hero-shot` figure) with an `<img>`; make sure screenshots show no real names, IDs or private channels.

The legal pages are Markdown rendered by GitHub Pages' built-in Jekyll processing, inside `_layouts/default.html` (keep its SEO tag and its content placeholder when editing it). Do not add a `.nojekyll` file, and do not add an `index.md` next to `index.html` (both would generate the same page).

## Preserved URLs

These URLs are linked from Discord and must keep working:

- https://alykill.github.io/powbot-legal/terms.html
- https://alykill.github.io/powbot-legal/privacy.html

Only change `terms.md` and `privacy.md` when the legal text itself is being revised, and update their "Last updated" date when you do.

## Local preview

From the repository root:

```bash
python -m http.server 8080
```

Open http://localhost:8080/. To check that links also work under the `/powbot-legal/` project path, serve the parent directory instead and open http://localhost:8080/powbot-legal/.

The simple Python server does not render the Markdown legal pages; they are only rendered by GitHub Pages after deployment.

## Updating content

Edit `index.html` and `guide.html` directly. Only describe features that are live in the production bot. Commands in the guide's reference should match what `/help` lists in Discord.

All links are relative (`style.css`, `terms.html`) so the site works under the `/powbot-legal/` path. Keep it that way.

## Deploying

1. Make changes on a branch and preview them locally.
2. Merge into `main`. GitHub Pages rebuilds the site automatically.
3. Check the deployment under the repository's **Actions** tab ("pages build and deployment").
4. Open the live site and confirm the landing page, the guide, the Terms and Privacy URLs above, and the Add to Discord and Ko-fi links.

## Rollback

If a deployment breaks the site or the legal URLs, revert the offending commit on `main` (`git revert <commit>`) and push. GitHub Pages republishes the previous state.
