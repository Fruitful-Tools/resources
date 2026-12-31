# Publishing and recovery

The site is served at [resources.fruitful-tools.com](https://resources.fruitful-tools.com/) by Cloudflare Worker `fruitful-tools-resources`. The production source is this repository. [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) is the only validation, publishing and rollback entry point and calls [publishing-workflows](https://github.com/schwannden/publishing-workflows) at the reviewed commit `ed77b11b8d6599d98079d6de31b417e72bef3b76`. Update all five references together after reviewing the workflow and its fixtures.

## Release

- Pull requests run read-only validation with no deployment secrets. Review browser evidence and dependency changes before merging.
- A push to `main` validates the merged commit once and builds `dist/` with `npm run validate`. Only the artifact sealed by that run is eligible for deployment to `fruitful-tools-resources`; failed builds cannot publish even if `dist/` contains files.
- The deploy job runs under the per-Worker release lock and the caller workflow concurrency group, verifies the source commit, current `main`, provenance and active deployment before promoting one immutable version, then checks HTTPS, the homepage digest, a primary asset, the release marker, a missing path and every `checks.json` route.
- Map `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as Actions secrets. Use an account-owned Editor token restricted to this existing Worker. Only release and recovery receive them. Routine releases do not manage DNS, routes, custom domains or preview URLs. Keep `workers_dev` and `preview_urls` disabled in `wrangler.json`.
- Keep this workflow the only writer. Do not add direct `wrangler deploy` scripts, alternate deployment workflows, or external editors or hosting integrations that write to `main` or deploy the Worker. Configure the repository's branch protection so `main` requires a pull request and passing validation. Run any future automated dependency updates through pull requests.

## Verification

Inspect the Actions summary for the source commit, workflow commit, manifest digest, previous and requested versions, active deployment, HTTPS result and recovery outcome. Keep the run ID and verified version together. Locally, `npm run validate` covers formatting, types, unit checks, build inspection by the reusable workflow and browser behavior; verify the deployed hostname over HTTPS after release. After a verified release or restore, the `record` and `record-restore` jobs record a GitHub deployment in the `production` environment with the site link and run log link; those jobs have `deployments: write` and no Cloudflare secrets.

## Restore a verified Worker version

1. Pause merges. Confirm the active deployment ID and select an available version with a verification receipt from a successful `main` release. Previous uploads alone and expired receipts are not enough.
2. On the Actions page run **Fruitful Resources checks and publishing** on **main**. Enter `fruitful-tools-resources` as **worker**, the active deployment ID as **deployment**, the desired version ID as **version** and the successful `main` run ID holding its receipt as **run**.
3. Check the new deployment, the HTTPS verification output and the public pages. Stop on conflicting changes or failed recovery. Repair the source through a pull request before resuming publication.

## Operational boundary

Creating the Worker, binding `resources.fruitful-tools.com`, DNS changes, secrets provisioning and retention decisions are owner tasks outside this repository. Other hostnames and redirects are managed separately and are not part of this Worker configuration. For a binding failure, stop concurrent deployments, restore only the affected records from the operator's private record, and verify TLS and content before declaring recovery.
