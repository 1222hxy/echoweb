# Echo

A bilingual landing page for an AI journal concept. The conversation and memory previews use sample text from [the English and Chinese copy](i18n/messages.ts). They illustrate the interface without calling a model or storing journal entries.

## Run locally

With Node.js and npm installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) to try the language and theme controls. Use `npm run lint` to check the source and `npm run build` to build the site.

## Code guide

- [Page layout](app/page.tsx) assembles the sections in reading order.
- [Demo](components/demo-section.tsx) presents the sample conversation.
- [Language provider](i18n/provider.tsx) manages the selected language.
- [Theme toggle](components/theme-toggle.tsx) switches the color scheme.
