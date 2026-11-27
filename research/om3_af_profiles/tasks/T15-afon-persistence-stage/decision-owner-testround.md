# T15 owner decision: a test-only correction round

**Question.** Sol's re-review of v17 (`run-20261125-190839-review`, ACCEPT-CODE-WITH-CHANGES) confirmed the v17 hook
correction with no production defect. One required test was incomplete: the B-sequence lab test must also run the
armed deferred store. Completing it needs a new test file and a new freeze, with no production change, and Sol's
re-check. That would be a second correction round, which the project rule does not allow.

**Owner answer (2026-11-27):** "Allow test-only round (Recommended)". This is one exception, for a test-only
completion. `test_v18` adds the store step, with the same production modules, a new freeze and Sol's narrow re-check.
If Sol finds any production defect, T15 closes partial.
