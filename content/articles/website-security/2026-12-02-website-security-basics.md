---
title: "Website Security: The 20-Minute Basics"
slug: "website-security-basics"
excerpt: "The security posture that stops the actual threats — botnets, credential stuffing, compromised plugins — in twenty minutes of setup and three ongoing habits."
category: "website-security"
author: "WebAdvisor Editors"
date: "2026-12-02"
tags: ["security", "ssl", "backups", "guide"]
featuredImage: "https://images.unsplash.com/photo-1517026575980-3e1e2dedeab4?ixid=M3w5MTI3MjB8MHwxfHNlYXJjaHwyfHx3ZWJzaXRlJTIwc3BlZWQlMjBwZXJmb3JtYW5jZXxlbnwwfDB8fHwxNzk2OTIxOTIyfDA&ixlib=rb-4.1.0&w=1600&q=80&auto=format&fit=crop"
---

# Website Security: The 20-Minute Basics

Website security for a normal site isn't exfiltration drama — it's bots, reused passwords and outdated plugins. The twenty-minute posture that addresses all three:

## The Setup (One Sitting)

1. **SSL/HTTPS — on and forced.** Free via Let's Encrypt everywhere; the "not secure" label kills trust and search visibility alike. Redirect all HTTP → HTTPS at the server. (5 minutes)

2. **Unique admin passwords + 2FA.** Credential stuffing feeds on password reuse: bots trying known email/password pairs from other sites' breaches. A password manager generates the unguessable; 2FA kills the attack class entirely. (5 minutes)

3. **Automatic updates, on.** WordPress auto-updates for minor releases by default now; plugins and themes set to auto or at least weekly-attended. The overwhelming majority of compromised sites were running known-vulnerable plugin versions. (3 minutes)

4. **Backups that restore.** Daily, automatic, OFF-SITE (the host's backup doesn't count if the host is the incident), and TESTED once — a restore you haven't rehearsed is a hope, not a backup. Most hosts include this; verify it's enabled. (5 minutes)

5. **Delete what you don't use.** Inactive plugins/themes, old admin accounts, test databases — every abandoned component is unpatched attack surface. (2 minutes)

## The Three Ongoing Habits

- **Monthly login review** — who has admin, who should still
- **Update day** — a calendar slot, weekly, fifteen minutes; updates applied WITH the backup from the night before
- **The monitoring signal** — uptime alerts (free tiers exist) catch the defacement/hosting failures that otherwise you learn about from customers

## What You're Actually Defending Against

The threat model for a small site: automated scanning (not targeted hacking) — bots probing every site for vulnerable plugin X, exposed admin panels, and weak credentials. The twenty-minute posture closes every door they check. Targeted attacks against small businesses are vanishingly rare; the bot ecosystem is not.

## The Recovery Reality

When (not if, over years) something breaks: the off-site restore IS the recovery. Security's final layer is always "how fast are you back", and the answer is determined by tonight's backup, not by any firewall.

---

*Cover photo: Photo by Chris Liverani on Unsplash*
