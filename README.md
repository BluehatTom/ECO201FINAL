# ECO201FINAL

Final ECO 201 interactive learning labs and classroom games, Fall 2026. Open `index.html` for the chapter menu.

- 35 unique standalone labs/games, plus one supplementary toolkit launcher. Chapter 3 and 5 share the Supply & Demand Explorer.
- The original labs are recorded in `source-manifest.json`; new Chapters 1–2, 4, 6, 14, 15, 17 and 18 labs were authored here and reviewed labs may differ from the original sources; the menu uses relative links. Original source repositories are unchanged.
- Consistent Miami Red (#C41230), Accent Red (#AD102A), white, warm white, and neutral/supporting colors. Typography uses Proxima Nova when installed, with Arial fallback. The source of the shared theme is `assets/miami-theme.css`; the same CSS is embedded into standalone HTML files so the pages remain portable. Charts and models were corrected where necessary. The supplementary toolkit now links to the maintained standalone labs instead of embedding old copies.
- Official Miami logo/lockup artwork and licensed font files were not supplied. Institutional identification is plain text, not a recreated logo. Brand approval and full browser-based accessibility testing remain outstanding; see https://miamioh.edu/brand/use-and-approval.html.

## GitHub Pages

In Settings > Pages, select Deploy from a branch, main, /(root). The intended public URL is https://bluehattom.github.io/ECO201FINAL/.

## Review and testing

See [QA-REVIEW.md](QA-REVIEW.md) for the per-lab accuracy review, corrections, numerical checks, source references, and remaining manual accessibility checks. The [browser test runner](qa/browser-check.mjs) can be used to scan the rendered pages locally. Source-level checks are not a WCAG conformance certificate.
