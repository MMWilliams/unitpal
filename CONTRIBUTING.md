# Contributing to unitpal

Thank you for wanting to help. `unitpal` is intentionally small, so the bar to
change is low but the rules are firm.

## Requirements

- Node.js 20 or newer.
- No dependencies. This project has none, at runtime or for development. If a
  change needs a dependency, that is a big change and deserves its own
  discussion before any code is written.

## Setup

Clone your fork and nothing else is needed. There is no install step because
there are no dependencies.

## Running the tests

```bash
npm test
```

This runs `node --test` and discovers every `*.test.js` file. All tests must
pass before you send a pull request.

## Adding a change

1. Work on a branch off your fork's main.
2. Keep functions small and pure. A function takes input and returns a result,
   with no side effects.
3. Add a test for every change in `units.test.js`. If existing behavior
   changes, update the matching test.
4. Run `npm test` and make sure everything passes.
5. Send a pull request from your branch.

## Style

- One job per function.
- No unnecessary comments, no dead code, no error handling for cases that
  cannot happen.
- Match the existing plain, direct style of the library.
