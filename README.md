# Canvas Web Builder

A visual mini website builder built with React, Vite, and Tailwind CSS. Add components to a canvas, style them, preview the page, and export clean HTML.

## Getting started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Features

- Add heading, paragraph, button, image, card, divider, navbar, and footer components
- Click to select, drag ⋮⋮ to reorder, duplicate, move up/down, and delete components
- Real-time style editing in the settings panel
- Save and load projects via localStorage
- Full-page preview mode
- Export complete HTML with copy and download

## Project structure

```
src/
  App.jsx
  components/
    TopBar.jsx
    Sidebar.jsx
    Canvas.jsx
    SettingsPanel.jsx
    ComponentRenderer.jsx
    ExportModal.jsx
  utils/
    defaultComponents.js
    exportHtml.js
```
