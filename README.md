# dq-engineering-samples

A small, curated collection of **React Native + TypeScript engineering samples**, prepared as an external-facing code review artifact.

This repository is **not intended to be run as-is**.  
It focuses on **code quality, API design, composition patterns, and testability**, rather than setup, tooling, or infrastructure.

📄 日本語版はこちら → README.ja.md

---

## Why this repository exists

This repository exists to answer a simple question:

> *“How do you actually structure and reason about production code?”*

Rather than showing a full application, we distilled a few **real patterns** we use in production into a small, readable surface area that can be reviewed quickly and discussed meaningfully.

Every file here is intentional.

---

## Our philosophy

### 1. Single Source of Truth (SSOT)
We strongly favor having **one clear owner** for any given piece of information.

- Design values live in one place (design tokens)
- UI state is either **controlled** or **owned**, never both
- Async outcomes (success / error) are explicit state, not inferred side effects

If something changes, it should be obvious **where** to change it and **what** it affects.

This reduces cognitive load, avoids state drift, and makes refactoring safe.

---

### 2. Test-Driven Design (TDD as a design tool)
We use tests not just to prevent regressions, but as a **design constraint**.

In practice:
- we write tests first (or very early),
- define expected behavior and edge cases upfront,
- then shape the component or hook API to satisfy those tests cleanly.

This forces us to think about:
- ownership of state,
- responsibility boundaries,
- and public APIs **before** implementation details creep in.

In many cases, the final architecture is not a byproduct of the code; it is a direct result of what the tests require the system to express.

---

### 3. Composition over cleverness
We prefer:
- small, focused hooks
- boring, explicit components
- composition instead of abstraction layers

Code should be easy to read **six months later**, not just elegant today.

---

### 4. Explicit responsibilities
Each layer has a clear role:
- hooks manage behavior and async logic
- UI components focus on rendering and interaction
- feature components compose primitives into flows

If a file needs a long comment to explain *what it owns*, that’s a smell.

---

### 5. Token-driven UI (implementation-agnostic)
We centralize visual decisions via **design tokens**:
- colors, spacing, typography, radii, shadows
- no hardcoded values leaking into components

In this repository, tokens are consumed directly.

In production, we also commonly layer **Tailwind** on top of the same design system:
- tokens define the source of truth,
- Tailwind utilities provide fast, constrained composition,
- both remain aligned around the same values.

The goal is consistency and predictability, regardless of styling approach.

---

## Repository structure
```
dq-engineering-samples/
└── src/
    ├── design/
    │   └── design-tokens.ts
    │
    ├── features/
    │   └── confirm-action/
    │       ├── ConfirmActionModal.tsx
    │       ├── useConfirmActionModal.ts
    │       └── useConfirmActionModal.test.tsx
    │
    ├── hooks/
    │   ├── useSinglePress.ts
    │   └── useSinglePress.test.tsx
    │
    └── ui/
        ├── components/
        │   ├── SinglePressButton.tsx
        │   └── SinglePressButton.test.tsx
        │
        └── modal/
            ├── ModalComponents.tsx
            └── ModalContainer.tsx

```

---

## Included samples

### `useSinglePress`

A lightweight hook that prevents rapid double-taps by temporarily disabling a press handler.

**Strengths**
- Simple, focused API
- Clear ownership of timing state
- Defensive UI behavior
- Deterministic unit testing using fake timers

---

### `SinglePressButton`

A reusable button component built on top of `useSinglePress`.

**Strengths**
- Composition instead of duplication
- Async-safe press handling
- Clear disabled / loading behavior
- Variant-based styling without leaking design details

---

### Confirm Action feature (`features/confirm-action`)

A complete confirm-action modal flow:
- confirmation
- async execution
- success feedback
- error feedback

⚠️ **Note:**  
This feature has been **adapted and simplified specifically for this repository**.

In production, this pattern integrates with:
- i18n for all user-facing strings
- analytics and logging
- shared domain services

Those concerns were intentionally removed here to keep the example:
- readable in isolation
- free from product-specific context
- focused on structure and responsibility boundaries

**Strengths**
- Clear separation between UI and async logic
- Explicit modeling of success and error states
- Feature-level composition built from reusable primitives
- Intentional boundaries between parent-controlled and internal state

---

## Testing philosophy

Tests are included as **behavioral examples** and assume a standard  
**React Native + Jest + @testing-library/react-native** setup in the original codebase.

The goal of the tests is to:
- express intent, not implementation details
- validate async and timing edge cases
- document expected behavior through assertions

This repository intentionally omits:
- test configuration
- runners
- dependency setup

Only the test logic itself is shown.

---

## Notes on simplification vs production code

The examples in this repository are intentionally reduced to their core.

In production:
- all user-facing strings are provided via **i18n**
- side effects (analytics, persistence, logging) are injected or abstracted
- features coexist with additional cross-cutting concerns

Those aspects were removed **on purpose** to keep the samples focused on:
- architectural decisions
- ownership of state
- API design
- composability

The underlying patterns are the same.

---

## Notes on AI-assisted development

Some repetitive refactors and test scaffolding were assisted by AI tools and then **manually reviewed, adjusted, and validated**.

All architectural decisions, public APIs, and final implementations reflect deliberate engineering judgment.

---

## About this repository

This is a **curated engineering sample**, not a starter kit or framework.

If you’re reviewing this repository, the expectation is that it can be understood by **reading the code alone**, without running it.
