---
id: ai-ux-patterns
slug: /ai-ux-patterns
title: AI & LLM UX Patterns
summary: "Interaction patterns designed to make AI-powered products transparent, controllable, and trustworthy"
description: Interaction patterns for generative AI and machine learning products, covering trust, latency, transparency, and human-in-the-loop control.
tags:
  - UI & Visual Design
  - Accessibility & Ethics
situations:
  - "Design a chatbot or AI assistant"
  - "Users don't trust AI answers"
  - "The AI gets things wrong"
---

#### Define

**Interaction patterns designed to make AI-powered products transparent, controllable, and trustworthy**

AI and Large Language Model (LLM) interfaces shift software from deterministic command-and-control systems to probabilistic, intent-based interactions. Because AI outputs can be slow, uncertain, or occasionally inaccurate ("hallucinations"), AI UX focuses on setting clear expectations and keeping humans in control.

Core AI UX patterns include:

* **Streaming & Latency Feedback:** Rendering tokens progressively with clear stop/cancel controls so users aren't left staring at an unresponsive spinner.
* **Explainability & Citations:** Showing sources, confidence cues, or reasoning steps so users can verify claims before acting.
* **Human-in-the-Loop Editing:** Treating AI output as a draft that users can easily regenerate, refine inline, or undo rather than committing irreversible changes automatically.
* **Prompt Scaffolding:** Providing starter prompts, structured templates, and context selectors instead of an intimidating blank text box.

#### In Practice & Interviews

* **Example:** An AI email assistant showing highlighted source links, a clear "AI draft — review before sending" banner, and one-click tone adjustments (`Shorter`, `More formal`) instead of auto-sending replies.
* **In an interview:** Frame AI UX around *calibration of trust*: explain how you design for graceful error recovery, latency, and user agency when system output isn't 100% deterministic.

#### Related Terms

* [Cognitive Load](/cognitive-load)
* [Cooperative Principle](/cooperative-principle)
* [Progressive Disclosure](/progressive-disclosure)

#### Resources

* 📃 [AI: First New UI Paradigm in 60 Years](https://www.nngroup.com/articles/ai-paradigm/) - Nielsen Norman Group
* 📘 [People + AI Guidebook](https://pair.withgoogle.com/guidebook/) - Google PAIR
