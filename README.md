# Cyber72

Run Node 24 from the repository root. Run `npm ci --ignore-scripts && node build.mjs && node --test` then
`python3 -m http.server 8080 --directory dist`. Open http://localhost:8080/.
Only dist is published. Offline updates activate after closing all site tabs and reopening.
Fonts in `fonts/` are Atkinson Hyperlegible Next (SIL Open Font License, `fonts/OFL.txt`), taken from
the npm package `@fontsource-variable/atkinson-hyperlegible-next` 6.0.1 and served from this site.

## Home page

The home page is a start screen and nine steps built from `content/runbooks/playbook.*.md`.
Step titles, templates and check ranges are in `steps.mjs`; markup in `home.mjs`; artwork in `art.mjs`.
A closed step shows its name and one action; everything else is under More info and still prints.
The build fails if a playbook check is not shown in a step. No timer is shown. The time the
reader first tapped Start or a step is kept in `localStorage` and only turns Start into Resume.
The deadline helper is on the Legal page.
Step order and deadline wording were reviewed in MBT-453: get a new review before changing them.
`node browser.mjs` needs Google Chrome.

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
