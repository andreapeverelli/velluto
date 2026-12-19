# Velluto ⚡

A Qwik UI and UX components pack.

## Project Structure

Inside the project, you'll find the following directories and files:

```text
├── public/
│   └── ...
└── src/
    ├── components/
    │   └── ...
    └── index.ts
```

- `src/components`: Components developed for Velluto.
- `index.ts`: Entry point of the component library. All public components should be exported from here.

## Development

Velluto uses Bun and Vite for development.

Start the development server:

```bash
bun dev
```

## Production

Build the component library:

```bash
bun build
```

The production build generates the library in `lib/` and TypeScript definitions in `lib-types/`.

## Tech Stack

- [Qwik](https://qwik.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Material You](https://m3.material.io/)
- TypeScript
- Bun
- Vite

## Acknowledgements

- [Qwik](https://github.com/QwikDev/qwik)
- [Vite](https://vitejs.dev/)
- [Partytown](https://partytown.qwik.dev/)
- [Mitosis](https://github.com/BuilderIO/mitosis)
- [Builder.io](https://www.builder.io/)
