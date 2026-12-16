---
id: design-systems
slug: /design-systems
title: Design Systems & Design Tokens
seoTitle: "What Is a Design System? Tokens, Parts and Cost"
summary: "Make each part once, use it everywhere, and change it in one place"
description: "A design system is a shared set of design tokens, reusable components and guidelines. Teams build products from the same parts, so one change can update every screen."
tags:
  - UI & Visual Design
  - Information Architecture
situations:
  - "Every screen looks different"
  - "Our buttons are inconsistent"
  - "Change a colour everywhere at once"
  - "Keep teams consistent"
---

### What a design token is

A token is a design choice with a name. Instead of typing a colour code on every screen, you give it a name and use the name.

`--color-action: #2b2f9e`

Change the value once, and everything that uses the name follows. Tokens can hold colours, spacing, text sizes, corner sizes and more.

### Style guide, pattern library or design system

* **Style guide:** rules for how things look and sound, such as colours, logos and tone of voice.
* **Pattern library:** a collection of reusable interface parts.
* **Design system:** both of these, plus the tokens, the code, the guidance and the people who look after it.

People mix these names up, so ask what someone means by them.

### What it costs

A design system is a product, not a one-time project. Someone has to fix it, document it, answer questions and decide what goes in. Without that care, teams slowly stop trusting it and go back to making their own parts.

### When you may not need one

* You have one small product and one or two people designing it.
* The product is still changing shape every week.
* A ready-made public system already covers what you need.

### An example

A bank changes its main blue because the old one was hard to read on white. The colour is a token, so the team changes one value and checks the result. Every screen that uses the token gets the new blue in the next release.

### In an interview

Don't only list components. Explain the problem the system solved, how you got other teams to use it, and how you decided what to add or refuse. Mention accessibility too: fix focus, contrast or keyboard use once in a component, and every product that uses it benefits.

### Related terms

* [Atomic Design](/atomic-design)
* [Pattern Library](/pattern-library)
* [Modular Scale](/modular-scale)

### Resources

* [Design Systems 101](https://www.nngroup.com/articles/design-systems-101/), Nielsen Norman Group
* [Atomic Design](https://atomicdesign.bradfrost.com/), Brad Frost
* [GOV.UK Design System](https://design-system.service.gov.uk/), a public system you can explore
* [Design Tokens Community Group](https://www.designtokens.org/), the group behind a shared token format
