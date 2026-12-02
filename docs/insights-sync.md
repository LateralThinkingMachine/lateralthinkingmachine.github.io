# Refreshing Insights

The **Validate and refresh Insights** workflow imports editions from the five official RSS endpoints configured in `scripts/sync-publications.py`. The Medium author feed and the two Medium publication feeds overlap. Medium editions share a key based on the story ID and keep the earliest observed publication time. Zenn, note and Medium article links must match the configured accounts. First-party research is collected by the static build. X posts require editorial verification.

The workflow runs at minute 17 of every sixth UTC hour. To refresh after publishing, select **Actions → Validate and refresh Insights → Run workflow** on `main`, or run `gh workflow run insights-sync.yml --ref main`. A push that changes the synchronizer or its workflow on `main` also exercises the full refresh. Pull requests run the read-only build and test job.

## Editorial changes

- Add verified X posts to `scripts/publications.json`. Keep the original URL, publication timestamp and language. An editorial label can describe a short post. Preserve the post's wording when using a quotation.
- Curated entries keep their title, description, link and language. A verified date recorded to the day gains UTC precision when the feed confirms that day. Check the workflow log for curated titles that differ from the source.
- Entries imported with `"source": "rss"` follow source title, description and URL corrections. They retain their topic, type, collection, work ID and assigned language. Change `source` to `editorial` to take ownership of a title or description. Edit a verified publication date directly when a publisher confirms the original date was wrong. New entries use `und` until an item declares a supported language tag or an editor verifies it.
- Feed omission preserves the archived edition. Check a broken link against the account or publication and correct its URL when the article has moved. For a confirmed withdrawal, remove the row from the registry in the same change and add its platform and URL to a JSON array at `scripts/publication-withdrawals.json`. For example, use the shape `[{"platform":"medium","url":"<verified original article URL>"}]`. The sync also suppresses Medium aliases sharing the withdrawn story ID.
- Run `python3 scripts/sync-publications.py`, `node scripts/build.mjs`, `node --test tests/*.test.cjs` and `python3 -m unittest discover -s tests -p 'test_sync_publications.py'` to check a local change. Only the synchronizer requires live feeds.

## Deployment and recovery

A failed source request or malformed feed leaves the registry intact and fails the refresh. Check the affected endpoint and its account link in the Actions log, then rerun the workflow after recovery. A clean refresh preserves already collected editions, updates the registry atomically and regenerates all pages. A fast-forward push publishes the validated files together. If another editor has advanced `main`, the push fails and a fresh dispatch picks up both changes.

The Pages job uses a separate token with Pages write access and read-only repository contents. It confirms the existing branch-based publishing source, requests a build when Pages is behind, and compares the live Insights HTML with the checked-out revision. When both the registry and Pages are current, the workflow creates no commit or deployment. Rerunning after a failed Pages request retries publication of the existing commit. A newer `main` supersedes the older run. See [branch-based publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and the [Pages builds API](https://docs.github.com/en/rest/pages/pages#request-a-github-pages-build).

To roll back a refresh, revert its commit on `main` through the ordinary repository review process. Correct or suppress the source entry before the next scheduled run. A revert of the release merge removes the workflow and all Insights integration together.
