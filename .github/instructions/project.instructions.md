---
description: Project-wide guidance for documenting code changes, limiting comments, and maintaining tests
applyTo: '**/*'
---

## Documentation

- Add or update a concise docblock, docstring, or equivalent API annotation for every method or function created or updated.
- Document purpose, parameters, return values, side effects, and thrown exceptions when they are not clear from the signature and implementation.
- Keep documentation accurate and focused on the public behavior; do not restate obvious code.

## Comments

- Do not add comments by default.
- Add a short comment only when requested or when the logic is complex, non-obvious, or constrained by an important external requirement.
- Prefer clear names and simple structure over explanatory comments.

## Tests

- Create or update unit tests for every method or function created or updated.
- Create or update feature or integration tests for every route created or updated, covering authorization, validation, response behavior, and important failure paths where applicable.
- Keep tests focused on observable behavior and follow the repository's existing Pest and Laravel testing conventions.