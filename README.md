# Cyber72

Run Node 24 from the repository root. Run `npm ci --ignore-scripts && node build.mjs && node --test` then
`python3 -m http.server 8080 --directory dist`. Open http://localhost:8080/.
Only dist is published. Offline updates activate after closing all site tabs and reopening.
Fonts in `fonts/` are Atkinson Hyperlegible Next (SIL Open Font License, `fonts/OFL.txt`), taken from
the npm package `@fontsource-variable/atkinson-hyperlegible-next` 6.0.1 and served from this site.

Select GitHub Actions as the Pages source. Main publishes after checks pass.

## Later domain switch

Keep https://mbtafe.github.io/cyber72/ until cutover approval. Verify ownership of
tafe.lt in GitHub Pages first. Add this record at the authoritative DNS provider.

    cyber72.tafe.lt. 300 IN CNAME mbtafe.github.io.

Check `dig +short cyber72.tafe.lt CNAME` returns mbtafe.github.io.
Then save cyber72.tafe.lt under repository Settings → Pages → Custom domain.
Wait for certificate issuance, enforce HTTPS and check the root URL, assets,
offline reload and github.io redirect. Browser storage is separate on each origin.
For rollback remove DNS first, then clear the Pages domain and check github.io.
