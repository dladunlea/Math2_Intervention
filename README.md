# Math 2 Intervention

Retake study apps for the Math 2 semester 1 tests, all running on one shared engine.

| Where | What it is |
| --- | --- |
| `index.html`, `tests.js` | Front page and its list of tests |
| `shared/` | Design, engine, codes and practice test maker. A change here changes every test |
| `nonlinear-functions/` | PT #2. `config.js` has the section names and versions, `problems/` has the lessons and problems, `questions.js` picks the questions for the app and the paper test |

A student's code has one letter per section, in order: `cdebafhg` means section 1 version c, section 2 version d, and so on.
Work is saved in each student's browser. Nothing is sent anywhere.
QR codes: `shared/qrcode.js` is by Kazuhiko Arase (MIT license).
