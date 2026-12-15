# PESTO project website

Static GitHub Pages website for **Training LLMs to Guide Research by Studying AI Research Papers**. No build step or runtime dependencies.

## Preview

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Serving over HTTP allows the interactive figures to automatically resize; full-page figure links also work independently.

## Contents

- `index.html`: project description, authors, resource links, reported results, and citation.
- `static/css/bulma.min.css` and `static/css/template.css`: unmodified styles copied from the MRT academic project-page template.
- `static/css/index.css`: small additions for tables, embedded figures, and mobile layout.
- `static/js/index.js`: interactive figure sizing and citation copying.
- `static/interactive/`: the two self-contained interactive figures from the supplied Notion blog. Their underlying data and source references are preserved.
- `static/images/`: figures copied from the supplied paper, plus a site favicon.

The page reuses the Bulma layout and typography from the supplied MRT and RLAD sites: centered title and authors, dark rounded resource buttons, teaser, gray abstract section, and standard paper sections. It loads the same Google Fonts as the template, with sans-serif fallbacks. Results are plain HTML tables; the two blog figures provide the interactive panels.

## Publication updates

The Hugging Face button is disabled and marked **coming soon**. Dataset and Graph Explorer links are withheld from the page and interactive walkthrough until release; local interactive figures remain available.

The arXiv button links to [the paper](https://arxiv.org/abs/2612.15445). The BibTeX includes the arXiv identifier `2612.15445` and links to the same abstract page.

GitHub Pages can serve the repository root directly. `.nojekyll` disables Jekyll processing. All local paths are relative so the site works at `https://cohenqu.github.io/pesto.github.io/`.

## Sources and data distinctions

Text, author order, affiliations, and numerical results are drawn from the supplied `PESTO____Arxiv_` LaTeX source. The full results table reproduces the main QA table in `sections/experiment.tex`. The two interactive figures are from the user-supplied Notion article, “Can We Train AI to Make Better Research Decisions? PESTO”.

The website template is based on the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) and [Nerfies](https://nerfies.github.io/), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Attribution is retained in the page footer.

Resource URLs were verified against the [PESTO collection](https://huggingface.co/collections/CMU-AIRe/pesto). The resource section distinguishes paper-reported counts/results from the archived Hugging Face configurations. In particular, the evaluation release has historical and overlap-filtered versions; the website does not label the paper's results as scores recomputed on the filtered release. See each dataset card for provenance and rights. Source-paper excerpts retain their original rights.
