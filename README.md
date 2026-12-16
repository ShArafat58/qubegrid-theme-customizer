# QubeGrid Theme Customizer

A theme editor for ecommerce stores. Change the colors, fonts, text, and sections of a storefront on the left, and watch the store update on the right.

**[Open the live demo](https://qubegrid-theme-customizer-delta.vercel.app/)**

Built with Next.js App Router, React, TypeScript, and Tailwind CSS. There is no backend: the app uses mock data and saves your theme in the browser.

![Theme customizer with the General tab open next to the store preview](docs/screenshots/editor.jpg)

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Setup](#setup)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [State management](#state-management)
- [Quality checks](#quality-checks)

## Features

### Customization

| Tab | What you can change |
| --- | --- |
| **General** | Store name, primary color, secondary color, font |
| **Header** | Logo, menu items, announcement bar and its text |
| **Hero section** | Heading, subheading, background image, button text and URL, on/off |
| **Featured products** | Heading, number of products, product selection, on/off |
| **Footer** | Description, contact details, social links, copyright text |

### Live preview

- Every change appears right away, without a page refresh.
- Desktop, tablet, and mobile modes with a smooth transition between them.
- Sections you turn off disappear from the store.
- The preview scales down on small screens, so desktop mode always shows the real desktop layout.

### Bonus challenges

- [x] Undo and redo, with `Ctrl+Z` and `Ctrl+Shift+Z`
- [x] Drag-and-drop section order, also usable with the keyboard
- [x] Local image upload with instant preview
- [x] Reusable dynamic form renderer
- [x] Smooth preview mode transitions
- [x] Confirmation dialog before changes are discarded

### Extras

- **Click to edit:** select a section in the preview to open its settings.
- **Presets:** four ready-made color and font combinations.
- **Contrast check:** a warning when store text falls below the WCAG 4.5:1 ratio.
- **Autosave:** your theme is still there after a refresh.
- **Import and export:** move a theme between browsers as a JSON file.
- **Phone layout:** full-screen preview with a bottom tab bar and a settings sheet.

## Screenshots

| Choosing featured products | Applying a preset |
| --- | --- |
| ![Featured products tab with three products selected](docs/screenshots/featured-products.jpg) | ![Store after the Heirloom preset is applied](docs/screenshots/preset.jpg) |

**On a phone**

![Phone layout showing the preview, the settings sheet, and the store menu](docs/screenshots/phone.jpg)

## Tech stack

| Purpose | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript in strict mode |
| Styling | Tailwind CSS 4, CSS variables for store colors |
| State | React hooks: `useReducer` and Context |
| Accessible UI | Radix UI for tabs, dialog, menu, switch, and toast |
| Drag and drop | dnd-kit |
| Icons | Lucide |
| Tests | Vitest |

## Setup

You need Node.js 20.9 or later. The unit tests need Node.js 22.12 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm start` | Runs the production build |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Checks types |
| `npm test` | Runs the unit tests |

## Project structure

```
src/
├── app/                 Layout, page, and global styles
├── components/
│   ├── animation/       Reveal animation shared by the store sections
│   ├── editor/          Toolbar, settings panel, and form renderer
│   ├── preview/         Preview frame and storefront
│   │   └── sections/    One file per store section
│   └── ui/              Reusable button, dialog, snackbar, and sortable list
│       └── fields/      One file per form field type
├── config/              Tabs, form fields, fonts, and preview modes
├── data/                Mock products, default theme, and presets
├── hooks/               Autosave, undo shortcuts, and preview mode
├── lib/                 Contrast, storage, validation, and image helpers
├── store/               Reducer, history, and context
├── styles/              Animation and form styles
└── types/               Theme types
```

## Architecture

The editor and the storefront never talk to each other directly. Both read from one theme object, and only the editor changes it.

```mermaid
flowchart LR
  Page[page.tsx] --> Editor[ThemeEditor]
  Editor --> Shell[EditorShell]
  Shell --> Toolbar[EditorToolbar]
  Shell --> Panel[SettingsPanel]
  Shell --> Frame[PreviewFrame]
  Panel --> Form[SectionForm]
  Form --> Renderer[FormRenderer]
  Renderer --> Fields[ui/fields]
  Frame --> Store[Storefront]
  Store --> Sections[Header, Hero, Products, Footer]
```

**Forms come from configuration.** `config/editor-fields.ts` lists the fields for each tab, and `FormRenderer` draws them. Adding a setting usually means one line in the type, one in the default theme, and one in this list. TypeScript checks that each field name exists in its section and holds the right kind of value.

**Store colors are CSS variables.** `lib/theme-styles.ts` turns the chosen colors into variables such as `--store-primary` on the storefront element. Tailwind classes like `bg-store-primary` read them, so a color change updates the whole store without affecting the editor. Text on top of a store color switches between dark and light automatically.

**The preview uses container queries.** Store sections respond to the width of the preview frame, not the browser window. That is why mobile mode shows the true mobile layout on a desktop screen.

## State management

```mermaid
flowchart LR
  Edit[Field change] --> Action[edit action]
  Action --> History[themeHistoryReducer]
  History --> Theme[Current theme]
  Theme --> Preview[Storefront]
  Theme --> Form[Form values]
  Theme --> Save[useAutosave]
  Save --> Storage[(localStorage)]
  Storage -->|page load| Theme
```

- **One source of truth.** The full theme lives in a single reducer, and components only read it and send actions.
- **Two reducers, one job each.** `theme-reducer.ts` describes how the theme changes. `theme-history.ts` wraps it with past, present, and future themes, which gives undo and redo for every action.
- **Typing counts as one step.** Quick edits to the same field are merged, so one undo reverts a word instead of a letter. The history keeps the last 50 steps.
- **Two contexts.** Actions and theme data are separate, so a component that only sends actions does not re-render on every change.
- **Saved themes are checked.** Data from `localStorage` or an imported file is validated first. If it is damaged, the app falls back to the default theme or rejects the file.
- **Local state stays local.** The open tab, preview mode, and dialogs use `useState`, because they are not part of the theme.

## Quality checks

- Unit tests cover the reducer, undo history, and theme validation.
- Every input has a label, focus is visible, and drag and drop works with the keyboard.
- Animations turn off for people who prefer reduced motion.
- Uploaded images are resized before saving to fit the browser's storage limit.

## Credits

Product and hero photos are from [Unsplash](https://unsplash.com). The store, products, prices, and contact details are sample data.
