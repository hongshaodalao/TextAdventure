# Technical Preferences

<!-- Populated by /setup-engine. Updated as the user makes decisions throughout development. -->
<!-- All agents reference this file for project-specific standards and conventions. -->

## Engine & Language

- **Engine**: Custom Web (HTML5 / CSS3 / JavaScript)
- **Language**: JavaScript (ES2024+)
- **Rendering**: DOM-based (no Canvas/WebGL — pure HTML/CSS rendering)
- **Runtime**: Modern browsers (Chrome 120+, Firefox 120+, Safari 17+, Edge 120+)

## Input & Platform

<!-- Written by /setup-engine. Read by /ux-design, /ux-review, /test-setup, /team-ui, and /dev-story -->
<!-- to scope interaction specs, test helpers, and implementation to the correct input methods. -->

- **Target Platforms**: Web / Browser
- **Input Methods**: Mouse, Keyboard, Touch
- **Primary Input**: Mouse/Touch (click/tap on choices)
- **Gamepad Support**: None
- **Touch Support**: Full
- **Platform Notes**: Must work on both desktop and mobile browsers. Responsive design required. No hover-only interactions (touch devices don't have hover).

## Naming Conventions

- **Classes**: N/A (vanilla JS, no class-heavy architecture)
- **Variables**: camelCase (e.g., `currentScene`, `playerChoice`)
- **Functions**: camelCase (e.g., `loadStory()`, `handleChoice()`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_CHOICES`, `TRANSITION_DURATION`)
- **Files**: kebab-case (e.g., `story-parser.js`, `scene-renderer.js`)
- **CSS Classes**: kebab-case (e.g., `story-text`, `choice-button`, `scene-transition`)
- **HTML IDs**: kebab-case (e.g., `story-container`, `choice-panel`)

## Performance Budgets

- **Target Framerate**: 60fps (CSS animations/transitions)
- **Frame Budget**: 16.6ms
- **Draw Calls**: N/A (DOM-based rendering)
- **Memory Ceiling**: < 50MB (text-based content, minimal memory footprint)

## Testing

- **Framework**: [TO BE CONFIGURED]
- **Minimum Coverage**: [TO BE CONFIGURED]
- **Required Tests**: Story parser correctness, branching logic, save/load integrity

## Forbidden Patterns

<!-- Add patterns that should never appear in this project's codebase -->
- [None configured yet — add as architectural decisions are made]

## Allowed Libraries / Addons

<!-- Add approved third-party dependencies here -->
- [None configured yet — add as dependencies are approved]

## Architecture Decisions Log

<!-- Quick reference linking to full ADRs in docs/architecture/ -->
- [No ADRs yet — use /architecture-decision to create one]

## Engine Specialists

<!-- Written by /setup-engine when engine is configured. -->
<!-- Read by /code-review, /architecture-decision, /architecture-review, and team skills -->
<!-- to know which specialist to spawn for engine-specific validation. -->

- **Primary**: web-specialist (general web architecture, HTML/CSS/JS patterns)
- **Language/Code Specialist**: web-specialist (JavaScript code quality, ES2024 idioms)
- **UI Specialist**: web-specialist (DOM manipulation, CSS animations, responsive design)
- **Additional Specialists**: None (vanilla JS project, no framework specialists needed)
- **Routing Notes**: Invoke web-specialist for all code review, architecture decisions, and UI implementation. No engine-specific specialists needed for vanilla JavaScript.

### File Extension Routing

<!-- Skills use this table to select the right specialist per file type. -->

| File Extension / Type | Specialist to Spawn |
|-----------------------|---------------------|
| JavaScript files (.js) | web-specialist |
| HTML files (.html) | web-specialist |
| CSS files (.css) | web-specialist |
| Story files (.md) | web-specialist |
| Config files (.json) | web-specialist |
| General architecture review | web-specialist |
