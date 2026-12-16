---
id: ui-states
slug: /ui-states
title: UI States (Empty, Loading, Error)
summary: "Designing the full lifecycle of a screen—including empty, loading, partial, error, and success states—not just the ideal populated view"
description: Designing all interface states—empty, loading/skeleton, partial, error, and optimistic—rather than only the ideal populated screen.
tags:
  - UI & Visual Design
  - Testing & Validation
situations:
  - "The app feels slow while loading"
  - "What to show while people wait"
  - "What to show when there is no data"
  - "Loading spinner or skeleton"
  - "What to show when something goes wrong"
---

#### Define

**Designing the full lifecycle of a screen—including empty, loading, partial, error, and success states—not just the ideal populated view**

Real users spend substantial time outside the "happy path" mockups designers love to present. Designing complete UI states ensures an interface remains helpful, calm, and clear during delays, missing data, or failures.

The five essential UI states (often called the *State Stack*):

* **Ideal / Populated State:** The normal state with realistic data (not overly neat placeholder names).
* **Empty State:** First-time use, cleared lists, or zero-search-results—explaining what belongs here and offering a clear next action.
* **Loading / Skeleton State:** Progressive skeleton placeholders or progress indicators that manage perceived wait time and prevent layout shift.
* **Partial State:** When only a few items exist or permissions restrict part of a view.
* **Error State:** Clear, plain-language explanation of what failed and an immediate recovery action (`Retry`, `Edit input`).

#### In Practice & Interviews

* **Example:** When a search filter returns zero items, showing "No matching projects for 'Q4' — clear filters to view all 12 projects" instead of a blank white area.
* **In an interview:** Proactively showing empty, loading, and error states in your portfolio case study signals production maturity and strong collaboration with engineers.

#### Related Terms

* [Microinteractions](/microinteractions)
* [Learnability](/learnability)
* [Graceful Degradation](/graceful-degradation)

#### Resources

* 📃 [Visibility of System Status](https://www.nngroup.com/articles/visibility-system-status/) - Nielsen Norman Group
* 📃 [Error-Message Guidelines](https://www.nngroup.com/articles/error-message-guidelines/) - Nielsen Norman Group
