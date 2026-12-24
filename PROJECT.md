# Velluto — Project Context

## What is Velluto?
Velluto is a Qwik-based UI/UX component library focused on reusable, composable, accessible, and customizable interface components.

Its goal is to provide a consistent design system and a high-quality developer experience for building web applications.

## Development Stack
- **Framework:** Qwik 2.0.0 RC6
- **Styling:** Tailwind CSS 4, with all utilities prefixed `vel:` via the native `@import "tailwindcss" prefix(vel)` mechanism
- **Language:** TypeScript
- **Runtime / Package manager:** Bun
- **Design system:** Material You design specifications
- **Color system:** sRGB, Display P3, and Rec. 2020 with appropriate fallbacks
- **Typography:** Google Fonts through Fontsource packages
- **Icons:** Material Symbols through Fontsource packages
- **Development environment:** Arch Linux x86_64, X11, i3wm

## Project Principles
- Prioritize component reusability and composability.
- Follow Qwik's idiomatic patterns and take advantage of its resumability model.
- Maintain strict TypeScript typing.
- Prioritize accessibility and semantic HTML.
- Keep components customizable without sacrificing consistency.
- Avoid unnecessary dependencies.
- Prefer maintainable, predictable implementations over clever abstractions.

## AI Assistant Instructions
- Inspect the existing codebase before proposing architectural changes.
- Follow the versions and APIs actually used by the project.
- Do not assume APIs from older Qwik versions are compatible with Qwik 2.
- Do not introduce dependencies without explaining their purpose.
- Distinguish existing functionality from proposed functionality.
- Do not modify project files unless explicitly asked.
- main and dev branches has push protection; need to make a dedicated branch for making modifications and than pull request them (i.e. chore/dep-update, feature/filled-button)
- make a new branch for every new task
- never merge pull requests; pull requests will be merged manually from the admin
