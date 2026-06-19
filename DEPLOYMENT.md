# Vertex Partners — Domain, Hosting & DNS Deployment Guide

> **Purpose:** This document walks through deploying the Vertex Partners Next.js site to Vercel, connecting it to a domain registered at Namecheap, and preserving the existing Google Workspace email setup. All examples use mockup data so you can adapt the steps to your real domain.
>
> **Last updated:** 2026-06-19
> **Author:** Vertex Partners Engineering

---

## Table of Contents

1. [Overview](#1-overview)
2. [Mockup Data Reference](#2-mockup-data-reference)
3. [Architecture Diagram](#3-architecture-diagram)
4. [Pre-Deployment Checklist](#4-pre-deployment-checklist)
5. [Step 1 — Deploy to Vercel](#5-step-1--deploy-to-vercel)
6. [Step 2 — Add the Subdomain in Vercel](#6-step-2--add-the-subdomain-in-vercel)
7. [Step 3 — Configure DNS in Namecheap](#7-step-3--configure-dns-in-namecheap)
8. [Step 4 — Verify DNS Propagation & SSL](#8-step-4--verify-dns-propagation--ssl)
9. [Step 5 — Test the Live Site](#9-step-5--test-the-live-site)
10. [Step 6 — Cancel Namecheap Shared Hosting](#10-step-6--cancel-namecheap-shared-hosting)
11. [Troubleshooting](#11-troubleshooting)
12. [DNS Record Reference](#12-dns-record-reference)
13. [Rollback Plan](#13-rollback-plan)

---

## 1. Overview

### What you have today (mockup)

| Item | Mockup value | Real value (fill in) |
|---|---|---|
| Domain registrar | Namecheap | Namecheap |
| Apex domain | `vertexpartners.example` | `________________` |
| Subdomain (for site) | `www` | `________________` |
| Email provider | Google Workspace | Google Workspace |
| Email address | `hello@vertexpartners.example` | `________________` |
| Current hosting | Namecheap shared hosting (Stellar plan) | `________________` |
| Current site | A placeholder page at Namecheap | `________________` |
| Site framework | Next.js 14 (App Router) | Next.js 14 (App Router) |
| New hosting | Vercel (Hobby / Free tier) | `________________` |
| GitHub repo | `github.com/Not-Juicy/vertexpartners` | `________________` |

### What you'll have after this guide

| Item | After |
|---|---|
| Domain registrar | Namecheap (unchanged) |
| Email | Google Workspace (unchanged, still works) |
| Website hosting | Vercel (replaces Namecheap shared hosting) |
| Website URL | `www.vertexpartners.example` (or your subdomain) |
| SSL | Free auto-provisioned by Vercel |
| Cost | Saves the Namecheap shared hosting fee (~$2–10/month) |

### Why this works

A single domain can route different types of traffic to different services through DNS:

- **Email** is routed by `MX` records → Google Workspace handles it
- **Web traffic** is routed by `A` and `CNAME` records → Vercel handles it
- These record types coexist on the same domain without conflict

---

## 2. Mockup Data Reference

Throughout this guide, we use these mockup values. **Replace them with your real values** when executing.

```
APEX_DOMAIN    = vertexpartners.example
SUBDOMAIN      = www
FULL_DOMAIN    = www.vertexpartners.example
EMAIL_DOMAIN   = vertexpartners.example
EMAIL_USER     = hello
EMAIL_ADDRESS  = hello@vertexpartners.example
GITHUB_REPO    = github.com/Not-Juicy/vertexpartners
VERCEL_TEAM    = Not-Juicy's personal team
```

---

## 3. Architecture Diagram

```
                              ┌──────────────────────────────┐
                              │   Visitor opens browser      │
                              │   www.vertexpartners.example │
                              └──────────────┬───────────────┘
                                             │
                                             ▼
                  ┌──────────────────────────────────────────┐
                  │   DNS Lookup (Namecheap nameservers)    │
                  │   Resolves www → cname.vercel-dns.com   │
                  └──────────────┬───────────────────────────┘
                                 │
                                 ▼
                  ┌──────────────────────────────────────────┐
                  │   Vercel Edge Network (Global CDN)       │
                  │   Serves the Next.js site                │
                  │   Auto-provisions SSL                    │
                  └──────────────┬───────────────────────────┘
                                 │
                                 ▼
                  ┌──────────────────────────────────────────┐
                  │   Browser renders Vertex Partners site   │
                  └──────────────────────────────────────────┘


   ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─

   SEPARATELY (does not affect web hosting):

                  ┌──────────────────────────────────────────┐
                  │   Someone sends email to                 │
                  │   hello@vertexpartners.example           │
                  └──────────────┬───────────────────────────┘
                                 │
                                 ▼
                  ┌──────────────────────────────────────────┐
                  │   DNS MX records (unchanged)             │
                  │   → aspmx.l.google.com etc.              │
                  └──────────────┬───────────────────────────┘
                                 │
                                 ▼
                  ┌──────────────────────────────────────────┐
                  │   Google Workspace receives email        │
                  └──────────────────────────────────────────┘
```

---

## 4. Pre-Deployment Checklist

Before starting, confirm each item:

- [ ] Domain is registered at Namecheap (and not expired)
- [ ] Google Workspace is set up and email works (you can receive test email)
- [ ] DNS is currently managed at Namecheap (not Cloudflare or another provider)
- [ ] Subdomain `www` is already created in Namecheap (you mentioned this)
- [ ] Code is pushed to GitHub: `github.com/Not-Juicy/vertexpartners`
- [ ] Vercel account exists (sign up at https://vercel.com if not)
- [ ] GitHub account is `Not-Juicy` with admin access to the repo
- [ ] Vercel account is linked to GitHub account `Not-Juicy`

---

## 5. Step 1 — Deploy to Vercel

### Option A: Vercel Dashboard (recommended for first deploy)

1. Open https://vercel.com/new
2. Sign in with the GitHub account that owns the repo
3. Under **Import Git Repository**, find `Not-Juicy/vertexpartners`
4. Click **Import**
5. Configure the project:
   - **Project Name:** `vertex-partners` (or your preferred name)
   - **Framework Preset:** Next.js (auto-detected, leave as-is)
   - **Root Directory:** `./` (default, since the Next.js project is at the repo root)
   - **Build Command:** `next build` (default)
   - **Output Directory:** `.next` (default)
6. Click **Deploy**
7. Wait ~1 minute for the build to complete
8. You'll see a success screen with a URL like:
   ```
   https://vertex-partners-abc123.vercel.app
   ```
9. Click the URL to verify the site loads
10. **This URL is temporary** — we'll connect your real domain next

### Option B: Vercel CLI

```bash
# Install Vercel CLI (if not already)
npm install -g vercel

# Navigate to project
cd C:\Users\Asus\Desktop\vertexpartner\partner

# First-time deploy (will prompt for login)
vercel

# Answer the prompts:
# - Set up and deploy? Y
# - Which scope? <your-account>
# - Link to existing project? N
# - Project name? vertex-partners
# - In which directory is your code located? ./
# - Want to modify these settings? N

# Deploy to production
vercel --prod
```

### Verify

- [ ] Build completes without errors
- [ ] Vercel-provided URL loads and shows the Vertex Partners site
- [ ] All 8 pages work: `/`, `/about`, `/services`, `/process`, `/team`, `/insights`, `/case-studies`, `/contact`
- [ ] Hero image loads
- [ ] Logo images load
- [ ] Animations work (scrolling, hover effects, number counters)

---

## 6. Step 2 — Add the Subdomain in Vercel

1. In Vercel, go to your project dashboard
2. Click **Settings** → **Domains** (in the top nav)
3. In the **Domain** input field, type the full subdomain:
   ```
   www.vertexpartners.example
   ```
4. Click **Add**
5. Vercel will validate and show one of two states:

   **State A — "Valid Configuration"** (DNS already points to Vercel)
   - You're done! SSL will be auto-provisioned
   - Skip to Step 4

   **State B — "Invalid Configuration"** (DNS doesn't point to Vercel yet)
   - Vercel will display the exact record you need to add
   - It will look like:
     ```
     Type:   CNAME
     Name:   www
     Value:  cname.vercel-dns.com
     ```
   - Note this down and continue to Step 3

6. Also add the apex domain as a redirect (recommended):
   - Click **Add** again
   - Type: `vertexpartners.example` (no `www`)
   - Vercel will ask: "Would you like to add www.vertexpartners.example and redirect to it?" → **Yes**

### Screenshot reference (mockup)

```
┌─────────────────────────────────────────────────────────────┐
│ Vercel → vertex-partners → Settings → Domains               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Domains                                                    │
│  ┌─────────────────────────────────────────────┐           │
│  │ www.vertexpartners.example                   │  [Add]    │
│  └─────────────────────────────────────────────┘           │
│                                                             │
│  www.vertexpartners.example        ✓ Valid (after DNS)      │
│  vertexpartners.example            → Redirects to www        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 7. Step 3 — Configure DNS in Namecheap

### 3.1 — Locate your domain in Namecheap

1. Log in to https://www.namecheap.com
2. Go to **Domain List** (left sidebar)
3. Find `vertexpartners.example`
4. Click the **Manage** button on the right

### 3.2 — Verify DNS is at Namecheap

On the Manage page, check the **Nameservers** section:

- ✅ If it says **Namecheap BasicDNS** → DNS is at Namecheap, continue below
- ⚠️ If it shows `*.cloudflare.com` → DNS is at Cloudflare, see [Troubleshooting § 11.3](#113-cloudflare-dns-instead-of-namecheap)
- ⚠️ If it shows anything else → stop and check with Namecheap support

### 3.3 — Open Advanced DNS

1. Click the **Advanced DNS** tab
2. You'll see a list of existing records (don't delete anything yet)

### 3.4 — Review existing records (DO NOT DELETE)

You should see records like these (mockup example):

```
Type     Host     Value                                          TTL
─────────────────────────────────────────────────────────────────────────
MX       @        1 aspmx.l.google.com.                          Automatic
MX       @        5 alt1.aspmx.l.google.com.                     Automatic
MX       @        10 alt2.aspmx.l.google.com.                    Automatic
TXT      @        v=spf1 include:_spf.google.com ~all            Automatic
TXT      @        google-site-verification=abc123def456...      Automatic
CNAME    www      parkingpage.namecheap.com.                     Automatic   ← REPLACE THIS
```

**Critical:** The MX and TXT records are for Google Workspace. **Leave them alone.**

The `www` CNAME currently points to Namecheap's parking page. We'll replace it.

### 3.5 — Update the `www` CNAME record

#### If a `www` record already exists (most likely):

1. Find the row where:
   - **Type:** `CNAME Record`
   - **Host:** `www`
2. Click the pencil/edit icon on the right
3. Change the **Value** to: `cname.vercel-dns.com`
4. Click the green checkmark to save

#### If no `www` record exists:

1. Click **Add New Record**
2. Set:
   - **Type:** `CNAME Record`
   - **Host:** `www`
   - **Value:** `cname.vercel-dns.com`
   - **TTL:** `Automatic`
3. Click the green checkmark to save

### 3.6 — Final DNS state (mockup)

After your changes, the records should look like:

```
Type     Host     Value                                          TTL
─────────────────────────────────────────────────────────────────────────
MX       @        1 aspmx.l.google.com.                          Automatic
MX       @        5 alt1.aspmx.l.google.com.                     Automatic
MX       @        10 alt2.aspmx.l.google.com.                    Automatic
TXT      @        v=spf1 include:_spf.google.com ~all            Automatic
TXT      @        google-site-verification=abc123def456...      Automatic
CNAME    www      cname.vercel-dns.com.                          Automatic   ← UPDATED
```

**Important:** The MX records (for email) are unchanged. The only difference is the `www` CNAME now points to Vercel.

---

## 8. Step 4 — Verify DNS Propagation & SSL

### 4.1 — Check DNS propagation

DNS propagation can take 5 minutes to 24 hours, but usually completes in 5–30 minutes.

**Method 1: Vercel dashboard**
- Go to your project → **Settings** → **Domains**
- The status should change from "Invalid Configuration" to "Valid Configuration"
- This usually happens within minutes

**Method 2: Terminal/Command line**

```bash
# Check what www.vertexpartners.example resolves to
nslookup www.vertexpartners.example
# or
dig www.vertexpartners.example
```

You should see an answer pointing to a Vercel IP or `cname.vercel-dns.com`.

**Method 3: Online tools**
- https://dnschecker.org
- https://www.whatsmydns.net
- Enter: `www.vertexpartners.example`
- Type: `CNAME`
- Should show `cname.vercel-dns.com` propagated worldwide

### 4.2 — SSL certificate provisioning

Once DNS resolves, Vercel automatically provisions a free Let's Encrypt SSL certificate.

- [ ] Visit `https://www.vertexpartners.example` in a browser
- [ ] Look for the padlock icon in the address bar
- [ ] SSL is usually active within 1–5 minutes after DNS resolves
- [ ] Vercel dashboard will show a green ✓ next to the domain

### 4.3 — Troubleshooting propagation

If DNS hasn't propagated after 1 hour:

1. **Clear your local DNS cache:**
   ```bash
   # Windows
   ipconfig /flushdns
   ```
2. **Try a different network** (mobile data, different Wi-Fi) — your local cache may be stale
3. **Try in incognito/private browsing** mode
4. **Verify the DNS record** in Namecheap Advanced DNS is saved correctly
5. **Wait** — propagation can occasionally take up to 24 hours

---

## 9. Step 5 — Test the Live Site

Once DNS resolves and SSL is active, test thoroughly:

### 9.1 — Basic functionality

- [ ] `https://www.vertexpartners.example` loads (HTTPS, padlock visible)
- [ ] HTTP (no `s`) redirects to HTTPS automatically
- [ ] `https://vertexpartners.example` (no `www`) redirects to `https://www.vertexpartners.example`

### 9.2 — All pages

- [ ] Home page (`/`)
- [ ] About (`/about`)
- [ ] Services (`/services`)
- [ ] Process (`/process`)
- [ ] Team (`/team`)
- [ ] Insights (`/insights`)
- [ ] Case Studies (`/case-studies`)
- [ ] Contact (`/contact`)
- [ ] 404 page (try `/nonexistent`)

### 9.3 — Visual & interactive

- [ ] Logo images load (Logo1 in nav, Logo2 in footer)
- [ ] Hero image loads (Unsplash business meeting)
- [ ] Team photos load
- [ ] Stat numbers animate when scrolled into view
- [ ] Hover effects work on buttons and cards
- [ ] Mobile menu opens and closes
- [ ] Scroll progress bar at top works
- [ ] Section reveals animate in

### 9.4 — Critical — Google Workspace email

**Crucial test:** make sure email still works.

- [ ] Send a test email **to** `hello@vertexpartners.example` from another account (Gmail, Outlook, etc.)
- [ ] Email arrives in your Google Workspace inbox
- [ ] Send a test email **from** your Google Workspace account
- [ ] Email is delivered successfully
- [ ] Check spam folder if not received
- [ ] Try sending to a Gmail or Outlook account to verify outbound

### 9.5 — Performance

- [ ] Vercel Analytics (if enabled) shows good Core Web Vitals
- [ ] Page loads in < 2 seconds on a normal connection
- [ ] No console errors in browser DevTools

---

## 10. Step 6 — Cancel Namecheap Shared Hosting

**Only do this after Steps 1–5 are fully verified.**

### Why wait?

If you cancel Namecheap shared hosting before the new Vercel site is live, you risk:
- Email temporarily stopping (if MX records are tied to Namecheap hosting)
- Loss of access to any files you haven't backed up
- A gap where the domain shows nothing

### 10.1 — Back up existing site (if any)

1. Log into Namecheap cPanel
2. Go to **File Manager**
3. Download all files in `public_html/`
4. Go to **Backups** → **Download a Full Website Backup**
5. Save the backup to your local machine
6. If there's a database (WordPress etc.):
   - Go to **phpMyAdmin**
   - Export all databases as SQL

### 10.2 — Cancel hosting

1. In Namecheap, go to **Hosting List** (left sidebar)
2. Find your hosting plan (e.g. Stellar)
3. Click **Cancel** or **Manage** → look for cancellation option
4. Note the end date of your paid term
5. If still in paid term, you'll keep hosting until the end date (good — gives you a fallback)
6. Once the term ends, hosting stops automatically

### 10.3 — What to keep vs cancel

| Item | Keep | Cancel |
|------|------|--------|
| Domain registration | ✅ | |
| Shared hosting | | ✅ |
| Email (Google Workspace) | ✅ | (separate billing) |
| SSL at Namecheap | | ✅ (Vercel handles SSL now) |

---

## 11. Troubleshooting

### 11.1 — "Invalid Configuration" in Vercel after 1+ hours

**Symptoms:** Vercel still shows red ✗ next to your domain.

**Fix:**
1. Verify the DNS record in Namecheap:
   - Type must be `CNAME Record` (not `CNAME` URL redirect)
   - Host must be exactly `www` (not `www.vertexpartners.example`)
   - Value must be exactly `cname.vercel-dns.com` (with the dot at the end is fine too)
2. Wait 30 more minutes (some DNS providers are slow)
3. Click the refresh button in Vercel domains panel
4. Try `nslookup www.vertexpartners.example` from your computer to verify

### 11.2 — SSL certificate not provisioning

**Symptoms:** Domain works but shows "Not Secure" warning.

**Fix:**
1. Wait 5–10 minutes after DNS resolves (SSL takes a moment)
2. Check Vercel domains panel for SSL status
3. If still not working after 1 hour, try removing and re-adding the domain in Vercel

### 11.3 — Cloudflare DNS instead of Namecheap

**Symptoms:** When checking nameservers in Namecheap, you see `*.cloudflare.com` instead of Namecheap BasicDNS.

**Why this matters:** If Cloudflare is in front, you need to:
- Either move DNS back to Namecheap (set nameservers to Namecheap BasicDNS)
- Or add the records in Cloudflare instead

**If keeping Cloudflare:**
1. Log into Cloudflare → select your domain → **DNS** → **Records**
2. Add a `CNAME` record:
   - **Type:** CNAME
   - **Name:** `www`
   - **Target:** `cname.vercel-dns.com`
   - **Proxy status:** **DNS only** (gray cloud icon, NOT orange/proxied)
3. The orange "Proxied" setting breaks Vercel SSL. Must be gray "DNS only".

### 11.4 — Old Namecheap parking page still showing

**Symptoms:** Even after the DNS change, you see Namecheap's default parking page.

**Fix:**
1. The old `www` CNAME record may still be there. Edit it (not add a new one).
2. Make sure there's only ONE `www` CNAME record in Namecheap DNS.
3. If there are multiple `www` records, delete the old one.

### 11.5 — Email stopped working after the change

**Symptoms:** Can't send or receive email at `hello@vertexpartners.example`.

**This should NOT happen** if you followed the guide correctly (we only changed the `www` CNAME, not MX records).

**Fix if it does happen:**
1. Go to Namecheap Advanced DNS
2. Verify MX records are still there:
   ```
   MX @ 1 aspmx.l.google.com.
   MX @ 5 alt1.aspmx.l.google.com.
   ```
3. If missing, re-add them
4. Wait 30 minutes for propagation
5. Test email again

### 11.6 — "Too many redirects" error

**Symptoms:** Browser shows "ERR_TOO_MANY_REDIRECTS" or similar.

**Fix:**
1. In Vercel domains panel, check the redirect setting for the apex domain
2. Make sure `vertexpartners.example` is set to redirect to `www.vertexpartners.example` (not a loop)
3. Don't have both domains pointing to each other

### 11.7 — Local cache showing old version

**Symptoms:** Friends see the new site, but your browser shows the old one.

**Fix:**
1. Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
2. Clear browser cache
3. Try incognito/private browsing
4. Flush DNS: `ipconfig /flushdns` (Windows)

---

## 12. DNS Record Reference

### Final DNS state at Namecheap (mockup)

```
┌──────────┬────────┬────────────────────────────────────────┬──────────────┐
│ Type     │ Host   │ Value                                  │ Purpose      │
├──────────┼────────┼────────────────────────────────────────┼──────────────┤
│ MX       │ @      │ 1 aspmx.l.google.com.                  │ Google email │
│ MX       │ @      │ 5 alt1.aspmx.l.google.com.             │ Google email │
│ MX       │ @      │ 10 alt2.aspmx.l.google.com.            │ Google email │
│ MX       │ @      │ 20 alt3.aspmx.l.google.com.            │ Google email │
│ MX       │ @      │ 30 alt4.aspmx.l.google.com.            │ Google email │
│ TXT      │ @      │ v=spf1 include:_spf.google.com ~all    │ SPF auth     │
│ TXT      │ @      │ google-site-verification=abc123...     │ Verify GWS   │
│ CNAME    │ www    │ cname.vercel-dns.com.                  │ Vercel site  │
└──────────┴────────┴────────────────────────────────────────┴──────────────┘
```

### What each record does

| Record | Why it's there | What breaks if removed |
|--------|----------------|----------------------|
| `MX @ → Google` | Routes incoming email to Google servers | You stop receiving email |
| `TXT @ → v=spf1...` | Lets Google send email on your behalf | Your sent emails may go to spam |
| `TXT @ → google-site-verification` | Proves to Google you own the domain | Google Workspace stops working |
| `CNAME www → cname.vercel-dns.com` | Routes web traffic to Vercel | Site stops loading on www |

**None of these conflict with each other.** They handle different types of traffic.

---

## 13. Rollback Plan

If something goes catastrophically wrong and you need to go back to Namecheap shared hosting:

### Quick rollback (within 5 minutes)

1. Log into Namecheap → **Domain List** → **Manage** → **Advanced DNS**
2. Edit the `www` CNAME record
3. Change **Value** from `cname.vercel-dns.com` back to whatever it was before (e.g. `parkingpage.namecheap.com` or your old host)
4. Save
5. Wait 5–30 minutes for DNS to revert
6. Old site is back

### If you need to go deeper

- Email is unaffected by the `www` CNAME change, so email always works
- The Vercel deployment is not deleted — you can switch back to it any time by reverting the DNS
- Your code is safe on GitHub

---

## Appendix A — Glossary

| Term | Definition |
|------|------------|
| **Apex domain** | The bare domain: `vertexpartners.example` (no `www` or other prefix) |
| **Subdomain** | A prefix on the domain: `www.`, `blog.`, `partners.`, etc. |
| **DNS** | Domain Name System — translates domain names to IP addresses |
| **Nameserver** | A server that answers DNS queries for your domain |
| **A record** | Points a domain to an IP address (e.g. Vercel's `76.76.21.21`) |
| **CNAME record** | Points a domain to another domain name (e.g. `www` → `cname.vercel-dns.com`) |
| **MX record** | Mail Exchange — routes email to the correct mail server |
| **TXT record** | Text record — used for verification and email authentication (SPF, DKIM) |
| **SSL/TLS** | Encrypts web traffic (the padlock in the browser) |
| **Vercel Edge Network** | Vercel's global CDN — serves your site from data centers near your visitors |
| **DNS propagation** | The time it takes for DNS changes to spread across the internet |
| **Let's Encrypt** | Free SSL certificate provider, used by Vercel |

## Appendix B — Useful tools

| Tool | URL | Purpose |
|------|-----|---------|
| DNS Checker | https://dnschecker.org | Check DNS propagation worldwide |
| What's My DNS | https://www.whatsmydns.net | Another DNS propagation checker |
| SSL Checker | https://www.sslshopper.com/ssl-checker.html | Verify SSL certificate |
| MX Toolbox | https://mxtoolbox.com | Check MX records and email health |
| Vercel Status | https://vercel-status.com | Check if Vercel is having issues |

## Appendix C — Mockup summary

```
DOMAIN:           vertexpartners.example
SUBDOMAIN:        www
FULL DOMAIN:      www.vertexpartners.example
EMAIL:            hello@vertexpartners.example
GITHUB:           github.com/Not-Juicy/vertexpartners
VERCEL PROJECT:   vertex-partners
NEW DNS CNAME:    www → cname.vercel-dns.com
EMAIL (GWS):      unchanged MX records
```

---

**End of document.**

For questions or issues, contact the engineering team or refer to the Vercel documentation at https://vercel.com/docs.
