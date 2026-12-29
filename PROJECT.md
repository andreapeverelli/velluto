# Velluto — Project Context

## What is Velluto?

Velluto is a Qwik-based UI/UX component library focused on reusable, composable, accessible, and customizable interface components.

Its goal is to provide a consistent design system and a high-quality developer experience for building web applications.

## Development Stack

- **Framework:** Qwik 2.0.0 RC6
- **Styling:** Tailwind CSS 4 with "vel:" prefix
- **Language:** TypeScript
- **Runtime / Package manager:** Bun
- **Design system:** Material You design specifications; TokenCatalog for reference.
- **Color system:** OkLch defined colors for handling sRGB, Display P3, Rec. 2020 etc.
- **Typography:** Google Fonts through Fontsource packages
- **Icons:** Material Symbols through Fontsource packages
- **Development environment:** Arch Linux x86_64, X11, i3wm

## Custom Theme and Utilities

- Palette utilities: i.e. "vel:bg-primary" will load light/defualt-contrast. light/high-contrast, dark/default-contrast and dark/high-contrast OkLch color values. For making states a state layer is applied (::before or span elements) with the CSS opacity value.
- Typescale utilities: i.e. "vel:body-large" will load font-size, font-weight, line-height and letter-spacing. For font-family and other font settings rely on .velluto-main-font for display/headline/title and .velluto-support-font.
- Motion theme: i.e. "vel:transition-[opacity_var(--expressive-fast-effects)]" will provide the transition duration and curve for being composed into transition properties.
- Fonts: Fontsource fonts will be loaded from src/routes/index.tsx and are intended to not be exposed outside of "bun dev" environment. The final user will need to provide them when using Velluto inside their project. The component can access them with `.velluto-main-font` for display/headline/title and `.velluto-support-font` for body/label.
- Icons: Fontsource Material Symbols will be loaded inside each component that supports an icon and will be loaded in all their variants for supporting the `ShapeContext` consumed by the component. Can access them with `.material-symbols-rounded`, `.material-symbols-outlined` and `.material-symbols-sharp`

## Project Principles

- Prioritize component reusability and composability.
- Follow Qwik's idiomatic patterns and take advantage of its resumability model.
- Maintain strict TypeScript typing.
- Prioritize accessibility and semantic HTML.
- Keep components customizable without sacrificing consistency.
- Avoid unnecessary dependencies.
- Prefer maintainable, predictable implementations over clever abstractions.

## CODING STYLE

- constants: screaming snake case. i.e. `BASE_STYLES`.
- variables: snake case. i.e. `span_ref`.
- classes/types/interfaces: pascal case. i.e. `ShapeContext`.
- functions: camel case. i.e. `runCommand`.
- directory and file names: kebab case. i.e. `filled-button/filled-button.tsx`

## References (in order of importance)

- TokenCatalog website/MCP: https://tokencatalog.dev/md3/
- Material You website: https://m3.material.io/
- Material You Android implementation GitHub repository: https://github.com/material-components/material-components-android/

## Repository

https://github.com/andreapeverelli/velluto

## Documentation Map

- `AGENTS.md` — mandatory repository-wide instructions for AI agents.
- `ARCHITECTURE.md` — verified technical architecture and implementation conventions.
- `ROADMAP.md` — current priorities and planned work.
- `DECISIONS.md` — accepted architectural and product decisions.

Do not treat placeholders in these documents as established project facts. Update documentation only when information is verified or explicitly decided.
