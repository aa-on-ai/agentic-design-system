# Font advice by job run

All five cases were built fresh from the frozen outcomes and the guidance at `d662e0a`, then graded by two separate contexts that saw only the outcome, the evidence and the screenshots.

- An earlier round on `8771841` was built but not graded or recorded. Four of its five pages used Source Sans 3 and one used Public Sans. The wording was then changed to name Source Sans as a font agents land on without deciding, and to ask for a comparison on the real content. This run tests that second wording.
- The five pages use three families: Overpass (greenhouse, kitchen), IBM Plex Sans (museum, radio) and Nunito Sans (pawprint). Every builder report says which families were compared and why one was chosen.
- All five cases are everyday tools. This suite does not test the advice for expressive work.
- Graders could see the frozen baseline scores, which are listed in `suite.json`.
- `evidence.json` does not record whether a button is natively disabled, so graders judged the locked actions by appearance. The builder reports cover the native state.
- After capture, only the local file address in each `evidence.json` and `modal-interaction-receipt.json` was replaced with `<repo>`. The evidence hashes in the builder reports match the committed files.
- Open minor findings are listed in each `grade.json`. They were not repaired in this run. One example: in error, `kitchen-pass` says "Was due 19:43" while its clock reads 19:42.

## Embedded fonts and icons

Fonts, all under the SIL Open Font License 1.1 (https://openfontlicense.org): Overpass, IBM Plex Sans and Nunito Sans. Each file keeps its copyright notice.

Icons: Phosphor Icons, MIT License (all five).
