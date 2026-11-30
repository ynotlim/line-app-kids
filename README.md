# LINEキッズ（仮称）— concept mockup

A clickable concept mockup and "how to use" guide for **LINEキッズ（仮称）**: a separate, ad-free, parent-controlled messaging app for children.

> **This is a concept, not a real product.** It was made by a parent to support a petition asking LY Corporation (LINEヤフー株式会社) to build such an app. It is not affiliated with or endorsed by LY Corporation. "LINE" is a trademark of LY Corporation.

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | Public campaign and guide page (Japanese, default): why the app is needed, the five asks, how it would work, sign and share buttons |
| `en/index.html` | The same page in English |
| `app/` | Interactive phone mockup: child view and parent view. Add `?lang=en` for English |
| `assets/` | Styles and the mockup's script (plain HTML/CSS/JS, no build step) |

The mockup shows the petition's five asks:

1. No ads, in-app purchases, videos, shopping, news or OpenChat
2. Parent approval for new friends and group invites
3. Daily time limit and bedtime mode set by the parent
4. Linked to the parent's LINE, so family on regular LINE can chat with the child
5. A smooth move to a regular LINE account at a set age

Everything runs in the browser. No data is sent anywhere.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch**, then pick the branch and `/ (root)`.

## Petition link

The petition is https://www.change.org/line-kids-japan. It appears in the sign buttons and in `SHARE.url` on both `index.html` and `en/index.html`.
