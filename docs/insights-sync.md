# Refreshing Insights

The **Validate and refresh Insights** workflow checks Zenn, X, Medium and note every four hours. Scheduled times in Japan are **01:17, 05:17, 09:17, 13:17, 17:17 and 21:17 JST**. The UTC schedule is `17 */4 * * *`. GitHub queues scheduled jobs, and a publisher's feed may take time to show a new article. First-party research enters Insights through the static build.

To refresh after publishing, select **Actions → Validate and refresh Insights → Run workflow** on `main`, or run `gh workflow run insights-sync.yml --ref main`. Changes to the importer, X adapter, public-card verifier or workflow on `main` also trigger a refresh. Pull requests run the read-only build and tests.

## Publication sources

| Platform | Discovery and identity |
| --- | --- |
| Zenn | Read the author’s [article feed](https://zenn.dev/atopos/feed). For each new article, fetch its public page without signing in and confirm its canonical URL. A feed entry awaiting confirmation appears as pending in the job summary. Other confirmed articles can publish immediately. |
| X | Read original posts from the public `@AtoposDB` timeline, excluding replies and reposts. Each run starts after the newest post or edit ID in the registry, including curated posts. Older posts can be added editorially. An edited post keeps its original permalink. |
| Medium | Read the author feed and both publication feeds. Treat the three feeds as one source, deduplicate by story ID, and keep the earliest observed publication time. |
| note | Read the [author RSS feed](https://note.com/atoposdb/rss) and accept article URLs belonging to `atoposdb`. |

To enable X discovery, set the repository Actions secret `X_BEARER_TOKEN` under **Settings → Secrets and variables → Actions**. Use an X app bearer token with access to user lookup and the user posts timeline. The workflow passes it only to the collection step. Without the secret, the summary marks X as `unconfigured`, keeps archived posts and refreshes the other platforms. A configured credential rejected by X is a source failure. [X user posts endpoint](https://docs.x.com/x-api/users/get-posts)

## Editorial changes

- To curate an X post directly, add its verified original URL, publication timestamp and language to `scripts/publications.json`. An editorial label can describe a short post. Preserve the post's wording when using a quotation.
- Curated entries keep their title, description, link and language. A verified date recorded to the day gains UTC precision when the feed confirms that day. Check the workflow log for curated titles that differ from the source.
- For entries marked `rss` or `x-api`, a new observation can update the title, description and URL. Entries retain their topic, type, collection, work ID and assigned language. Change `source` to `editorial` to take ownership of a title or description. Edit a verified publication date directly when a publisher confirms the original date was wrong. New entries use `und` until an item declares a supported language tag or an editor verifies it.
- Feed omission preserves the archived edition. Check a broken link against the account or publication and correct its URL when the article has moved. For a confirmed withdrawal, remove the row from the registry in the same change and add its platform and URL to a JSON array at `scripts/publication-withdrawals.json`. For example, use the shape `[{"platform":"medium","url":"<verified original article URL>"}]`. The sync also suppresses Medium aliases sharing the withdrawn story ID.
- Run `python3 -m unittest discover -s tests -p 'test_*.py'`, `node scripts/build.mjs` and `node --test tests/*.test.cjs` to check a local change offline. To exercise production discovery locally, run `python3 scripts/sync-publications.py --scheduled --report /tmp/insights-sync.json`. This writes any collected changes to the local registry. The script's default mode checks RSS sources as one group.

## Deployment and recovery

Open the **refresh** job summary to see how many editions each platform reported, added or updated. For Zenn, the summary lists the URLs still awaiting public confirmation and the reason for each one. The next run retries pending entries that remain in the feed. If an article is missing from discovery altogether, compare the publisher’s feed with its public article page.

A failed request or malformed response preserves the affected platform’s archived editions. The workflow imports healthy platforms, regenerates the site, and commits the registry and pages together through a single writer. After the Pages check, the **source-health** job flags failed platforms. If all sources are unavailable, the refresh fails and retains the existing registry. Check the source details, resolve the upstream or credential issue, and dispatch a new run. A concurrent edit to `main` rejects the refresh push. A fresh dispatch starts from the updated branch.

The **pages** job uses a separate token with Pages write access and read-only repository contents. It confirms branch-based publishing, requests a build when Pages is behind, and compares the live Insights HTML with the committed HTML. It also checks the discovery report against the served page. Every expected edition must have exactly one primary card with its platform and URL. A current registry and deployment require only verification. A fresh dispatch retries a failed Pages request. A newer `main` supersedes the older run. [Branch-based publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Pages builds API](https://docs.github.com/en/rest/pages/pages#request-a-github-pages-build)

To roll back a refresh, revert its commit on `main` through the ordinary repository review process. Correct or suppress the source entry before the next scheduled run. A revert of the release merge removes the workflow and all Insights integration together.
