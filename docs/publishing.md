# Publishing and recovery

The site is served at [resources.fruitful-tools.com](https://resources.fruitful-tools.com/) by Cloudflare Worker `fruitful-tools-resources`. The production source is this repository. [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) is the only validation, publishing and rollback entry point and calls [publishing-workflows](https://github.com/schwannden/publishing-workflows) at the reviewed commit `13b4e31d2174bdd7fa22aca65d45f10e049f7336`. Update all five references together after reviewing the workflow and its fixtures.

## Release

- Pull requests use the `astro` profile for read-only validation without deployment secrets. Review the staged Worker checks, the browser evidence artifact and dependency changes before the owner merges.
- A push to `main` validates the merged commit and builds `dist/` with `npm run validate`. Only the production artifact sealed by that run is eligible for deployment to `fruitful-tools-resources`. A failed build cannot publish. The Word Counter fixtures stay outside the release.
- The production workflow passes `ga-id: G-HXYDXB9JTV` for `resources.fruitful-tools.com`. The reusable workflow exposes it only to trusted main builds. Pull request validation builds without a measurement ID and ships no consent UI or analytics code.
- The deploy job runs under the per-Worker release lock and the caller workflow concurrency group, verifies the source commit, current `main`, provenance and active deployment before promoting one immutable version, then checks HTTPS, the homepage digest, a primary asset, the release marker, a missing path and every `checks.json` route.
- Map `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as Actions secrets. Use an account-owned Editor token restricted to this existing Worker. Only release and recovery receive them. Routine releases do not manage DNS, routes, custom domains or preview URLs. Keep `workers_dev` and `preview_urls` disabled in `wrangler.json`.
- Keep this workflow the only writer. Do not add direct `wrangler deploy` scripts, alternate deployment workflows, or external editors or hosting integrations that write to `main` or deploy the Worker. Configure the repository's branch protection so `main` requires a pull request and passing validation. Run any future automated dependency updates through pull requests.

## Verification

Inspect the Actions summary for the source commit, workflow commit, manifest digest, previous and requested versions, active deployment, HTTPS result and recovery outcome. Keep the run ID and verified version together. The reusable workflow inspects the staged artifact and serves it over local HTTP after [validation](testing.md). After verified publication or recovery, the corresponding `record` or `record-restore` job writes a GitHub deployment to the `production` environment with site and run links. Only these recording jobs have `deployments: write`. They receive no Cloudflare credentials.

After the owner's release, verify the following on HTTPS.

1. Compare `/_release.json` with the Actions result. Check both homepages, both Chronicle pages, both Scribal Tradition pages, both Bible Reading homepages, the sitemap, `robots.txt`, `llms.txt`, the favicon, social images and a missing path. Confirm the two prayer links reach the intended services.
2. Test Chronicle at `/chronicle/` and `/en/chronicle/?view=graph`. Follow the language switcher and return to `#tools-section`. Confirm the existing home redirect preserves the path and query and the browser lands on the requested fragment.
3. Test Bible Reading at `/bible-reading/?view=week&date=2026-03-04` and `/en/bible-reading/?view=month&date=2026-02-01`. Open a reading dialog and a Lent dialog, try a Chinese book page and its audio player, keep the query through the language switcher and return to `#tools-section`. On `/bible-reading/2025/` and `/en/bible-reading/2025/?view=month&date=2025-02-01`, open a month card, check both images load, step to the previous and next month, and confirm the credits at the bottom of the year view.
4. Accept, decline and reopen the consent notice from **Analytics settings**. Confirm no gtag request runs before acceptance, GPC and DNT suppress the notice, and reported URLs omit query strings and fragments.
5. In a signed-out browser, follow **Sign in** from `/en/chronicle/?view=graph#main-content`. Use an approved account. Confirm the localized return URL, graph view, display name or fallback and hosted account link. Sign out on the account page and revisit Resources. Check the status in both languages. Keep session responses, cookies and identifying information out of screenshots and logs.

## Restore a verified Worker version

1. Pause merges. Confirm the active deployment ID and select an available version with a verification receipt from a successful `main` release. For recovery from the initial Astro migration use the [last verified Vite directory release](https://github.com/Fruitful-Tools/resources/actions/runs/52951226719) if it is still the verified predecessor. Confirm availability and receipt validity first.
2. On the Actions page run **Fruitful Resources checks and publishing** on **main**. Enter `fruitful-tools-resources` as **worker**, the active deployment ID as **deployment**, the desired version ID as **version** and the successful `main` run ID holding its receipt as **run**.
3. Check the resulting deployment, HTTPS verification, the public pages for the restored version and the home redirect. The earlier directory has one homepage with a client-side language switch. Stop on conflicting changes or failed recovery. Revert or repair the framework through a pull request before resuming publication.

## Operational boundary

Creating the Worker, binding `resources.fruitful-tools.com`, DNS changes, secrets provisioning and retention decisions are owner tasks outside this repository. Other hostnames and redirects are managed separately and are not part of this Worker configuration. For a binding failure, stop concurrent deployments, restore only the affected records from the operator's private record, and verify TLS and content before declaring recovery.
