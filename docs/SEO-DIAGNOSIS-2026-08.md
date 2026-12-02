# Why Google impressions fell on 2026-08-22 (diagnosis, 2 Dec 2026)

Short version: this is not a technical block. Googlebot can fetch the pages, robots.txt allows
everything, nothing returns `noindex`, and most sampled pages are **indexed**. They stopped being
*shown*. The drop started on 18 Aug, the first day of Google's **August 2026 spam update**
(18 Aug 09:27 to 21 Aug 01:49 US/Pacific, [status dashboard](https://status.search.google.com/incidents/LEubPCm2octf2uMqCFKE)),
and finished the day after it ended. The site's profile matches what spam updates target ("scaled
content": about 600 templated tool pages added in three days). Search Console's "0 of 1320 indexed"
for the sitemap is a field Google stopped filling in 2019, not a real count.

## Evidence

### Daily impressions (Search Console, property `https://adawaty.tools/`)

| Date | Impressions | Clicks | Avg position |
|---|---|---|---|
| 08-12 to 08-17 | 161-333/day | 0-2 | 74-80 |
| 08-18 (spam update starts) | 128 | 2 | 70 |
| 08-19 | 72 | 4 | 53 |
| 08-20 | 81 | 2 | 65 |
| 08-21 (update ends 01:49 PT) | 69 | 1 | 68 |
| 08-22 | 5 | 0 | 72 |
| 08-23 to 12-01 | 0-2/day | ~0 | - |

The decline began on 18 Aug, two days **before** the hosting move (below), so the move can't be the
main cause. In 12-21 Aug, desktop got 1,669 impressions at position 79 (2 clicks) and mobile 106 at
position 16 (9 clicks). Both went to about zero.

### URL Inspection (API, 2 Dec 2026), 41 URLs

- **Indexed, PASS, robots ALLOWED, fetch SUCCESSFUL, Google canonical = our canonical (32):**
  - Key pages: home, `/all-tools/`, `/categories/pdf/`, `/best/best-free-audio-tools/`.
  - 21 of the 23 tools edited in 0.5.155.
  - `video-splitter`.
  - A random sample: json-string-escaper, attendance-calculator, audio-trimmer,
    csp-header-generator, bass-booster, text-to-handwriting.
  - Last crawls run from Aug to 24 Nov, so Googlebot kept crawling successfully after 22 Aug.
- **Discovered - currently not indexed:**
  - The `/en/` pages: `/en/`, `/en/tools/percentage-calculator/`, `/en/categories/pdf/`,
    `/en/tools/data-transfer-time-calculator/`. They were added in 0.5.154 on 1 Dec, so this is
    expected for now.
  - Two tools: `zip-files-creator`, `polynomial-evaluator`.
- **URL is unknown to Google:**
  - `/tools/calorie-deficit-calculator/` (it had 19 impressions earlier, probably on the old `www` URL).
  - `/en/tools/video-splitter/`.
- `/tools/video-audio-remover/`: "Alternate page with proper canonical tag". Google's last crawl was
  6 Aug, when the page's canonical was still `https://www.adawaty.tools/...`. The canonical is the
  apex now, and this corrects itself on the next crawl.
- The breadcrumb rich result shows "Unnamed item" with verdict PASS. Live JSON-LD has a named item for
  every crumb. That label is how Search Console lists the BreadcrumbList itself, not an error.

### Live checks as Googlebot (smartphone UA, curl, 2 Dec 2026)

- These return `200` with no `x-robots-tag` header: `/`, `/robots.txt`, `/sitemap.xml`,
  `/tools/pdf-merge/`, `/en/tools/pdf-merge/` and `/tools/calorie-deficit-calculator/`.
- The canonical is the apex, and hreflang ar/en/x-default is correct.
- `robots.txt` has been `User-agent: * / Allow: /` plus the sitemap line for the whole of git history.
  No `noindex` or `X-Robots-Tag` has ever been in the repo.
- Paths without a trailing slash, and `index.html`, get a `307` to the slash URL (Workers static
  assets behaviour). Internal links and the sitemap all use the slash form, so this doesn't matter.
- Unknown paths return `404`. Since the Workers move, the body is empty: the `404.html` page isn't
  served (see the open items).

### Hosting timeline (git, Cloudflare API, Certificate Transparency logs)

| When (UTC) | What |
|---|---|
| 25-27 Jul | Repo created. About 580 tool pages committed in three days (61, 340, 179). |
| 1 Aug | Domain `adawaty.tools`, Cloudflare zone created. Canonicals on `www`. |
| 8-10 Aug | About 160 more tools. Canonicals switch to the apex (`0bf4a1deb`, 10 Aug). |
| 18-21 Aug | Google's August 2026 spam update. |
| 20 Aug 13:24 | Worker `adawaty` created in the dashboard. First real asset deploy at 19:49. |
| 21 Aug 07:20 | New Google Trust Services certificates for the apex (Workers custom domain attached). |
| 21 Aug 08:18 | Proxied `AAAA @ 100::` record created. |
| 22 Aug | Impressions about 0. |
| 25 Aug | `wrangler.jsonc` committed. |

During the switch, the site may have served Cloudflare's default "Hello World" Worker or failed for a
few hours. There is no log to check: the Cloudflare token has no analytics, audit-log or Workers build
log access. A few hours of errors don't keep a site out of results for three months, and crawls since
then succeed.

### Search Console property and sitemap

- The original property is the URL-prefix `https://adawaty.tools/` (left in place). On 2 Dec 2026
  `sc-domain:adawaty.tools` was added so `www` and every host can appear in one property. It is
  still `siteUnverifiedUser`: the Search Console connector can add the property but cannot fetch a
  DNS verification token or complete verification. The sitemap has not been submitted to it yet.
- First data is from 2026-08-03. The API does not expose when the property was created.
- Sitemap `https://adawaty.tools/sitemap.xml`: 1,320 URLs submitted, 0 errors, 0 warnings. The
  `indexed: 0` value is `contents[].indexed`, which is documented as "Deprecated; do not use" and
  hasn't been filled since 2019
  ([API reference](https://developers.google.com/webmaster-tools/v1/sitemaps),
  [Google blog, Aug 2019](https://developers.google.com/search/blog/2019/08/minor-cleaning-up-in-search-console-api)).
  The real numbers are in the Search Console **Pages** report (UI only).

### Cloudflare (read-only)

- Security level `medium`, Browser Integrity Check on, WAF off. Google's verified crawlers pass these
  by default.
- No page rules and no Worker routes. The custom domain `adawaty.tools` points to the Worker `adawaty`.
- With the wider token scopes (2 Dec 2026, later in the day):
  - **Bot Fight Mode: off** (`fight_mode: false`), JS detections off, AI-bot, content-bot and crawler
    protection all `disabled`, robots.txt management off.
  - **Rulesets**: only Cloudflare's managed free ruleset, response firewall and DDoS L7 defaults.
    No custom WAF rules, no rate-limit rules, no config rules, no IP access rules, no UA rules, no
    lockdowns. Nothing in the zone is set up to challenge or block Googlebot.
  - **Security / firewall events: not available.** The GraphQL dataset
    (`firewallEventsAdaptiveGroups`) returns "zone does not have access" on this plan, so Googlebot
    events for 20-22 Aug can't be read. Hourly analytics only go back 3 days.
  - **Daily analytics (`httpRequests1dGroups`) start on 2026-08-21.** Nothing before that date, which
    means this zone carried no traffic for the apex until the Workers custom domain went on.
    Requests/day from 21 Aug: 2,000 (21 Aug), 1,256 (22 Aug), 2,556 (23 Aug), then about 600-3,500
    through Nov.
  - 22 Aug had 4 requests answered 403 (4 "threats"), 738 404s of 1,256 requests. 404s stay at
    roughly 10-60% of daily requests (spikes of 1,000-1,800 on some days), which looks like bots
    probing paths. The data can't say whether any of it is Googlebot. The only 5xx responses since
    21 Aug: 2 x 502 on 19 Nov, and 522s on `www` (560 on 1 Dec, 10 on 2 Dec), all fixed by the
    redirect below.
  - Conclusion: no evidence that Cloudflare security settings are blocking Google. Bot Fight Mode is
    off, and the 403s are a handful per day.
- **`www` redirect added 2 Dec 2026**: rule `c0e0bbbe950d4efbb1ae869c2cc78227`, 301 to the apex with
  path and query kept. Verified with curl: `https://www.adawaty.tools/` -> `301 https://adawaty.tools/`;
  `https://www.adawaty.tools/tools/video-splitter/?x=1` ->
  `301 https://adawaty.tools/tools/video-splitter/?x=1`.

### Duplicate copies of the site (all with canonical tags pointing to the apex)

- `https://abdelaziz-maysara-hm.github.io/adawaty/`: retired (Pages disabled; `deploy.yml` replaced
  by a validate-only workflow).
- `https://adawaty.abdelazizmaysara4.workers.dev/`: retired (`workers_dev: false`).
- `https://www.adawaty.tools/` returned 522 at the time of the first check (proxied CNAME and no redirect
  rule). It now 301-redirects to the apex.

## Ranked causes

1. **August 2026 spam update, scaled-content pattern (most likely).** The timing matches to the day:
   the decline starts on day 1 and is complete the day after rollout ends. Pages stay indexed but are
   no longer shown, which is how a site-level demotion looks. About 600 near-template pages in three
   days, with FAQs that were identical across tools until 0.5.151, is the pattern this kind of update
   looks for.
2. **The peak was mostly not real demand.** 94% of peak impressions were desktop at position 79 (page
   eight), with almost no clicks. That looks like a new site being tested in results, or rank-tracker
   impressions. The real baseline (mobile, position about 16) was about 10 impressions a day.
3. **Hosting move to Workers on 20-21 Aug (contributing at most).** It happened during the decline, not
   before it, and crawls succeed since. It can't be ruled out as a short-term factor without
   Cloudflare logs.
4. **Minor:**
   - Old `www` canonicals (crawled early Aug, `www` now returns 522).
   - Duplicate hosts.
   - The new `/en/` pages are not crawled yet.

## What to do

- Search Console UI:
  - **Security & Manual actions -> Manual actions**: confirm there is none. The API can't read it.
  - **Pages** report: indexed vs not indexed, and why.
  - **Settings -> Crawl stats**: response codes and host status for 20-22 Aug.
- Don't add more templated tools for now. Improve the pages that already exist: per-tool copy and FAQ
  (as in 0.5.155), real examples, and merging near-duplicate tools. Consider `noindex` or merging for
  the weakest pages. A site-level spam signal is usually reassessed over months, after the pattern
  is gone.
- Cloudflare dashboard: Security -> Events is the only way to see Googlebot events, if the plan
  keeps any history for 20-22 Aug (the API says the free plan has no access to that dataset).
- Optional:
  - Finish verifying `sc-domain:adawaty.tools` in the Search Console UI (DNS TXT), then submit
    `https://adawaty.tools/sitemap.xml` to that property. The connector cannot issue the token.
