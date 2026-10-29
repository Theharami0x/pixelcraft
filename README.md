# PixelCraft — Premium Website Service Website

A responsive 5-page React + Vite website for a premium website design and development studio.

## Pages

1. **Home** — hero, services preview, selected work, studio approach and CTA
2. **Services** — service list, process steps and FAQs
3. **Our Work** — project showcase with category filters
4. **About** — studio story and values
5. **Contact** — project enquiry form that prepares a WhatsApp message

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

Open this folder in VS Code, then run these commands in the terminal:

```bash
npm install
npm run dev
```

Vite will print a local address (usually `http://localhost:5173`). Open that address in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## Set up your WhatsApp number

Open `src/utils.js` and replace:

```js
export const WHATSAPP_NUMBER = "919876543210";
```

with your real WhatsApp number, including the country code but without `+`, spaces or dashes. Example format for India: `919876543210`.

All WhatsApp buttons use this one shared setting. The contact form assembles the entered details into a message and opens WhatsApp so the visitor can review and send it.

## Readable project structure

```text
pixelcraft-agency/
├── public/
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Logo.jsx
│   │   ├── SectionHeading.jsx
│   │   └── WhatsAppButton.jsx
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── Services.jsx
│   │   └── Work.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   ├── styles.css
│   └── utils.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Where to edit

- **Website text and project cards:** `src/data.js`
- **WhatsApp number and message links:** `src/utils.js`
- **Colours, spacing, responsive styling:** `src/styles.css`
- **Navigation and shared layout:** `src/components/`
- **Individual pages:** `src/pages/`

## Notes

- The portfolio projects are clearly marked as concept projects in the Work page. Replace them with your real client projects before publishing.
- This is a frontend website. It does not include a database, admin panel or backend.
- Google Fonts and the decorative visuals use remote resources/CSS, so an internet connection improves the initial presentation.
