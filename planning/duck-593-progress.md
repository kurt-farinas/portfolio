# Progress, card #593

- Part 1: facts moved to `src/utils/visitorFacts.js` with tests, AskOverlay uses them, docs updated.
- Next: full suite, build, pictures, both attackers, screen check, click-through, PR.
- Attack round 1: both failed it (made-up speed, scaled Apple screens, input-method deletes, Firefox stand-in name); all fixed with tests.
- Next: check of the fixes, suite, pictures, PR.
- Part 1 done: attack round 2 passed after one more fix, click-through and pictures done (https://claude.ai/artifact/GQBYL2ss37QxbVrUGr2qeT), PR opened.
- Next: merge question from the hub, then part 2 on a new branch `feature/duck-593-act`.
- Part 2 built: the fake-assistant act, a remark per fact, the 24px glasses duck with three faces, docs. Two remarks changed to stay true (ip "every site gets one.", place "not close enough."); Skip now also cuts a slow lookup short during the opener.
- Next: full suite, build, browser scripts, pictures, both attackers, screen check, click-through, PR.
- Decision (Delegated, builder): new token `--ask-remark` (dark green in the light theme), because `--retro-boot-accent` is unreadable on the light dialog.
- Attack round 1 (both Opus): remark contrast 4.44 in the dark theme (now 5.01), tests that did not pin the drawing, the remarks or the reveal order (now exact), Skip in the opener dropped a fast lookup (now gets half a second). Fixed.
- Next: suite and browser scripts again, a check of the fixes, pictures page, PR.
- Part 2 done: attack round 2 passed, suite, browser scripts, screen check and click-through passed, pictures at https://claude.ai/artifact/UNkoUMPLCRbn1ph5NNSZgJ, PR opened.
- Hub's answer: the duck's box is grey (`--retro-etch`) so its outline shows, and a browser nobody can name gets no remark (fact id `language`). Both done and checked.
- Next: merge question from the hub, then part 3 on a new branch `feature/duck-593-locate`.
- Part 3, step 1: the place list (4,563 places, 1,285 shared, as planned), `placeFacts` and friends in `visitorFacts.js` with tests, the `vercel.json` header, the Credits line.
- Next: the offer and the location step in `AskOverlay.jsx`, then docs, suite, attack, pictures, PR.
- Part 3, step 2: the offer, the locating step, the found lines, refusals and the second lesson in `AskOverlay.jsx` with tests; docs and the `DECISIONS.md` entry.
- Next: full suite, build, browser scripts, preview header, pictures, both attackers, screen check, click-through, PR.
