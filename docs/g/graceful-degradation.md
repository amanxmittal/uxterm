---
id: graceful-degradation
slug: /graceful-degradation
title: Graceful Degradation
tags:
  - UI & Visual Design
  - Accessibility & Ethics
description: "Building an application for modern browsers while ensuring it remains functional in older browsers"
situations:
  - "Support old browsers"
  - "What happens when a feature is not supported"
---

#### Define

**Building an application for modern browsers while ensuring it remains functional in older browsers**

Graceful degradation is a practice which enables the use of modern internet browser features, without sacrificing accessibility in older browsers.

For example, rounded corners on elements can be achieved with simple CSS rules in modern browsers, and simply not shown in older browsers. A website which ‘gracefully degrades’ may not appear the same in older browsers, but will typically retain core functionality and usability.

Care should be taken that the user experience is not compromised. For example, telling users to upgrade their browser is not ‘graceful’.

The approach is associated and compared to progressive enhancement. Both approaches can be combined to offer the best support for a variety of browsers.

#### In Practice & Interviews

* **Example:** A rich interactive data chart falling back to a clean, scrollable HTML data table if WebGL or third-party scripts fail to load on a slow connection.
* **In an interview:** Pair Graceful Degradation (top-down fallback) with Progressive Enhancement (bottom-up layering) and note why resilience matters for low-bandwidth users.

#### Related Terms

* [Progressive Enhancement](/progressive-enhancement)
* [Adaptive Web Design (AWD)](/adaptive-web-design)
* [Web Accessibility](/web-accessibility)

#### Resources

* 📃 [Fault tolerance](https://en.wikipedia.org/wiki/Fault_tolerance) - Wikipedia
* 📃 [Graceful degradation](https://developer.mozilla.org/en-US/docs/Glossary/Graceful_degradation) - MDN Web Docs
* 📃 [Graceful degradation versus progressive enhancement](https://www.w3.org/wiki/Graceful_degradation_versus_progressive_enhancement) - W3C