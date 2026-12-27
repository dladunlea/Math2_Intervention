# Math 2 Intervention

Retake study apps for the Math 2 semester 1 tests, all running on one shared engine.

| Where | What it is |
| --- | --- |
| `index.html`, `tests.js` | Front page and its list of tests |
| `shared/` | Design, engine, codes and practice test maker. A change here changes every test |
| `coordinate-methods/` | PT #1. Same layout. `problems/shapes.js` draws the graphs and reads the rules |
| `nonlinear-functions/` | PT #2. `config.js` has the section names and versions, `problems/` has the lessons and problems, `questions.js` picks the questions for the app and the paper test |
| `trigonometry/` | PT #3. Same layout. `problems/triangles.js` draws the triangles |
| `probability-models/` | PT #4. Same layout. `problems/tables.js` has all the two-way tables |
| `logic-and-proofs/` | PT #5. Same layout. `problems/diagrams.js` draws the diagrams and the proof tables |

A student's code has one letter per section, in order: `cdebafhg` means section 1 version c, section 2 version d, and so on.
Work is saved in each student's browser. Nothing is sent anywhere.
QR codes: `shared/qrcode.js` is by Kazuhiko Arase (MIT license).
