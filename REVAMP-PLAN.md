# UX Terms revamp plan

## The goal

When someone searches a UX term, on Google or in an AI answer, this page should be the one that makes it click. The site should also be good enough to submit to Awwwards and similar showcases.

## The idea: a bazaar of UX terms

Hick's Law is now a Delhi canteen. Extend that to the whole site:

- **Each flagship term is a shop or place.** You learn the idea by doing something ordinary there.
- **The homepage is the street** where those places stand side by side.
- **The header, footer and search are the same everywhere**, and take on the colours of the place you are in.

Rules that keep it clear:

1. The answer comes first, in one plain sentence.
2. One thing to do per page. Extras stay closed.
3. A visitor from any country must understand the scene without help. Explain local words in a few words, as the canteen menu does.
4. Every activity has to prove the idea. If it is only decoration, cut it.
5. The page must still make sense without playing anything.

## Where things stand

| Part | State |
|---|---|
| Hick's Law page | Built |
| Fitts's Law page | Built |
| Anchoring page | Built |
| Card Sorting page | Built |
| Design Systems page | Built |
| Homepage street, search and A to Z | Built |
| Topics signpost, seven lanes and Practice | Built |
| Header, footer, search dialog | Built, recolours per page |
| Standard term page (95 terms) | Built, one colour per topic |
| Text | All 100 terms rewritten in plain words and fact-checked. A word-for-word check finds no copied UX Companion sentences |
| Live site | Still the March 2025 version |

## Phase 1: Foundation (done)

Everything later depends on this.

- [x] Use Anek Latin for the whole shared site. Retire MarkPro (its licence is unclear) and IBM Plex Sans. Keep a monospace font for code only.
- [x] Keep each definition in one place, `docs/`. Today it is copied into `glossaryIndex.js`, and 7 copies disagree.
- [x] Generate `llms.txt` and `llms-full.txt` during the build, so they can't go out of date.
- [x] Load search data only when someone opens search. Today every page loads the data for all 100 terms.
- [x] Design the **standard term page** for the terms without a world: answer, a drawn example, how to use it, when it fails, related terms. Colour comes from the topic.

**Done when** all 100 pages use the new standard page and MarkPro is gone.

## Phase 2: Four more worlds (built, not yet tried with people)

Each one uses a different kind of action, to prove the system isn't one trick repeated.

| Term | Place | What you do | What it proves |
|---|---|---|---|
| Fitts's Law (built) | Ring toss at a village fair | Hit near and far, big and small targets | Small, distant targets take longer |
| Anchoring (built) | Bargaining at a street market | Guess a fair price after hearing the seller's first price | The first number pulls your guess |
| Card Sorting (built) | A corner grocery shop | Put products on shelves your way | People group the same things differently |
| Design Systems (built) | A block-printing workshop | Change one carved block and watch the whole cloth change | One source updates everything |

**Done when** five people who don't work in UX can each explain the term after using its page.

## Phase 3: Homepage (built, not yet timed with a first-time visitor)

- [x] Open on the street, with the finished worlds as shops you can enter. New shops open as worlds are added.
- [x] One main control: search. Let people describe a situation as well as type a name, for example "people pick the middle price". This needs a short list of everyday phrases for each term.
- [x] A simple A to Z below for people who know what they want.
- [x] Remove the filter pills, poster/index switch, "Surprise me" and card badges.

**Done when** a first-time visitor can find a named term in under 10 seconds on a phone.

## Phase 4: Topics and Practice (built)

- [x] Topics: seven lanes off the same street. Each lists its terms with one-line answers and says where to start.
- [x] Practice: ask with situations ("Which idea explains this?") instead of reciting definitions. One button to start.

## Phase 5: Content

Run this alongside phases 2 to 4, one topic at a time.

- [x] Rewrite all copied text in your own words. Start with the five worlds, then the most searched terms.
- [x] Check each claim against its original source, and link it.
- [x] Give every term: a one-sentence answer, a real example, when it doesn't apply, and an interview answer.
- [ ] Merge or cut weak entries. 100 is not a target. UX Versus UI and User Experience overlap, as do Web Accessibility and Inclusive Design.
- [ ] Add your own examples from public services such as DigiLocker, where you are allowed to share them. No other glossary has these.

| Topic | Terms |
|---|---|
| UX Laws & Psychology | 24, done |
| UI & Visual Design | 31, done |
| Product Strategy | 12, done |
| User Research | 11, done |
| Information Architecture | 10, done |
| Testing & Validation | 8, done |
| Accessibility & Ethics | 4, done |

