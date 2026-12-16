---
id: progressive-enhancement
slug: /progressive-enhancement
title: Progressive Enhancement
seoTitle: "Progressive Enhancement: Meaning and Example"
tags:
  - UI & Visual Design
  - Accessibility & Ethics
summary: "Start with a basic version that works everywhere, then add extras"
description: "Progressive enhancement starts with a simple page that works for everyone, then adds extras where they're supported. Learn the layers, with a clear example."
situations:
  - "Make it work without JavaScript"
  - "Start with a basic version that works everywhere"
---

### What it means

You build in layers, and each layer may fail without hurting the one below.

1. **Content and links, in HTML.** People can already read, click and send a form.
2. **The look, in CSS.** It becomes pleasant.
3. **Extra behaviour, in JavaScript.** It becomes quicker and smoother.

Everyone gets the first layer. Most people get all three.

### Where it comes from

Steven Champeon and Nick Finck introduced the name at a conference in 2003.

### Why it still matters

It isn't only about old browsers. Scripts fail for anyone: in a tunnel, on hotel Wi-Fi, or when a blocker stops one file. A solid first layer also helps [screen readers](/web-accessibility) and search engines.

### Watch out

Some things can't work without scripts, such as a video editor or a live map. Don't pretend they can. Do make sure the pages around them still work, such as sign-in, help and prices.

It's easy to mix up with [graceful degradation](/graceful-degradation), which starts with the full version and adds fallbacks.

### An example

A library's search is a plain form that opens a page of results. When scripts load, results appear as you type. A student on a slow train gets the plain version, and still finds the book.

### In an interview

Draw the three layers and take them away one at a time, saying what people can still do. It's a short, clear way to show that you think about real conditions.

### Related terms

* [Graceful Degradation](/graceful-degradation)
* [Web Accessibility](/web-accessibility)
* [Mobile-First Design](/mobile-first-design)

### Resources

* [Understanding Progressive Enhancement](https://alistapart.com/article/understandingprogressiveenhancement/), Aaron Gustafson, A List Apart
* [Building a robust frontend using progressive enhancement](https://www.gov.uk/service-manual/technology/using-progressive-enhancement), GOV.UK Service Manual
* [Progressive enhancement](https://en.wikipedia.org/wiki/Progressive_enhancement), Wikipedia
