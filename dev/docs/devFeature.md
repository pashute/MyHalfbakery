# Filename: devFeature.md
# Version: 0.1.0
# Guide for writing and managing feature (Gherkin/BDD) files in MyHalfbakery

## Purpose

This file tells the AI (and developer) how to create, evolve, and validate Gherkin `.feature` files.

## Where features live

All feature files are in `dev/features/`.  
Each feature maps to a user-facing capability of the MyHalfbakery app.

## Writing a feature

- Use plain English in the Gherkin steps. No implementation detail.
- Use `Background:` for context shared across all scenarios in a file.
- Scenarios describe the positive happy path first, then important edge paths.
- Failures and error handling belong in unit tests, not feature files — unless the error IS the user experience (e.g. "idea not found" page).
- Keep each feature file to one concept.
- File naming: `{feature-slug}.feature`

## Feature lifecycle

1. **Draft** — AI creates draft, developer reviews.
2. **Approved** — developer says "approved", AI marks as approved in a comment at top.
3. **Implemented** — after the E2E/Playwright test for this feature passes.

## Current features

| File | Status | Description |
|------|--------|-------------|
| `browse-ideas.feature` | Draft | User browses ideas on the home screen |

## Template

```gherkin
# Filename: {name}.feature
# Version: 0.1.0
# {One-line description}

Feature: {Feature name}
  As a {role}
  I want to {action}
  So that {benefit}

  Background:
    Given the MyHalfbakery web app is open

  Scenario: {Happy path title}
    Given {context}
    When {action}
    Then {outcome}
```
