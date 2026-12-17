# UX Bazaar revamp plan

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
| Recognition over Recall page | Built |
| Progressive Disclosure page | Built |
| Homepage street, search and A to Z | Built |
| Topics signpost, seven lanes and Practice | Built |
| Header, footer, search dialog | Built, recolours per page |
| Standard term page (93 terms) | Built, one colour per topic |
| Text | All 100 terms rewritten in plain words and fact-checked. A word-for-word check finds no copied UX Companion sentences |
| Live site | The new version, since 16 December 2026 |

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
- [x] Set up Google Search Console and submit the sitemap.
- [x] Add simple, cookie-free analytics (Cloudflare Web Analytics, in `BaseLayout.astro`).
- [x] Remove the second public copy at `uxterm.vercel.app`.

**What to expect:** Nielsen Norman Group, Laws of UX and Wikipedia have years of links behind them. Nobody can promise the top spot, and new pages usually take months to climb. The realistic way in is smaller searches ("Hick's Law example", "Hick's Law vs Miller's Law") and interactive pages that people choose to link to.

## Phase 7: Launch

- [x] Lighthouse on phone: 95+ for performance, 100 for accessibility. Tested 12 page types on a local copy on 16 December 2026: 99 or 100 for speed, 100 for everything else.
- [x] Automatic accessibility check (axe) on every page, light and dark, desktop and phone, and after pressing the buttons on every activity.
- [x] Keyboard, 200% zoom and reduced motion tested in desktop Chrome. Known limit: forcing extra letter spacing can push a big painted title off the side.
- [x] No copied text on any published page.
- [x] Merge to `main`, watch the Netlify deploy, test the old links, and check that `/hicks-law` opens without a slash being added.

## Final audit (17 December 2026)

| Checked | Result |
|---|---|
| Speed | React swapped for Preact: page code went from 57 KB to 21 KB, and whole pages are 16 to 35% lighter. Files with a fingerprint in their name are now kept by the browser for a year |
| Design and accessibility | All 111 pages, in light and dark, on desktop and phone: no axe problems, no sideways overflow, no errors |
| Games and demos | Every one played on the old and new code with the same clicks: same result |
| Links | 230 internal and 270 external: none found dead. Two journal pages block automatic checks |
| Security | Content rules and other safety headers added in `public/_headers`. No secrets in the code. No cookies, accounts or forms that send data |
| Packages | 5 moderate warnings, all from one SVG tool inside Astro. Don't run `npm audit fix --force`: it would install an older Astro. Update Astro when a fix is out |
| Favicon | New: the street's awning with "UX" painted below (`public/favicon.svg`) |

If you add an outside script, font or picture host, add its address to the content rules in `public/_headers`, or browsers will block it.

# Everything still to do

Building has stopped here on purpose. This is the full list.

## Move to uxbazaar.com

In this order. If the new version goes live before the domain works, old links lead to a broken address.

- [x] Cloudflare, DNS for `uxbazaar.com`: delete the registrar's parking records for `uxbazaar.com` and keep only the Netlify one. Set it and `www` to "DNS only".
- [x] Netlify, Domain management: `uxbazaar.com` is the primary domain, `uxterm.amanmittal.me` stays as a domain alias, and the certificate covers both.
- [x] Publish the rename and the final audit's changes, then check the live site.
- [x] Cloudflare Web Analytics: add `uxbazaar.com` and put its new token in `src/layouts/BaseLayout.astro`.
- [x] Google Search Console: add `uxbazaar.com`, submit its sitemap, then use Settings, Change of address on the old property. Keep the old address redirecting for at least a year.

## Before submitting to the award sites

- [ ] Try it in Safari, on a real iPhone and on a low-cost Android phone. Look hardest at the sideways street: is it smooth, and is it too long?
- [ ] Try it with a screen reader.
- [ ] Watch 3 to 5 people use it without helping them. Can they find a term in under 10 seconds, and explain an idea after playing its page?
- [ ] Paste a link into a chat to see its picture.

## Submit

- [ ] Awwwards, CSS Design Awards and Godly.

## Google Search Console

- [ ] Request indexing for the homepage, `/hicks-law`, `/fitts-law`, `/anchoring`, `/card-sorting`, `/design-systems`, `/recognition-over-recall` and `/progressive-disclosure`.
- [ ] From 24 December 2026: check that the new sitemap says "Success" with about 110 pages.
- [ ] Check that visits show up in Cloudflare Web Analytics.

## Content

- [ ] Merge or cut weak entries. 100 is not a target. UX Versus UI and User Experience overlap, as do Web Accessibility and Inclusive Design. Use Search Console data to choose.
- [ ] Add your own examples from public services such as DigiLocker, where you are allowed to share them. No other glossary has these.
- [x] Update the credit line: the glossary began with UX Companion, and every definition has since been rewritten.

## Later

- [ ] Support link, after the award submissions. First check that the payment service can pay out to an Indian bank account and takes UPI. Then put its address in `SUPPORT_URL` in `src/data/site.mjs`: the "buy me a chai" links on the homepage and in the footer stay hidden until then.
- [ ] Add one or two worlds a month, chosen from Search Console data. The street is full at eight, so each new one takes a shop's place.
- [ ] Optional: show how other visitors did ("most people took twice as long with 24 dishes"). Original data earns links. It needs a small database and a clear privacy note.
- [ ] Update packages every few months: Astro first, then Sass 2.

| Idea for a world | Place |
|---|---|
| Gestalt Laws | Dots joining into a rangoli floor pattern |
| Mapping | A wall of unlabelled light switches |
| Social Proof | Two tea stalls, one with a queue |
| Color Theory | Mixing powders at Holi |
| Chunking | Hearing a phone number read aloud |
| Peak-end Rule | Rating a long train journey |

## Decisions made

- The bazaar is the idea for the whole site.
- The name and wordmark are "UX Bazaar", changed from "UX Terms" on 17 December 2026. The repository is still called `uxterm`.
- The address is `uxbazaar.com`. `uxterm.amanmittal.me` redirects to it, page by page, and must stay connected to the same Netlify site. The name and address are set in `src/data/site.mjs`.

