# HepMate site

HepMate’s static site for GitHub Pages. Each page has a matching language switch. Keep all asset and navigation paths relative to support the `/hepmate-site/` base path.

| Page | 简体中文 | English |
| --- | --- | --- |
| Product | [首页](./index.html) | [Home](./en/index.html) |
| Help | [技术支持](./support/index.html) | [Support](./en/support/index.html) |
| Privacy | [隐私政策](./privacy/index.html) | [Privacy](./en/privacy/index.html) |

## Local preview

Run `python3 -m http.server 8174 --bind 127.0.0.1` from the site root. Open [the Chinese page](http://127.0.0.1:8174/) or [the English page](http://127.0.0.1:8174/en/) in Google Chrome.

## Updating the preview

The WebP captures under `assets/zh/` and `assets/en/` use synthetic examples from HepMate 1.14.0. Update each language together. Check both report dates, the first-page crop in `home.css`, the PDF picker, and the daily log controls at phone and desktop widths. Use sample reports only. Keep App Store marketing exports outside this repository.
