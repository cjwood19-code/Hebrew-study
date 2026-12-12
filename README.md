# Hebrew Adaptive Trainer

A Safari-friendly Hebrew vocabulary study app designed for iPad and Apple Pencil.

- 12-question scored sessions
- Advances a level only above 85%
- Missed-word review and weighted repetition
- Apple Pencil handwriting practice
- Progress saved locally in the browser
- No account or database required for study progress

## Textbook chapters and vocabulary cards

The [curriculum reconciliation audit](curriculum-reconciliation-audit.md) lists
the active chapter questions, interpretation checks, Reading Practice items,
held passage-dependent questions, and flashcards for every chapter. Run
`node audit-curriculum.cjs` to regenerate it. The audit distinguishes page
metadata from line-by-line verification against the scanned source.

The textbook track keeps its established 46-chapter order: 10 lessons from
*אולפן עברית* First Part, 7 from its Fourth Part, 19 from *ללמוד עברית ברמה ב׳*,
and 10 from *עברית בשניים לרמה ב׳*. Chapter numbering and saved progress are
preserved. The chapter result now records cumulative mastery by vocabulary,
verbs, grammar, reading, sentence construction, and Hebrew interpretation.
Every chapter question displays its textbook, lesson or unit, and PDF page
when known. Adapted multiple-choice questions are identified as practice,
not as verbatim textbook exercises.

The user confirmed on December 12, 2026 that **all 46 chapters belong** in the
curriculum, including the seven Fourth Part lessons (app chapters 11–17). The
earlier 39-chapter note does not limit the approved curriculum or remove
lessons. Keep the existing order, chapter IDs, and saved progress. Historical
source audits may describe this as unresolved because they predate the decision;
this paragraph supersedes that status. "Indexed ready" describes access to a
chapter; it does not mean every question has been compared with its scanned
textbook page.

Reading Practice includes the original *אולפן עברית* lesson 10 passage about
Nahalal (PDF page 105), its six printed comprehension questions with adapted
answer choices, and the original Anat fill-in passage (PDF page 106). The
original *ללמוד עברית ברמה ב׳* readings in units 1–4 (PDF pages 11, 24,
35–36, and 48–49) now accompany their printed exercise structures and labeled
supplemental comprehension questions. Earlier note-only readings remain outside this
chapter-mapped Reading Practice.

Units 5–6 add original reading excerpts from PDF pages 61 and 73. The unit 5
activity adapts two printed comprehension prompts from PDF page 62; the other
reading checks are labeled supplemental. The unit 6 story distinguishes the
Italian barber from the English writer, correcting an earlier unsupported
question. See [units 5–6 audit](source-audit-22-23.md). The context guard
removes reading-recall questions from chapter tests when their
Hebrew passage is not displayed in the question. These questions are queued
for source-backed Reading Practice rather than presented as context-free trivia.
Units 7–8 add source readings and adapted printed comprehension questions from
PDF pages 86 and 99–100; see [units 7–8 audit](source-audit-24-25.md).
A short verified
excerpt from *עברית בשניים* chapter 10 (PDF page 275) is also available in
Reading Practice. Existing separate practice and saved progress remain intact.

The chapter counts below describe the source-bank entries written during each
build. The context guard currently holds 137 entries until their passages are
available in Reading Practice; those entries are not active quiz questions.

