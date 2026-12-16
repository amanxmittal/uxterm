// Practice cards: an everyday situation, the term that explains it, two wrong answers and the reason.
// Wrong answers must be clearly wrong once you know the terms. Check both before adding a card.
const card = (answer, wrong, situation, why) => ({ answer, wrong, situation, why });

export const PRACTICE_CARDS = [
  // UX laws and psychology
  card('hicks-law', ['fitts-law', 'peak-end-rule'], 'A juice stall adds 40 new flavours. The queue gets slower, and some people leave without ordering.', 'More choices take longer to decide between.'),
  card('fitts-law', ['hicks-law', 'anchoring'], 'On a phone, a tiny Close button sits in the far top corner. People keep missing it.', 'Small targets that are far away take longer to hit.'),
  card('anchoring', ['social-proof', 'reciprocity'], 'A shop shows you a $900 jacket first. After that, $400 feels cheap.', 'The first number pulls your idea of a fair price towards it.'),
  card('social-proof', ['anchoring', 'reciprocity'], 'Two restaurants stand side by side. Everyone joins the one that is already full.', 'When we’re unsure, we copy what other people do.'),
  card('reciprocity', ['social-proof', 'millers-law'], 'A bakery hands you a free sample. You buy a cake you hadn’t planned to.', 'When someone gives us something, we want to give something back.'),
  card('peak-end-rule', ['satisficing', 'millers-law'], 'A trip goes well for five days, then the airline loses your bag on the way home. You remember the whole trip as terrible.', 'We judge an experience by its strongest moment and its ending.'),
  card('chunking', ['hicks-law', 'leading'], 'A 16-digit card number is printed in four groups of four, so it’s easier to read and check.', 'Small groups are easier to take in than one long string.'),
  card('millers-law', ['fitts-law', 'satisficing'], 'Someone reads you a 12-digit number once. By the time you find a pen, half of it is gone.', 'We can only hold a few things in short-term memory at once.'),
  card('cognitive-load', ['mapping', 'aesthetic-usability-effect'], 'One screen asks you to compare five plans, remember a code and convert a currency. You give up.', 'It asks your mind to do too much at the same time.'),
  card('satisficing', ['social-proof', 'peak-end-rule'], 'You need a hotel for one night. You book the first one that looks fine, not the best of all 200.', 'People often stop at “good enough” instead of finding the best.'),
  card('recognition-over-recall', ['chunking', 'fitts-law'], 'You can’t remember a song’s name, but you spot it at once in your recently played list.', 'Spotting something is easier than pulling it from memory.'),
  card('mental-conceptual-model', ['recognition-over-recall', 'progressive-disclosure'], 'People delete an app from their phone and expect that to cancel the subscription. It doesn’t.', 'How they think it works is different from how it really works.'),
  card('affordance', ['skeumorphism', 'reciprocity'], 'A door has a flat metal plate and no handle. Without thinking, you push it.', 'The shape of the door tells you what you can do with it.'),
  card('mapping', ['grid', 'fitts-law'], 'Four burners sit in a square, but their knobs are in a row. You keep turning on the wrong one.', 'The layout of the controls doesn’t match what they control.'),
  card('constraint', ['graceful-degradation', 'progressive-disclosure'], 'A travel site greys out past dates, so you can’t book a flight for yesterday.', 'It prevents the mistake by limiting what you can do.'),
  card('aesthetic-usability-effect', ['social-proof', 'visual-weight'], 'Two apps work in exactly the same way. People say the prettier one is easier to use.', 'We tend to believe that good-looking things work better.'),
  card('ockhams-razor', ['8020-rule', 'kano-model'], 'Two designs solve the problem equally well. The team picks the one with fewer parts.', 'When two options work equally well, choose the simpler one.'),
  card('hook-model', ['tunnelling', 'anchoring'], 'A notification makes you open an app. You find a surprise, post a photo, and come back tomorrow to see who replied.', 'Trigger, action, changing reward, investment: a loop that builds a habit.'),
  card('foggs-behaviour-model', ['kano-model', 'peak-end-rule'], 'You want to exercise, and the app makes it easy. But nothing ever reminds you, so you never start.', 'People act when motivation, ability and a prompt come together.'),
  card('gestalt-laws-of-grouping', ['affordance', 'fitts-law'], 'A price sits close to one photo and far from the others. You know which item it belongs to, with no label.', 'We see things that are close together as one group.'),
  card('signal-to-noise-ratio', ['the-fold', 'grid'], 'A train page has three banners, two pop-ups and a chat bubble. You can’t find the departure time.', 'The useful information is buried under things you don’t need.'),
  card('flexibility-usability-tradeoff', ['omni-channel-ux', '8020-rule'], 'One remote runs every device in the house. It has 60 buttons, and nobody can change the channel.', 'The more a thing can do, the harder it gets to use.'),
  card('kairos', ['social-proof', 'hook-model'], 'A food app asks for a rating just after a meal you enjoyed, not while you’re ordering.', 'The same message works better at the right moment.'),
  card('law-of-triviality', ['color-theory', 'agile'], 'A team spends an hour on the button colour and two minutes on the payment system.', 'Small, easy topics get far more attention than they deserve.'),
  card('8020-rule', ['millers-law', 'hicks-law'], 'Your app has 50 features, but most people use the same ten almost all the time.', 'A small part of the product does most of the work.'),
  card('tunnelling', ['sitemap', 'hook-model'], 'A tax website shows one question per page and a clear Next button until you’re done.', 'It leads people through a fixed path, one step at a time.'),
  card('cognitive-bias', ['satisficing', 'social-proof'], 'You love your own design. During the test, you only notice the comments that agree with you.', 'A thinking error is shaping your judgment. This one is called confirmation bias.'),

  // Research
  card('card-sorting', ['personas', 'brainstorming'], 'You give people 30 product names and ask them to make groups that make sense to them.', 'Their groups show you where they expect to find things.'),
  card('ethnography', ['heuristic-evaluation', 'card-sorting'], 'To design a farming app, a researcher spends two weeks with farmers, watching how they really work.', 'You learn by observing people in their own surroundings.'),
  card('think-aloud-protocol', ['laddering', 'eye-tracking'], 'During a test, you ask someone to say whatever is on their mind while they use the app.', 'Hearing their thoughts shows you why they get stuck.'),
  card('laddering', ['think-aloud-protocol', 'ab-testing'], 'They like the app because it’s fast. You ask why that matters, then why again, until you reach the real reason.', 'Each “why” takes you one step closer to what they value.'),
  card('eye-tracking', ['ab-testing', 'think-aloud-protocol'], 'A camera records exactly where people look on a page. Almost nobody looks at the banner.', 'It measures where attention goes, not what people say.'),
  card('personas', ['user-journey', 'job-stories'], 'Everyone on the team imagines a different customer. You write one page about a typical one, based on research.', 'A shared character keeps the team designing for the same person.'),
  card('user-journey', ['sitemap', 'personas'], 'You draw every step of renewing a passport, from hearing about it to holding the new one, and mark the painful parts.', 'It maps the whole experience over time, not one screen.'),
  card('job-stories', ['personas', 'user-journey'], 'You write: “When I’m running late, I want to see the next bus, so I can decide whether to walk.”', 'It describes the situation and the motivation, not the type of person.'),
  card('user-stories', ['wireframe', 'ethnography'], 'A note on the team board says: “As a customer, I want to save my address, so that I can order faster.”', 'It describes a feature in one plain sentence, from the user’s side.'),
  card('participatory-design', ['user-testing', 'heuristic-evaluation'], 'Patients, nurses and designers sit together and sketch the new hospital app.', 'The people affected help to design it, not just to test it.'),
  card('brainstorming', ['heuristic-evaluation', 'card-sorting'], 'For 20 minutes the team writes down every idea it can think of. Judging comes later.', 'First get many ideas, then choose.'),

  // Information architecture
  card('findability', ['sitemap', 'leading'], 'Your site has a refund page, but people still email support because they never come across it.', 'The information exists, but it isn’t where people look.'),
  card('folksonomy', ['sitemap', 'five-hat-racks'], 'On a photo site, nobody sets the categories. People add their own tags, such as #streetfood.', 'The users create the labels, not the site’s owner.'),
  card('sitemap', ['wireframe', 'user-journey'], 'Before anyone designs a screen, you draw a tree that shows every page and what sits under it.', 'It shows the whole structure of a site at a glance.'),
  card('url-first-design', ['sitemap', 'folksonomy'], 'Someone reads /recipes/mango-pickle and knows what the page is about before opening it.', 'The web address was planned so that people can read it.'),
  card('five-hat-racks', ['kano-model', 'folksonomy'], 'The same list of films can go by name, year, genre or rating. You choose the order that helps most.', 'There are only a few basic ways to organise anything.'),
  card('content-strategy', ['ux-writing', 'five-hat-racks'], 'Half the help articles are out of date, and nobody knows who should fix them. You make a plan.', 'It decides what to publish, who looks after it and when it goes.'),

  // Interface
  card('progressive-disclosure', ['progressive-enhancement', 'chunking'], 'A camera app shows one big button. Manual settings appear only when you tap Advanced.', 'Show the basics first, and the rest when someone asks for it.'),
  card('progressive-enhancement', ['progressive-disclosure', 'responsive-web-design'], 'A form works in any browser, even an old one. Newer browsers also get live checking and smooth animation.', 'Start with a basic version that works for all, then add extras.'),
  card('graceful-degradation', ['progressive-disclosure', 'skeumorphism'], 'The 3D map won’t run in an old browser, so people there see a simple picture of the map instead.', 'The full version comes first, with a working fallback behind it.'),
  card('responsive-web-design', ['native-web-hybrid-apps', 'omni-channel-ux'], 'Three columns on a laptop become one column on a phone. It’s the same page.', 'One layout adjusts itself to fit the screen.'),
  card('mobile-first-design', ['minimum-viable-product', 'graceful-degradation'], 'You design the small phone screen before anything else, then decide what to add on a laptop.', 'The small screen makes you choose what matters most.'),
  card('ui-states', ['wireframe', 'progressive-disclosure'], 'A new user opens the app and sees a blank white screen. Nobody planned for the time before there is any data.', 'Empty, loading and error screens need designing too.'),
  card('ux-writing', ['content-strategy', 'leading'], 'The error says “Invalid input 0x3F”. You change it to “Enter a 10-digit phone number”.', 'Clear words tell people what to do next.'),
  card('design-systems', ['style-tiles', 'color-theory'], 'The brand colour changes. One person edits a single value, and every screen gets the new colour.', 'Shared parts and named values mean you change things once.'),
  card('leading', ['modular-scale', 'visual-weight'], 'The words are clear, but the lines are so close together that your eyes keep losing their place.', 'Leading is the space between lines of text.'),
  card('legibility-vs-readability', ['color-theory', 'modular-scale'], 'Each letter is easy to make out, but the text is one endless block, so nobody reads it.', 'Clear letters make it legible. Good layout makes it readable.'),
  card('skeumorphism', ['aesthetic-usability-effect', 'style-tiles'], 'A notes app looks like a yellow paper pad, torn edge and all.', 'A digital thing copies the look of a physical one.'),
  card('visual-weight', ['fitts-law', 'leading'], 'Everything on the page is grey except one big red button. Everyone looks there first.', 'Size, colour and contrast make some things pull your eye.'),
  card('microinteractions', ['hook-model', 'the-fold'], 'You tap the heart. It pops and turns red, and you know your like was saved.', 'One tiny moment of feedback for one small action.'),
  card('wireframe', ['style-tiles', 'sitemap'], 'You show the client a plain layout of grey boxes, with no colours or photos, to agree on what goes where.', 'It settles the structure of a page before the looks.'),
  card('ai-ux-patterns', ['social-proof', 'privacy-by-design'], 'A chatbot shows where its answer came from and lets you correct it.', 'People trust AI more wisely when they can check it and stay in control.'),

  // Testing
  card('ab-testing', ['multivariate-testing', 'color-theory'], 'Half your visitors see a green button and half see a blue one. You keep the one that gets more sign-ups.', 'Two versions, one difference, and real behaviour decides.'),
  card('multivariate-testing', ['ab-testing', 'iterative-design'], 'You test two headlines, two photos and two buttons at once, in all eight combinations.', 'It tests several changes together to find the best mix.'),
  card('heuristic-evaluation', ['user-testing', 'think-aloud-protocol'], 'Three experts go through the app with a list of usability rules. No users are in the room.', 'Experts check a design against known rules of thumb.'),
  card('user-testing', ['ab-testing', 'heuristic-evaluation'], 'You give five people a task, stay quiet, and watch where they get stuck.', 'Watching real people use it shows you what’s confusing.'),
  card('paper-prototyping', ['wireframe', 'card-sorting'], 'You sketch each screen on paper. When someone “taps” a button, you swap the sheet.', 'You can test an idea before anyone writes code.'),
  card('iterative-design', ['minimum-viable-product', 'ab-testing'], 'You make a version, test it, fix it and test again. The fourth one finally works.', 'Design gets better in repeated rounds, not in one go.'),

  // Strategy
  card('minimum-viable-product', ['paper-prototyping', 'product-led-growth'], 'Before building a grocery app, two friends take orders by text message to see if anyone wants it.', 'The smallest real version tells you if the idea is worth building.'),
  card('kano-model', ['8020-rule', 'peak-end-rule'], 'Nobody praises a hotel for hot water, but everyone complains without it. A free upgrade delights them.', 'Some features are simply expected, and others are a happy surprise.'),
  card('product-led-growth', ['social-proof', 'minimum-viable-product'], 'People try the free version and invite their teammates. Soon the company pays, and no salesperson ever called.', 'The product itself brings in new customers.'),
  card('omni-channel-ux', ['responsive-web-design', 'native-web-hybrid-apps'], 'You fill a cart on your phone, finish on your laptop and collect it from the shop. Everything matches.', 'Every channel works as one connected experience.'),
  card('agile', ['heuristic-evaluation', 'product-led-growth'], 'The team works in two-week rounds, shows what it built and changes the plan as it learns.', 'Short cycles make it cheap to change direction.'),

  // Accessibility and ethics
  card('dark-patterns', ['constraint', 'tunnelling'], 'Signing up takes one tap. Cancelling means calling a number that’s only open on weekday mornings.', 'The design works against people on purpose.'),
  card('web-accessibility', ['ux-writing', 'affordance'], 'Someone who can’t see the screen tries to buy a ticket. Their screen reader only says “button, button, button”.', 'The site has to work for people who use assistive technology.'),
  card('inclusive-design', ['responsive-web-design', 'persuasive-design'], 'Captions were made for deaf viewers. People on noisy trains use them too.', 'Designing for people who are often left out helps many others.'),
  card('privacy-by-design', ['minimum-viable-product', 'constraint'], 'One torch app asks for your contacts. Your team builds one that asks for nothing, because it needs nothing.', 'Protecting personal data is part of the design from day one.'),
];
