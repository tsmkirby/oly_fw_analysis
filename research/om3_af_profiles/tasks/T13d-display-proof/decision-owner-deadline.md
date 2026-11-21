# T13d owner decision: the reading of the strict display deadline (2026-11-21)

**Question.** The question went to the owner after T13e closed with conclusion (c): no return-time bound for
`frame('boundary')` could be established statically.

**Owner's answer: "Judge real times".** An edge passes the deadline relation only if:
- every retained sample's actual capture time (`lab_time()` after the shot returns) is at or before
  `t0 + boundMs`; and
- the redraw relations hold on those samples.

**What follows from that reading.**
- **Late samples.** A sample whose actual time is past the bound is kept, and it fails the edge.
- **The missing bound.** The absence of a pre-shot bound can only cause a failing run, not a false pass. It is
  therefore not a precondition for a run.
- **The prediction.** The loop's `next_boundary()` prediction is an efficiency measure, not a correctness argument.

**Consequence.** T13d required correction 1 of `run-20261121-090751-review` is superseded by this decision. The v9
harness (freeze `14414d46…df5b`) goes back to Sol for a code review against this reading. If it is accepted, Grok
runs the six-process stage with new tags.
