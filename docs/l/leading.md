---
id: leading
slug: /leading
title: Leading
seoTitle: "Leading in Typography: How Much Line Height to Use"
tags:
  - UI & Visual Design
  - Accessibility & Ethics
summary: "The space between one line of text and the next"
description: "Leading is the space between lines of text, also called line height. Learn how much to use for paragraphs and headings, and what the accessibility rules really ask."
situations:
  - "Lines of text are too close together"
  - "How much line spacing"
---

### What it means

Leading rhymes with "bedding". It's the distance from one line of text to the next. In code, it's called `line-height`.

Too tight, and the eye slips to the wrong line. Too loose, and the paragraph falls apart into separate lines.

### Where it comes from

In the days of metal type, printers put thin strips of lead between the lines to push them apart. The strips are gone, but the name stayed.

### How much to use

* **Paragraphs on a screen:** about 1.5 times the text size is a good start.
* **Large headings:** much less, around 1.1 to 1.2, so the lines stay together.
* **Long lines need more.** The eye has further to travel back.
* **Some scripts need more room,** such as Hindi or Thai, because marks sit above and below the letters.

Print is often tighter. Matthew Butterick suggests 1.2 to 1.45 for most text.

### What the accessibility rules say

People often get this wrong. WCAG's normal level (AA) doesn't tell you to use 1.5. It says that if a *reader* sets the spacing to 1.5, nothing may be cut off or stop working. Only the strictest level (AAA) asks for 1.5 inside paragraphs.

### Watch out

Don't fix the height of boxes that hold text. When someone makes the spacing bigger, the words need somewhere to go.

### An example

A recipe site sets its steps at 16 pixels with 18 pixels from line to line. Cooks keep losing their place. Moving to 24 pixels makes it easy to glance back at the right line.

### In an interview

Say that size, line length and leading work together, so you set them together. Then get the WCAG rule right, because many people don't.

### Related terms

* [Legibility vs Readability](/legibility-vs-readability)
* [Modular Scale](/modular-scale)
* [Web Accessibility](/web-accessibility)

### Resources

* [Line spacing](https://practicaltypography.com/line-spacing.html), Matthew Butterick
* [Understanding Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html), W3C
* [Understanding Visual Presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html), W3C
* [Leading](https://en.wikipedia.org/wiki/Leading), Wikipedia