All 46 indexed textbook chapters are available. Chapters 1–2 have now been audited against the first אולפן עברית scan: chapter 1 retains its alphabet practice and adds three interpretation checks; chapter 2 has 15 standalone source questions, two Reading Practice activities with seven questions, three interpretation checks, and four contextual flashcards. See [chapters 1–2 source audit](source-audit-1-2.md). Chapters 3–4 now have 25 standalone test items, six page-linked interpretation checks, five visible Reading Practice activities with 15 questions, and eight contextual flashcards. See [chapters 3–4 source audit](source-audit-3-4.md). Chapters 24–25 now have
57 contextual grammar/vocabulary questions and ten questions beside the original
Hebrew readings from ללמוד עברית ברמה ב׳ units 7–8.
Chapters 26–27 retain 123 grammar and vocabulary questions from units 9–10,
plus six Hebrew interpretation checks. Twenty-eight reading and fill-in questions
now appear beside the Hebrew source excerpts in Reading Practice. The unit 10 story is
identified as a legend. See [units 9–10 coverage](source-audit-26-27.md).
Chapters 28–29 retain 60 grammar questions from units 11–12, plus six
interpretation checks. Four source-backed Reading Practice activities contain
25 contextual questions. See [units 11–12 coverage](source-audit-28-29.md).
Chapters 30–31 add 85 source-based questions from units 13–14, plus six
interpretation checks. See [units 13–14 coverage](source-audit-30-31.md).
Chapters 32–33 add 68 source-based questions from units 15–16, plus six
interpretation checks. See [units 15–16 coverage](source-audit-32-33.md).
Chapters 34–35 add source-based questions from units 17–18, plus six
interpretation checks. See [units 17–18 coverage](source-audit-34-35.md).
Chapter 36 has six lesson-based chapter questions, three Hebrew interpretation
checks, and eight contextual Reading Practice questions based on the scanned
*כל נדרי בארץ רחוקה*. Chapter 37 has 17 scan-checked grammar questions, three Hebrew interpretation
checks, seven contextual Reading Practice activities, and five flashcards with
examples. See
[units 19 and 1 audit](source-audit-36-37.md).
Chapters 38–39 have been rebuilt from the scanned *עברית בשניים לרמה ב׳* chapters 2–3. They now have 23 active chapter-bank questions, six Hebrew interpretation checks, and 14 Reading Practice activities with 32 contextual questions. See [chapters 38–39 source audit](source-audit-38-39.md).
Chapters 40–41 are scan-checked: chapter 40 has 13 Chapter Test items and seven
Reading Practice activities (14 contextual questions); chapter 41 has 12 Chapter
Test items and 11 Reading Practice activities (22 contextual questions). Each has
three Hebrew interpretation checks and four contextual flashcards. See [chapters 4–5 coverage](source-audit-40-41.md).
Chapters 42–43 are scan-checked. Chapter 42 has 10 standalone Chapter Test
questions and 6 Reading Practice activities with 14 contextual questions.
Chapter 43 has 8 standalone Chapter Test questions and 10 Reading Practice
activities with 19 contextual questions. Each chapter has 3 Hebrew interpretation
checks and 4 flashcards with examples. See [chapters 6–7 coverage](source-audit-42-43.md).
Chapter 44 has 13 source-checked standalone Chapter Test questions, nine Reading Practice activities with 19 contextual questions, three Hebrew interpretation checks, and four flashcards with examples. Chapter 45 has 17 source-checked standalone Chapter Test questions, ten Reading Practice activities with 21 contextual questions, three Hebrew interpretation checks, and four flashcards with examples. See [chapters 8–9 coverage](source-audit-44-45.md).
Chapter 46 has 21 source-checked standalone Chapter Test questions, 13 Reading Practice activities with 25 questions beside source Hebrew, three Hebrew interpretation checks, and four flashcards with examples. See [chapter 10 coverage](source-audit-46.md).
See [source coverage and validation](source-audit-24-25.md) for the inspected
pages and the limits of the multiple-choice adaptations.

General Vocabulary Flashcards provides 57 words and phrases from these units.
Choose a chapter or all cards, select Hebrew → English or English → Hebrew,
reveal the answer with a Hebrew example sentence and English translation, and
mark “I remembered” or “Review again.” These are labeled supplemental practice
examples written with the unit vocabulary, not quotations from the textbook.
The “Cards to
review” set contains the latter. Card ratings persist on this browser and are
independent of chapter scores and the previous adaptive-practice modes.

Run `node validate-trainer.cjs` to check script syntax, loaded question banks,
chapter activation and flashcard data before publishing.

Run `node verify-chapters-26-27.cjs` for deterministic chapter interaction and
saved-progress regression checks. It uses the production chapter scripts with
a minimal DOM and controlled timers; no extra packages are required.

Run `node verify-chapters-28-29.cjs` to check the new chapters, interpretation
gate, automatic advance, correction and Next flow, and saved progress.

Run `node verify-chapters-30-31.cjs` to check units 13–14 and the same
chapter-flow and progress safeguards.

Run `node verify-chapters-32-33.cjs` to check units 15–16, including the
interpretation gate and the next unavailable chapter.



Run `node verify-chapters-1-2.cjs` to check the alphabet and early lesson tests,
interpretation gate, correction and Next, and saved progress.

Run `node verify-chapters-3-4.cjs` to check early noun and definiteness lessons,
interpretation gating, correction and Next, and saved progress.

Run `node verify-chapters-34-35.cjs` to check units 17–18, including the
interpretation gate, correction and Next, and saved progress.

Run `node verify-chapters-36-37.cjs` to check the new textbook transition,
interpretation gate, correction and Next, and saved progress.

Run `node verify-chapters-38-39.cjs` to check these chapters, quiz progression,
interpretation gate, and saved independent practice.

Run `node verify-chapters-40-41.cjs` to check these chapters, automatic advance,
wrong-answer correction and Next, interpretation, and saved progress.

Run `node verify-chapters-42-43.cjs` to check the next two chapters and the same progression rules.

Run `node verify-chapters-44-45.cjs` to check chapters 44–45 and the same progression rules.

Run `node verify-chapter-46.cjs` to check the final chapter, the interpretation
gate, automatic advance, wrong-answer correction and Next, saved progress,
and independent practice.

Run `node verify-reading-sources.cjs` to check that context-dependent lesson
10 recall is excluded from its chapter test and that the original readings,
questions, source pages, and explanations are available in Reading Practice.

Run `node verify-flashcards.cjs` to check all context examples, reveal timing,
both card directions, and saved review ratings.

- [Source audit: chapters 5–6](source-audit-5-6.md) compares both practice forms with the First Part scan and records the 39/46 sequence discrepancy.

- [Source audit: chapters 13–14](source-audit-13-14.md) checks Fourth Part commands, passive voice, conditional exercises, readings, and contextual cards.
- [Source audit: chapters 11–12](source-audit-11-12.md) checks Fourth Part job search, future tense, readings, and contextual cards.
- [Source audit: chapters 9–10](source-audit-9-10.md) checks the First Part time, preferences, construct forms, reading, tests, and contextual cards.
- [Source audit: chapters 7–8](source-audit-7-8.md) compares the tests, reading activities, and flashcards with the First Part scan.
