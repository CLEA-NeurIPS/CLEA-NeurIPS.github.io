# CLEA 2026 workshop website

The site for the NeurIPS 2026 workshop on Continual Learning for Enterprise AI Agents
(CLEA), held on 13 December 2026. It is plain HTML, CSS and JavaScript with no build
step, served by GitHub Pages at <https://clea-neurips.github.io>.

**Pushing to `main` publishes the site.** GitHub Pages rebuilds in about a minute. There
is no staging branch, so check changes locally before pushing.

## Files

```
index.html     the whole site: every section is in this one page
styles.css     all styling; the phone layout pass is at the END of the file
script.js      sticky header, smooth scrolling, fade-in of cards
images/
  head/        head_fig_v2.png = banner image, head_fig.png = favicon
  speakers/    keynote speakers and panelists
  organizers/  organizer photos
  sponsors/    sponsor logos
materials/     files for authors (the NeurIPS 2026 formatting kit)
papers/        camera-ready PDFs, CLEA2026_<submission number>.pdf
  manifest.json  number, title, OpenReview forum, size and sha256 of each PDF
```

Page sections, in order: `about`, `cfp`, `reviewers`, `schedule`, `accepted-papers`,
`speakers`, `panelists`, `organizers`, `reviewers-list`. Each nav link points at one of
these ids.

## Preview locally

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

Check a phone width (390 px) as well as desktop before pushing. Cards fade in on scroll,
so scroll and wait a second before judging a screenshot.

## Common edits

**Cache-busting.** After changing `styles.css` or `script.js`, bump the version in
`index.html` (`styles.css?v=8`, `script.js?v=2`). Otherwise returning visitors keep the
old file.

**Accepted papers.** Each paper is an `li.paper-card` (add class `oral` for orals) with a
`paper-badge` pill and optional buttons, all using `class="paper-link"`:

```html
<a class="paper-link" href="papers/CLEA2026_42.pdf" target="_blank" rel="noopener"
   aria-label="PDF of <title>">PDF</a>
<a class="paper-link" href="https://drive.google.com/file/d/<id>/view" target="_blank"
   rel="noopener" aria-label="Video of <title>">Video</a>
```

- PDFs are hosted here in `papers/`. Linking OpenReview directly gave visitors with an
  expired OpenReview login a `TokenExpiredError`.
- To add a PDF: point a temporary button at `https://openreview.net/pdf?id=<forum>`, then
  run the downloader in the reviewer-ops folder
  (`clea-2026/review/scripts/operations/clea_download_camera_ready_pdfs.py`). It saves
  the files, updates `manifest.json`, and only replaces a file whose bytes changed. Then
  switch the button to `papers/...`.
- Videos and slides live in a public Google Drive folder and are linked by file id.
- Only papers whose authors registered got buttons.

**Photos.** Name files `first-last.jpg`. Speakers and panelists are 400×400, organizers
200×200, cropped so the head is roughly half the frame. Keep the original full-size photo
outside the repo.

**Schedule.** Keynote rows use the format "Keynote N", then "Speaker: Name
*(title, affiliation)*", then "Title: **talk title**". Talk titles appear only in the
schedule, not on the speaker cards.

## Reusing this site for another workshop

Copy the repo into a new GitHub Pages repo rather than editing this one in place, so the
2026 site stays online as a record. Then replace the content section by section: dates,
call for papers, speakers, schedule, accepted papers, organizers and reviewers. Delete
`papers/` and the photos.

The Reviewers section was generated from a spreadsheet by
`clea-2026/reviewer-cards/` (`build_reviewers.py` then `apply_reviewers.py`), next to
this repo in the local `workshop/` folder.

## Credits

Website created with [Claude Code](https://claude.ai/code).
