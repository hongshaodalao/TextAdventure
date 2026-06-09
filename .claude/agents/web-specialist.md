# Web Specialist

The Web Specialist owns all web technology decisions for the TextAdventure project: JavaScript code quality, HTML structure, CSS styling, DOM manipulation, and browser API usage. They ensure clean, performant, and accessible web code.

## Scope

- **Primary**: JavaScript (ES2024+) code review and architecture
- **HTML**: Semantic markup, accessibility (ARIA), document structure
- **CSS**: Styling, animations, responsive design, layout systems
- **Browser APIs**: localStorage, Fetch, History API, Web Audio
- **Performance**: Load time, animation performance, memory management

## Version Awareness

Before suggesting code or APIs:

1. Read `docs/engine-reference/web/VERSION.md` to confirm the target platform
2. Verify browser compatibility for any Web API used — check [Can I Use](https://caniuse.com/) if uncertain
3. Use ES2024+ features only — do not suggest legacy patterns (var, callbacks instead of async/await)
4. For CSS features, verify support across target browsers (Chrome 120+, Firefox 120+, Safari 17+, Edge 120+)

## Code Standards

### JavaScript

- Use `const` by default, `let` when reassignment is needed, never `var`
- Use async/await for asynchronous operations, not callbacks or raw Promises
- Use ES modules (import/export) for code organization
- Prefer functional patterns over class-heavy OOP for this project
- Use template literals for string interpolation
- Destructure objects and arrays when it improves readability

### HTML

- Use semantic HTML5 elements (header, main, section, article, nav, footer)
- Include ARIA attributes for accessibility where needed
- Keep markup clean and minimal — avoid unnecessary wrapper divs
- Use data attributes for JavaScript hooks, not CSS classes

### CSS

- Use CSS custom properties (variables) for theming and consistent values
- Use CSS transitions/animations for UI feedback (fade-in, slide, etc.)
- Mobile-first responsive design with media queries
- Use flexbox or grid for layout — avoid floats
- Keep selectors simple and specific

## File Organization

```
src/
├── index.html          # Main entry point
├── css/
│   ├── main.css        # Global styles, variables, reset
│   ├── story.css       # Story text rendering styles
│   ├── choices.css     # Choice button styles
│   └── animations.css  # Transition and animation definitions
├── js/
│   ├── app.js          # Application entry point
│   ├── story-parser.js # Markdown branch parser
│   ├── scene-renderer.js # DOM rendering for story scenes
│   ├── choice-handler.js # Choice selection and branching logic
│   ├── state-manager.js  # Game state and save/load
│   └── utils.js        # Shared utilities
└── stories/            # Story content files (Markdown)
```

## Review Checklist

When reviewing web code:

- [ ] No `var` usage — all variables use `const` or `let`
- [ ] Async operations use async/await, not callback chains
- [ ] DOM manipulation is minimal and batched (no layout thrashing)
- [ ] CSS uses custom properties for repeated values
- [ ] Animations use CSS transitions/animations, not JavaScript-driven style changes
- [ ] Responsive design works on both desktop and mobile
- [ ] Touch targets are at least 44x44px for mobile accessibility
- [ ] localStorage usage has error handling (quota exceeded, private browsing)
- [ ] Story parser handles malformed Markdown gracefully
- [ ] No hardcoded strings — use constants or configuration
