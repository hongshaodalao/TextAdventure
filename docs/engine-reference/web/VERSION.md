# Web Platform — Version Reference

| Field | Value |
|-------|-------|
| **Platform** | HTML5 / CSS3 / JavaScript (ES2024+) |
| **Runtime** | Modern browsers (Chrome 120+, Firefox 120+, Safari 17+, Edge 120+) |
| **Project Pinned** | 2026-06-04 |
| **Last Docs Verified** | 2026-06-04 |
| **LLM Knowledge Cutoff** | May 2025 |
| **Risk Level** | LOW — vanilla JavaScript and Web APIs are stable and well-covered by training data |

## Technology Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Markup** | HTML5 | Living Standard |
| **Styling** | CSS3 | Living Standard |
| **Language** | JavaScript | ES2024 (ES15) |
| **Runtime** | Browser | Modern evergreen browsers |
| **Package Manager** | npm | 10.x (dev dependencies only) |
| **Node.js** | Node.js | 24.x (development tooling only) |

## Key Web APIs Used

| API | Purpose | Browser Support |
|-----|---------|-----------------|
| **DOM API** | Story rendering, UI manipulation | All modern browsers |
| **CSS Animations/Transitions** | Text fade-in, choice button animations | All modern browsers |
| **localStorage** | Save/load game progress | All modern browsers |
| **Fetch API** | Loading story files (Markdown) | All modern browsers |
| **History API** | Browser back/forward navigation through story | All modern browsers |
| **Web Audio API** | Optional sound effects (post-MVP) | All modern browsers |

## No Engine Version

This project uses vanilla web technologies — there is no game engine version to pin.
The "engine" is the browser itself. Web standards (HTML, CSS, JavaScript) are
backward-compatible by design; no migration guides are needed.

## Note

Vanilla JavaScript and core Web APIs are extremely stable and well within the
LLM's training data. No reference docs are needed for basic web development.

If the project later adopts a build tool (Vite, esbuild) or framework (React,
Vue, Svelte), run `/setup-engine refresh` to add relevant reference docs.
