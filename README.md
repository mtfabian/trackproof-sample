# Trackproof — sample

**Your career track: proven, vetted and backed.**

Trackproof turns each project into a skill radar backed by numbers. Instead of listing job titles, you score the five action verbs that actually moved the result. Effort and impact are rated separately, and your lead or peers can check the split. Trackproof then writes a result-first CV bullet for you.

This repository is a **sample**: the scoring method and the radar chart, with three illustrative projects. It is not the full product.

![Trackproof radar card](docs/radar-card.png)

## Why I built it
The idea had been sitting in my drafts since the early 2020s. It originally started as a portfolio visual to show how my work was distributed across a project. I never got around to bringing it to life, perhaps because I dreaded having to illustrate it in Photoshop or simply couldn't find the right tool or website to create the radar chart I had in mind. Eventually, it remained nothing more than a footnote and a planned improvement to my portfolio.

Still, I knew the idea had potential, so I pitched it. At one point, I even proposed it as part of an agency's portfolio creative direction and content plan, but it was turned down. Understandably, it was considered a painstaking visual to develop and put together.

Now, in December 2026, while in the middle of my job search, I find it increasingly disconcerting to follow the most common job-hunting advice online: let AI make your CV ATS-friendly, tailor it to every job description, and keep refining it to meet employers' expectations.

Somewhere in the process of constantly adjusting my CV to fit each role, I began to feel that my actual value was being diminished, reduced to whatever could fit the mold. In trying so hard to become the ideal candidate on paper, I felt I was losing sight of the full range of what I could actually bring to the table.

So, while rebuilding my portfolio during my 2026 job search, I decided to approach it differently. Instead of making it solely a tool to market myself to potential employers, I built something that could also help me understand and articulate my own value.

Then I realized I wasn't alone in this. Many people face the same challenge: a one- or two-page CV can hardly capture the full range of skills, responsibilities, and contributions of someone who wears multiple hats within a single project.

And thus, Trackproof was born.

In a moment of hyperfocus, driven by the desire to quantify my own contributions and better understand the value I bring to every project, I found myself diving into product development, UI, and UX to finally bring this long-standing idea to life.

Trackproof is my first tool built through vibecoding, and my first attempt at turning an idea that's lived in my drafts for years into something tangible and accessible on the internet.

I genuinely believe there's value in what I've built, not just for myself but for others who struggle to see the full extent of what they bring to the table. I hope others find it useful, too.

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
