# Font and color guidance run

All five cases were built fresh from the frozen outcomes and the guidance at `ff6871f`, then graded by two separate contexts that saw only the outcome, the evidence and the screenshots.

- `radio-rundown` used three captures. Its outcome allows 2 iterations; the second capture failed the layout shift gate because of the repair before it, and the third fixed that.
- Graders could see the frozen baseline scores, which are listed in `suite.json`.
- After capture, only the local file address in each `evidence.json` and `modal-interaction-receipt.json` was replaced with `<repo>`. The evidence hashes in the builder reports match the committed files.
- Open minor findings are listed in each `grade.json`. They were not repaired in this run.

## Embedded fonts and icons

Fonts, all under the SIL Open Font License 1.1 (https://openfontlicense.org): Commissioner (greenhouse), Archivo (kitchen), Public Sans (museum), Rubik (pawprint), Atkinson Hyperlegible Next (radio). Each file keeps its copyright notice.

Icons: Lucide, ISC License (greenhouse, museum). Phosphor Icons, MIT License (kitchen, pawprint, radio).
