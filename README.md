# UX Terms (`uxterm`)

An A–Z glossary of common User Experience (UX) design, UI, research, and writing terms, built with [Astro](https://astro.build/) and React and hosted at [uxterm.amanmittal.me](https://uxterm.amanmittal.me).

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

Many definitions are adapted from UX Companion, a UX glossary app by Cyber-Duck.

## License

MIT License — Copyright (c) 2022 Aman Mittal. See [LICENSE](./LICENSE) for details.
