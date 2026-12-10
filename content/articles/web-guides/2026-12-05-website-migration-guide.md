---
title: "How to Migrate a Website Without Losing Anything"
slug: "website-migration-guide"
excerpt: "The zero-downtime migration sequence: the pre-flight checklist, the DNS timing that controls everything, and the three mistakes that cost rankings."
category: "web-guides"
author: "WebAdvisor Editors"
date: "2026-12-05"
tags: ["migration", "dns", "guide"]
featuredImage: "https://images.unsplash.com/photo-1487338875411-8880f74114a2?ixid=M3w5MTI3MjB8MHwxfHNlYXJjaHwzfHx3ZWJzaXRlJTIwZGVzaWduJTIwc2NyZWVufGVufDB8MHx8fDE3OTY5MTkxMjR8MA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
---

# How to Migrate a Website Without Losing Anything

Migrations fail in predictable ways — downtime, lost files, ranking drops. The sequence below is the boring, complete version that avoids all three.

## The Pre-Flight (Where Migrations Are Actually Won)

1. **Full backup, verified** — files + database, restored once on a test location to prove it works. An unverified backup is a hope.
2. **The URL inventory** — crawl the live site (Screaming Frog free tier) and export every URL. This list is the migration's source of truth.
3. **The redirect map** — any URL changing (platform, structure, domain) gets a 301 row: old → new. No exceptions; a missed URL is a 404 that Google finds before you do.
4. **DNS access confirmed** — log in BEFORE starting. The worst migrations stall at "who has the registrar password".

## The Sequence

**Step 1: Build the new site at its temporary home** (the new host, a subdomain, a /staging path). Full content, full functionality.

**Step 2: The mirror test** — new site's URL list vs the inventory from pre-flight. Everything present? Redirect map covering every difference? Fix HERE, where nobody's watching.

**Step 3: Lower the DNS TTL** — hours before the switch, set the domain's TTL to 300 seconds. This is the timing trick that makes cutovers fast: the internet forgets old addresses in minutes instead of days.

**Step 4: The switch** — migrate the database/content (if needed), then update the DNS A/CNAME records to the new host. With the low TTL, propagation completes in minutes.

**Step 5: The 48-hour watch** — Search Console coverage errors, crawl the new site for 404s, monitor analytics for traffic shape. Google re-crawls at its own pace; the redirects do the introducing.

## The Three Ranking-Killing Mistakes

1. **Skipping the 301s** "because the content is all there" — same content at new URLs without redirects = starting SEO from zero, invisibly
2. **Migrating content AND structure AND domain simultaneously** — one variable at a time; each change multiplies the debugging surface
3. **Blocking the staging site from Google, then forgetting to unblock it** — the noindex that travels to production is a classic silent killer

## The Timeline Truth

A brochure site: an evening. WordPress with content: a weekend. E-commerce during trading: plan a quiet sales window and rehearse — cart data is the one thing you can't 301.

The whole discipline in one line: **build it fully at the new address, prove the redirect map, lower the TTL, flip the DNS, watch for two days.** Migrations only go wrong when steps are collapsed.

---

*Cover photo: Photo by Tran Mau Tri Tam ✪ on Unsplash*
