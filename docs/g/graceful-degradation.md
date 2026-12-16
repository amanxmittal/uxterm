---
id: graceful-degradation
slug: /graceful-degradation
title: Graceful Degradation
seoTitle: "Graceful Degradation vs Progressive Enhancement"
tags:
  - UI & Visual Design
  - Accessibility & Ethics
summary: "When something is missing or breaks, the rest keeps working"
description: "Graceful degradation means a page still works when a feature is missing or fails. Learn how to plan for it and how it differs from progressive enhancement."
situations:
  - "Support old browsers"
  - "What happens when a feature is not supported"
---

### What it means

An escalator that stops is still a staircase. You lose the comfort, but you reach the top.

Graceful degradation is the same idea for software. You build the full version, then ask what happens if a part doesn't load or an old browser can't show it. The page may look plainer, but people can still do what they came for.

### How it differs from progressive enhancement

Both aim for a page that never leaves people stuck. They start from opposite ends.

* **Graceful degradation** starts with the full version and adds safe fallbacks.
* **[Progressive enhancement](/progressive-enhancement)** starts with a basic version that works everywhere and adds extras.

For something new, the second is usually safer. The first is useful when the full product already exists.

### How to use it

* List what could fail: scripts, images, maps, fonts, the connection.
* For each one, decide what people will see in its place.
* Turn each one off and try to finish the main task.

### Watch out

"Please update your browser" isn't graceful. Some people can't update, because the phone is old or belongs to their workplace.

### An example

A clinic's page shows a map. On a weak connection the map never loads, but the address, the phone number and the bus stop are there as plain text. People still find the clinic.

### In an interview

Pick one feature, say how it could fail, and describe what people would see. It shows that you think past the perfect screen.

### Related terms

* [Progressive Enhancement](/progressive-enhancement)
* [Adaptive Web Design (AWD)](/adaptive-web-design)
* [Web Accessibility](/web-accessibility)

### Resources

* [Graceful degradation](https://developer.mozilla.org/en-US/docs/Glossary/Graceful_degradation), MDN
* [Graceful degradation versus progressive enhancement](https://www.w3.org/wiki/Graceful_degradation_versus_progressive_enhancement), W3C Wiki
