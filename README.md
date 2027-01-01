# Muthu Pandi — Portfolio

A static developer portfolio built with HTML5, CSS3, and vanilla JavaScript. Its custom typographic hero, restrained portrait lighting, and responsive project gallery use local assets and browser-native APIs; no build step, package manager, framework, or runtime dependency is required.

## Run locally

Open `index.html` directly in a browser, or open the workspace in VS Code and use the Live Server extension. The site does not require a build step or a runtime.

## Project structure

- `index.html` — portfolio content and semantic page structure
- `style.css` — responsive visual system, light/dark themes, background treatments, and reduced-motion-aware animations
- `script.js` — navigation, theme, project filters, command palette, reveal effects, and contact validation/submission
- `assets/fonts/` — self-hosted Bricolage Grotesque, Inter, and JetBrains Mono variable fonts
- `assets/images/` — education and supporting photography
- `assets/images/projects/` — original portfolio project artwork
- `assets/resume/` — resume PDF

## Contact form integration

The form validates name, email, subject, and message in the browser. It does not claim a successful send while unconfigured. To enable delivery, set the form's `data-endpoint` in `index.html` to an HTTPS endpoint from a service that accepts a JSON `POST` and returns a successful HTTP status. The form reports success only after receiving a successful response; otherwise, it shows an error and points visitors to the direct email link.

## Accessibility and motion

The page includes keyboard-operable navigation and quick commands, visible focus styles, semantic labels, reduced-motion support, and Intersection Observer-based active navigation, staggered content reveals, and project-image reveals.
"# my_portfolio" 
