# UX Bazaar

An A–Z glossary of common User Experience (UX) design, UI, research, and writing terms, built with [Astro](https://astro.build/) and [Preact](https://preactjs.com/), and hosted at [uxbazaar.com](https://uxbazaar.com).

## Local Development

1. Clone this repository:
   ```bash
   git clone https://github.com/amanxmittal/uxterm.git
   cd uxterm
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm start
   ```
4. Build the static site:
   ```bash
   npm run build
   ```

## Content Structure

- `docs/<letter>/<term>.md`: one Markdown file per term, served at `/<term>`
- `src/data/`: search index, examples, code notes and disciplines
- `src/pages/`: home, term, topic and practice pages

## Credits

This glossary began with UX Companion, an app by Cyber-Duck, and every definition has since been rewritten.

## License

MIT License — Copyright (c) 2022 Aman Mittal. See [LICENSE](./LICENSE) for details.