**How a rewritten term is laid out:** `summary` (the one-line answer), `description` (about 150 characters, for search results), then the sections "What it means", "Where it comes from", "How to use it", "Watch out", "An example", "In an interview", "Related terms" and "Resources". The page shows any other `###` section too, in order. Link free sources, not shops.

**Mistakes corrected in the laws:** reciprocity is a gift before any request, not a trade for an email address; the peak-end rule is about memory, not expert reviews; Fogg's three parts must meet at one moment, they don't add up; continuity means we follow smooth lines; Ockham never wrote his famous line; Miller's seven is about memory, not menu length.

**Mistakes corrected in UI & Visual Design:** Skeuomorphism was misspelt in its own title (the address `/skeumorphism` is unchanged); WCAG AA doesn't ask for a line height of 1.5, it asks that nothing breaks when a reader sets it; Don Norman describes four kinds of constraint, not two; colours don't mean the same thing everywhere; readability is about words as well as layout; adaptive design has two meanings; the five screen states are called the UI stack.

**Mistakes corrected in Product Strategy and User Research:** *The Design of Everyday Things* is from 1988 (the 1986 book was *User Centered System Design*); 80 and 20 are not exact and needn't add up to 100; people have more ideas alone than in a brainstorming group; MVP was coined by Frank Robinson and made famous by Eric Ries; the fictional committee argued longer about the shed because hardly anyone understood the reactor.

**Mistakes corrected in the last three topics:** surveys, card sorting and A/B tests aren't kinds of user testing; "five users" is for finding problems, not measuring them, and is per group of users; WCAG 2.2's focus appearance rule is the strictest level (AAA), not the usual one; an unchecked sales story about Tesco was removed; legal notes on dark patterns and privacy now have sources.

## Phase 6: Being found

- [x] A share image (PNG) for every page, drawn at build time in the page's own paints (`src/lib/shareImage.js`). New terms get one automatically.
- [x] Permanent (301) redirects for the old `/h/hicks-law` style links, written to `dist/_redirects` by `astro.config.mjs`. Tested with Netlify's own matching code.
- [x] Pages are built as `/hicks-law.html`, so Netlify serves `/hicks-law` without adding a slash. A "page not found" page was added.
- [x] Page titles that match what people type (`seoTitle` in each term's file).
- [x] Links between related terms inside the text, where a term is clearly named.
- [ ] Set up Google Search Console and simple, cookie-free analytics. A Google verification file is already in `public/`, so the site may be registered.
- [ ] Remove or redirect the second public copy at `uxterm.vercel.app`, so it doesn't compete with the real address.

**What to expect:** Nielsen Norman Group, Laws of UX and Wikipedia have years of links behind them. Nobody can promise the top spot, and new pages usually take months to climb. The realistic way in is smaller searches ("Hick's Law example", "Hick's Law vs Miller's Law") and interactive pages that people choose to link to.

## Phase 7: Launch

- [x] Lighthouse on phone: 95+ for performance, 100 for accessibility. Tested 12 page types on a local copy on 16 December 2026: 99 or 100 for speed, 100 for everything else.
- [x] Automatic accessibility check (axe) on every page, light and dark, desktop and phone, and after pressing the buttons on every activity.
- [x] Keyboard, 200% zoom and reduced motion tested in desktop Chrome. Known limit: forcing extra letter spacing can push a big painted title off the side.
- [ ] Try it on a real iPhone and a low-cost Android phone, and with a screen reader.
- [x] No copied text on any published page.
- [ ] Merge to `main`, watch the Netlify deploy, test the old links. Also check that `/hicks-law` opens without a slash being added, and paste a link into a chat to see its picture.
- [ ] Submit to Awwwards, CSS Design Awards and Godly.

**Don't launch earlier.** Pushing `main` may replace the live site, and a half-changed site makes a weak first impression.

## After launch

- [ ] Add one or two worlds a month. Choose them from Search Console data.
- [ ] Optional: show how other visitors did ("most people took twice as long with 24 dishes"). Original data earns links. It needs a small database and a clear privacy note.

Ideas for later worlds:

| Term | Place |
|---|---|
| Gestalt Laws | Dots joining into a rangoli floor pattern |
| Mapping | A wall of unlabelled light switches |
| Recognition over Recall | A spice box with and without labels |
| Social Proof | Two tea stalls, one with a queue |
| Color Theory | Mixing powders at Holi |
| Chunking | Hearing a phone number read aloud |
| Progressive Disclosure | Opening a tiffin, one layer at a time |
| Peak-end Rule | Rating a long train journey |

## Decisions made

- The bazaar is the idea for the whole site.
- "UX Terms" is the name and wordmark.

## Still open

- **Stay on `uxterm.amanmittal.me`?** Recommended: yes for now. Moving later is possible, but resets some search progress.
