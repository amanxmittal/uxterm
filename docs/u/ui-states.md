---
id: ui-states
slug: /ui-states
title: UI States (Empty, Loading, Error)
seoTitle: "UI States: Empty, Loading, Error and More"
tags:
  - UI & Visual Design
  - Testing & Validation
summary: "The different versions of a screen: full, empty, loading, part-filled and broken"
description: "UI states are the versions of a screen people meet: ideal, empty, loading, partial and error. Learn what to show in each one, with simple rules for waiting times."
situations:
  - "The app feels slow while loading"
  - "What to show while people wait"
  - "What to show when there is no data"
  - "Loading spinner or skeleton"
  - "What to show when something goes wrong"
---

### What it means

Designers often draw a screen on its best day, with ten lovely photos and short names. Real people also see it empty, waiting, half full and broken. Each of those needs a design too.

### The five states

Scott Hurff calls these the UI stack:

* **Ideal:** everything is there. Try it with long names and real content.
* **Empty:** nothing yet. Say what will appear here and how to add the first one.
* **Loading:** show that something is happening.
* **Partial:** only one or two items. Make sure it doesn't look broken.
* **Error:** say what went wrong in plain words, and what to do now.

### How to handle waiting

* **Under 1 second:** you usually don't need anything.
* **2 to 10 seconds:** show a spinner, or a skeleton, which is a grey outline of the page.
* **Over 10 seconds:** show a progress bar, so people know how long is left.

### Watch out

"Nothing found" and "Something broke" must not look the same. If the search failed and you show an empty list, people believe there's nothing there.

And never throw away what someone typed because of an error.

### An example

You filter a list of jobs and get no results. A blank page looks broken. "No night jobs in Pune. Remove 'night' to see 14 others" tells you what happened and gives you the way out.

### In an interview

Show the empty and error states from your portfolio without being asked. Many candidates only show the perfect screen, and engineers will notice the difference.

### Related terms

* [Microinteractions](/microinteractions)
* [Learnability](/learnability)
* [Graceful Degradation](/graceful-degradation)

### Resources

* [How to fix a bad user interface](https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/), Scott Hurff on the UI stack
* [Designing Empty States](https://www.nngroup.com/articles/empty-state-interface-design/), Nielsen Norman Group
* [Skeleton Screens 101](https://www.nngroup.com/articles/skeleton-screens/), Nielsen Norman Group
* [Error-Message Guidelines](https://www.nngroup.com/articles/error-message-guidelines/), Nielsen Norman Group
