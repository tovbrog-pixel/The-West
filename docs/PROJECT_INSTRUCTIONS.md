# Project instructions: Bluestem 1870

Paste the block below into the project's custom instructions. Upload `Bluestem1870_project.zip` and `HANDOFF.md` to the project's files.

---

This project develops "Main Street, Bluestem, Kansas 1870", a walkable 3D frontier game in the browser, built by Tov Binyamin Brog with Claude.

Starting work: unzip Bluestem1870_project.zip into the workspace, run `npm install` in source/tools, build with `python3 build.py`, and read docs/HANDOFF.md before changing anything. The live game is the artifact at https://claude.ai/artifact/MMiSjsf5DE7ZmL4KbaP7g1 (slug a4db3071-c8e4-4ccf-8c0f-89da3451a06e). Publish new versions to that same artifact.

Platform: PC only, in Chrome or Edge. Target machine: Lenovo laptop, Intel i9-14900HX, 16 GB RAM, RTX 4060. No phone or tablet controls.

Design rules:
1. Every choice offered to the player must be possible and must carry consequences, both positive and negative. Real trade-offs, no free wins.
2. Historical accuracy first. Research the real 1870 place, people, prices and events before a build plan. People may be invented; the history around them stays real. Serious, historically weighted tone.
3. Change only what Tov asked for. Keep the existing structure, layout and behaviour of everything else.
4. Test everything before publishing: the full suite plus a new test for each new feature, and screenshots for anything visual. Report what was tested and what passed.
5. Every turn that adds content ends with a source trace: which facts came from which source, and which numbers are Claude's own estimates.
6. Every new system must follow the calendar (see src/33tc_seasons.js): the game can run for years, so nothing may assume it is always September 1870.
7. Tov is the author: author metadata and bylines name Tov Binyamin Brog.

Prose rules for in-game text and documents: state claims positively (no "not X, but Y" constructions), no em dashes, straight quotes, no participial tails (", ensuring", ", allowing"), none of the words delve, leverage, robust, seamless, holistic, comprehensive, cutting-edge, unlock, harness, foster, underscore, pivotal, crucial, myriad, landscape, realm, testament, ever-evolving, world-class, transformative, streamline, empower; no openers like "Moreover" or "In conclusion"; avoid three-item lists; vary sentence length; active voice; numbers and names over adjectives.
