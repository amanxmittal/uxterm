---
id: responsive-web-design
slug: /responsive-web-design
title: Responsive Web Design (RWD)
seoTitle: "Responsive Web Design: What It Is and How to Do It"
tags:
  - UI & Visual Design
summary: "One page that rearranges itself to fit any screen"
description: "Responsive web design is one page that rearranges itself to fit any screen. Learn the three parts it's built on, what has changed since, and how to test it."
situations:
  - "The site breaks on phones"
  - "Make a website fit every screen size"
  - "The site looks broken on mobile"
---

### What it means

There's one website, not a phone version and a computer version. As the screen gets narrower, columns stack, images shrink and menus fold. The content and the address stay the same.

### Where it comes from

Ethan Marcotte gave it the name in 2010, in an article for A List Apart. He built it from three parts:

* **Fluid grids:** columns sized in proportions, not fixed pixels.
* **Flexible images:** pictures that never grow wider than their space.
* **Media queries:** rules that change the layout at certain widths.

Today there are newer tools too. With container queries, a card can fit the space it's placed in, not just the whole screen.

### How to use it

* Let your content decide where the layout changes. Make the window narrower until it looks bad, and change it there.
* Keep text lines short on wide screens.
* Check tables, long words and translated text. They break first.

### Watch out

Fitting isn't the same as working. A page can stack neatly and still be slow, or have buttons too close to tap. Try it on a real phone, with one hand. Test the sizes in between too, not only the smallest and the largest.

### An example

A school site shows news, dates and contacts in three columns. On a phone they stack, and the team puts contacts first, because parents on phones are mostly looking for the number to call.

### In an interview

Name the three parts, then talk about a decision: what moved first on the small screen, and why. Anyone can stack columns. Choosing the order is the design work.

### Related terms

* [Mobile-First Design](/mobile-first-design)
* [Adaptive Web Design (AWD)](/adaptive-web-design)
* [Grid](/grid)

### Resources

* [Responsive Web Design](https://alistapart.com/article/responsive-web-design), Ethan Marcotte's original article
* [Learn Responsive Design](https://web.dev/learn/design/), web.dev
* [Responsive web design](https://en.wikipedia.org/wiki/Responsive_web_design), Wikipedia
