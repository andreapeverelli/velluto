# Velluto

**A Qwik UI and UX component library.**

Velluto is an open-source component library built for Qwik, designed to provide reusable UI components with a consistent design language inspired by Material You.

The project aims to combine flexible component APIs, thoughtful user experiences, and modern web technologies.

## Design Foundations

Velluto follows these design principles and technologies:

- **Material You:** Design principles, adaptable shapes, and dynamic visual experiences.
- **Tailwind CSS 4:** Utility-first styling.
- **Color management:** Support for sRGB, Display P3, and Rec. 2020 color spaces, with appropriate fallbacks.
- **Typography and icons:** Google Fonts and Material Symbols, with Fontsource integration planned during component development.

## Utility Prefixing

Velluto prefixes all Tailwind CSS utilities with `vel:` using Tailwind CSS 4's native prefix mechanism:

```css
@import "tailwindcss" prefix(vel);
```

In Tailwind CSS 4, prefixes behave like variants and are always placed at the beginning of the class name:

```html
<!-- In Velluto components -->
<div class="vel:flex vel:min-h-48">...</div>
<button class="vel:hover:bg-primary">...</button>
```

Theme variables are prefixed as well (`--vel-*`), so Velluto's design tokens cannot collide with tokens defined by consuming applications. All utility classes used inside Velluto components must use the `vel:` prefix.

## Project Structure

The project is organized into the following directories and files:

```text
├── public/
│   └── ...
└── src/
    ├── components/
    │   └── ...
    ├── contexts/
    │   └── ...
    └── index.ts
```

- `src/components/`: Reusable UI components developed for Velluto.
- `src/contexts/`: Shared contexts and providers used by components.
- `src/index.ts`: Public entry point. All components and utilities intended for consumers should be exported from here.

## Development

Velluto uses Bun and Vite for development.

### Prerequisites

- [Bun](https://bun.sh/)
- [Node.js](https://nodejs.org/) (as required by the development tooling)

### Setup

Clone the repository and install dependencies:

```bash
git clone https://github.com/andreapeverelli/velluto.git
cd velluto
bun install
```

### Development server

Start the development server:

```bash
bun dev
```

### Testing

Velluto uses Vitest for unit testing.

Run tests once:

```bash
bun run test
```

Start the test runner in watch mode:

```bash
bun run test.unit
```

Launch the Vitest UI:

```bash
bun run test.unit.ui
```

## Building the Library

The library build and TypeScript declaration generation are separate tasks.

Build the library with Vite:

```bash
bun run build.lib
```

Generate TypeScript declarations:

```bash
bun run build.types
```

Both outputs are generated in the `lib/` directory.

## Technology Stack

- [Qwik](https://qwik.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Vitest](https://vitest.dev/)
- [Bun](https://bun.sh/)

## Acknowledgements

Velluto is built upon the work of the open-source community.

- [Qwik](https://github.com/QwikDev/qwik)
- [Vite](https://github.com/vitejs/vite)

## License

Velluto is licensed under the **GNU Lesser General Public License v3.0 (LGPL-3.0-only)**.

See the [LICENSE](./LICENSE) file for the full license text.
