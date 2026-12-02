# Trackproof — sample

**Your career track: proven, vetted and backed.**

Trackproof turns each project into a skill radar backed by numbers. Instead of listing job titles, you score the five action verbs that actually moved the result. Effort and impact are rated separately, and your lead or peers can check the split. Trackproof then writes a result-first CV bullet for you.

This repository is a **sample**: the scoring method and the radar chart, with three illustrative projects. It is not the full product.

![Trackproof radar card](docs/radar-card.png)

## Why I built it
The idea sat in my drafts from the early 2020s as a portfolio visual for showing how my work split across a project. It was once turned down as a content plan for an agency's portfolio creative direction. In 2026, while rebuilding my portfolio during my job search, I built it as a tool for myself. Then I realized many people share the same problem: a 1–2 page CV can't show the range of people who take on many roles in one project.

Read the full case study: [link to your portfolio case study]

## What's in this repo

| Path | What it is |
| --- | --- |
| `src/scoring.js` | Effort and contribution shares, the 100-point pool averaged across raters, enabling credit, the five-verb picker, and the CV bullet |
| `src/radar.js` | A small radar chart renderer that outputs SVG, with no dependencies |
| `examples/index.html` | Three sample projects drawn as radars with CV bullets. Open it in a browser. |
| `docs/method.md` | The method in plain language, with sources |

## Run the example
Clone the repo and open `examples/index.html` in a browser. No build step is needed.

## Not included
These stay private:
- the full builder app
- the Log page (portfolio radar, transferable skills, PDF and PNG export)
- product plans, pricing, waitlist data
- the hosted version (accounts, peer-rating links, payments)

## Credits
- Verb list and skill families: List of Action Verbs for Competency Statements. Source: Adapted from the 2019 Professional Development Workbook for Work Study Students developed by Career Exploration & Education, University of Toronto. List of verbs adapted from: http://careernetwork.msu.edu/resources-tools/resumes/action-verbs.html. The list itself is not redistributed here; only the few verbs used in the sample data appear.
- Scoring method: informed by contribution analysis and research on assessing individual contributions to group work (see `docs/method.md`).

## License
**PolyForm Noncommercial License 1.0.0** (see [LICENSE.md](LICENSE.md)).

You may read, run and adapt this code for **noncommercial** purposes, such as learning, personal projects and research. **Commercial use is not permitted.** For commercial licensing, contact the author.

Required notice: see [NOTICE](NOTICE).

## Trademark
"Trackproof" and the Trackproof logo are the author's brand. The license does not grant any right to use them. Please don't use the name for your own product or fork.

---
© 2026 Nic Fabian
