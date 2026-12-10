---
title: "Site Speed: The Free Wins First"
slug: "site-speed-free-wins"
excerpt: "Before paying for faster hosting: the five free speed fixes that address what actually slows sites — images, plugins, fonts and the third-party layer."
category: "site-speed-guides"
author: "WebAdvisor Editors"
date: "2026-12-01"
tags: ["performance", "speed", "guide"]
featuredImage: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixid=M3w5MTI3MjB8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwc3BlZWQlMjBwZXJmb3JtYW5jZXxlbnwwfDB8fHwxNzk2OTIxOTIyfDA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
---

# Site Speed: The Free Wins First

Most slow sites are slow for free-fixable reasons. The five wins, in order of typical impact — all £0:

## 1. Images (The Usual Culprit)

The average slow page is carrying 3-5MB of images that should be 800KB. The fix costs nothing:

- **Resize to display size** — the 4000px-wide camera upload displayed at 800px is 90% wasted bytes
- **Convert to WebP** — 25-35% smaller at identical quality; every converter is free
- **Lazy-load below the fold** — one attribute (`loading="lazy"`), instant win
- **Compress hero images to ~200KB** — the single biggest byte on most pages

## 2. The Plugin/Script Audit

WordPress sites: deactivate every plugin, reactivate one-by-one with a speed test between — the culprit reveals itself (usually a slider, a chat widget, or a page builder's extra layer). Non-WP sites: same logic for scripts; every third-party widget is someone else's code running on your budget.

## 3. Caching, Switched On

The host's caching layer (or a free cache plugin) is often simply OFF. One page served from cache instead of rebuilt: hundreds of milliseconds, every subsequent visit, free.

## 4. Fonts: The Invisible Tax

- **Subset to what you use** — latin-only cuts font files dramatically
- **`font-display: swap`** — text renders immediately, fonts arrive when they arrive
- **One less family** — the third font face is decoration with a millisecond price tag

## 5. The Third-Party Purge

Analytics, chat, pixels, embeds: each is a network round-trip on YOUR load time. Audit with the browser's network panel: everything loading that isn't yours, questioned. The chat widget nobody uses at 2am costs every visitor, always.

## The Measurement Rule

Test with Core Web Vitals (PageSpeed Insights) BEFORE and AFTER each change — attribution matters, and "felt faster" isn't data. The field data (real users) is the metric; the lab score is the diagnosis.

## When to Actually Pay for Hosting

After the five free wins: if real-user data still shows slowness under normal traffic, THEN the paid tier earns its cost — and on a tuned site, its effect becomes visible instead of masked. Speed is mostly discipline before it's infrastructure.

---

*Cover photo: Photo by Stephen Phillips - Hostreviews.co.uk on Unsplash*
