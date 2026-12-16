---
id: mobile-first-design
slug: /mobile-first-design
title: Mobile-First Design
seoTitle: "Mobile-First Design: What It Is and How to Do It"
tags:
  - UI & Visual Design
  - Product Strategy
summary: "Design the smallest screen first, then add more as the screen grows"
description: "Mobile-first design starts with the smallest screen and adds more as space grows. Learn why it works, how to do it, and when starting with the phone is wrong."
situations:
  - "Design for phones first"
  - "Most visitors use a small screen"
---

### What it means

Shrinking a full desktop page to fit a phone is painful. Everything seems important, and nothing fits. Starting small turns the problem around. There's only room for what matters, so you decide that first. Then you add things as the screen gets bigger.

### Where it comes from

Luke Wroblewski wrote about it in 2009, and his book *Mobile First* followed in 2011. It's free to read now. He gave three reasons: more and more people were using phones, small screens make you focus, and phones can do things computers couldn't, such as knowing where you are.

### How to use it

* List what people need on the page, in order of importance. That's your phone layout.
* Put the main action where a thumb can reach it.
* As the screen grows, use the space to show more, not just to stretch.
* In code, write the small layout first and add to it with `min-width`.

### Watch out

Mobile first doesn't mean mobile only. A phone layout on a wide screen, with giant text and everything behind a menu button, wastes the space people paid for.

It's also the wrong start if the work is done at a desk. A tool for accountants with huge tables should begin there.

### An example

A train site starts with the phone and has room for one thing: "Where to, and when?" On a laptop, the same question stays at the top, and a price calendar appears beside it.

### In an interview

Say that the point is choosing what matters, not the size of the screen. Then give the numbers that told you which device your users were on.

### Related terms

* [Responsive Web Design (RWD)](/responsive-web-design)
* [Adaptive Web Design (AWD)](/adaptive-web-design)
* [Progressive Enhancement](/progressive-enhancement)

### Resources

* [Mobile First](https://www.lukew.com/ff/entry.asp?933), Luke Wroblewski's 2009 article
* [Mobile First](https://www.lukew.com/resources/mobile_first.asp), the book, free to read
