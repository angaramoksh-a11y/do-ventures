# Do Ventures REDO — Logo Manifest
Prepared by Opus prep agent · verified 2026-07-10
All files downloaded locally (no hotlinking). Company → logo file → official URL (HTTP-verified).

## BACKED BY (Fund I LPs) — 4/4 downloaded
These are NOT on Do's live site today (they exist only as plain inline text). Sourced from official / Wikimedia assets so the redo can show them as real, clickable logos.

| LP | Logo file | Official URL | URL status | Logo source (provenance) |
|---|---|---|---|---|
| Naver | `backer-naver.svg` | https://www.navercorp.com/ | 200 ✓ | Wikimedia Commons — File:Naver_Logotype.svg (green NAVER wordmark) |
| Sea (Sea Ltd) | `backer-sea.svg` | https://www.sea.com/ | 200 ✓ | Wikimedia Commons — File:Sea_Group_logo.svg |
| Vertex Holdings | `backer-vertex-holdings.png` | https://vertexholdings.com/ | 200 ✓ | Official site CDN (a.storyblok.com/.../logo-vertex-color.png), 274×54 |
| Woowa Brothers | `backer-woowa-brothers.png` | https://www.woowahan.com/en | 200 ✓ | Official Woowa CDN share asset — "WOOWABROS." wordmark, auto-trimmed to logo bbox |

Notes:
- Naver LP entity = Naver Corporation → navercorp.com (corporate site). Alt: naver.com.
- Sea = parent of Shopee/Garena → sea.com.
- Woowa Brothers = parent of Baemin (배달의민족). Wordmark rendered black; recolor allowed only if brand rules permit — otherwise keep black on light.
- Vertex logo PNG has transparent bg (RGBA). Naver/Sea are SVG (scale freely).

## PORTFOLIO (Do's "Our Portfolio Highlight" wall) — 9/9 downloaded
All logos pulled from Do Ventures' own CDN (`doventures.vc/assets/uploads/companies/logo/`). External company URLs were read straight from Do's own portfolio detail pages, then verified.

| # | Company | Logo file | Official URL | URL status | Sector (Do's taxonomy) |
|---|---|---|---|---|---|
| 1 | Metub | `do-portfolio-metub.png` | https://metub.net/ | 200 ✓ | Retail / creator network |
| 2 | VUIHOC | `do-portfolio-vuihoc.png` | https://vuihoc.vn/ | 200 ✓ | Education (edtech) |
| 3 | MFast | `do-portfolio-mfast.png` | https://mfast.vn/ | LIVE (geo-firewalled)¹ | Financial services (fintech) |
| 4 | Palexy | `do-portfolio-palexy.png` | https://www.palexy.com/ | 200 ✓ | Artificial intelligence (retail AI) |
| 5 | Bizzi | `do-portfolio-bizzi.png` | https://bizzi.vn/ | 200 ✓ | Business automation (finance) |
| 6 | Advance | `do-portfolio-advance.png` | https://advance.ph/ | 200 ✓ | Financial services (Filipino fintech) |
| 7 | Azota | `do-portfolio-azota.png` | https://azota.vn/ | 200 ✓ | Education (edtech) |
| 8 | Coolmate | `do-portfolio-coolmate.png` | https://www.coolmate.me/ | LIVE (bot-blocked)² | Retail (D2C apparel) |
| 9 | OCG | `do-portfolio-ocg.png` | https://www.shopbase.com/ | 200 ✓ | Retail — OCG = OpenCommerce Group (ShopBase) |

¹ mfast.vn resolves (27.71.238.50) but refuses connections from non-Vietnam IPs (this environment). It IS the official domain — Do links it directly from its MFast portfolio page, and the Google Play app is `com.digipay.mfast`. Confirmed live/operating (Series A, 200k+ agents). Loads fine for real VN/global browsers.
² coolmate.me returns HTTP 403 to curl/bots via Cloudflare. Confirmed live — Coolmate closed a Vertex-Growth-led Series C in Nov 2025. Loads fine in a real browser.

## NEWS THUMBNAILS — captured in `../news/` (not logos, but Fable needs them)
Real thumbnails from Do's CMS (the live site shows broken `pagespeed_static/*.gif` placeholders instead — that's the "image rot" we're fixing). De-mangled from Do's pagespeed URLs to the originals.

| News item | Thumbnail file | Source original URL |
|---|---|---|
| ADI Commits US$10M — Fund II | `../news/adi-fund-ii-2026-05.jpg` | doventures.vc/assets/uploads/news/2026/05/10ffd5832025aa5636f48a6a1b28333f.jpg |
| VUIHOC → Harvard case study | `../news/vuihoc-harvard-2026-03.jpg` | doventures.vc/assets/uploads/news/2026/03/14c8ae6819a6b9e06eec9e631d05c678.jpg |
| Coolmate Series C | `../news/coolmate-series-c-2026-01.jpg` | doventures.vc/assets/uploads/news/2026/01/63e7ed1e9c0eda5394ba0f26117d8e63.jpg |

⚠ `adi-fund-ii-2026-05.jpg` is the full-res original (5488×4016, ~16MB, shot on a Nikon D610). Fable MUST downscale/compress before shipping.

## REPORT THUMBNAIL — captured in `../reports/`
| Asset | File | Source |
|---|---|---|
| Vietnam Innovation & Private Capital Report 2026 (cover) | `../reports/vietnam-innovation-report-2026.png` | doventures.vc/assets/uploads/reports/thumb/vietnam-innovation-and-private-capital-report-2026-1779942817.png |

⚠ Report cover is 11520×6480, ~2MB — downscale before shipping.
