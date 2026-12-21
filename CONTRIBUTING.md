# Contributing to Velluto

Thank you for your interest in contributing to Velluto!

This document describes the development workflow and conventions used in the project.

## Development Environment

Velluto uses the following technologies:

- [Bun](https://bun.sh/)
- [Qwik](https://qwik.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Vitest](https://vitest.dev/)

### Setup

Clone the repository and install dependencies:

```bash
git clone https://github.com/andreapeverelli/velluto.git
cd velluto
bun install
```

Start the development server:

```bash
bun dev
```

## Project Structure

- `src/components/`: Reusable UI components.
- `src/contexts/`: Shared contexts and providers.
- `src/index.ts`: Public library entry point.

## Development Commands

| Command                | Description                       |
| ---------------------- | --------------------------------- |
| `bun dev`              | Start the development server.     |
| `bun run test`         | Run unit tests once.              |
| `bun run test.unit`    | Run tests in watch mode.          |
| `bun run test.unit.ui` | Launch the Vitest UI.             |
| `bun run build.lib`    | Build the component library.      |
| `bun run build.types`  | Generate TypeScript declarations. |
| `bun run lint`         | Run ESLint.                       |
| `bun run fmt`          | Format the project.               |
| `bun run fmt.check`    | Check formatting.                 |

## Branching Strategy

Velluto uses the following branch structure:

- `main`: Stable project branch.
- `dev`: Main development and integration branch.
- `feature/*`: Individual feature development.

Feature branches should be created from `dev` and merged back into `dev` when ready.

Example:

```bash
git switch dev
git switch -c feature/my-feature
```

## Commit Conventions

Commit messages follow the Conventional Commits format:

```text
<type>: <description>
```

Common types include:

- `feat`: Introduce a new feature.
- `fix`: Fix a bug.
- `docs`: Documentation changes.
- `test`: Add or update tests.
- `refactor`: Code restructuring without behavior changes.
- `chore`: Maintenance and tooling changes.

Examples:

```text
feat: add outlined button
fix: correct button disabled state
docs: update component documentation
chore: update development dependencies
```

## Contribution Workflow

1. Start from the latest `dev` branch.
2. Create a feature branch for your changes.
3. Implement your changes and add appropriate tests.
4. Run the relevant tests and validation commands.
5. Commit your changes using the established commit conventions.
6. Open a pull request targeting `dev`.

## License

By contributing to Velluto, you agree that your contributions will be distributed under the project's [GNU Lesser General Public License v3.0](./LICENSE) (LGPL-3.0-only).
