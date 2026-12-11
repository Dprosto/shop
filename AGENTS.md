# AGENTS.md

SHOP.CO: React single-page app. Write simple, small, readable code. Avoid
premature abstractions.

## Stack

- React 19, TypeScript 6 (strict), Vite 8.
- Tailwind CSS 4 (`@tailwindcss/vite`), React Compiler.
- ESLint 10 (flat config), npm.
- Check `package.json` for installed dependencies.

## Commands

```bash
npm run dev
npm run lint
npm run build
```

A code task is done only when lint and build pass. Fix the cause of errors.
Never silence them. Report failed or unexecuted checks.

## Architecture

- Read `map.md` before creating, moving or renaming files.
- Follow its structure and dependency direction.
- Reuse existing code before creating new files.
- Update `map.md` when approved architecture changes.

## Code style

- Component: aim for 80 lines; function: 20 lines, 3 arguments.
- Control-flow nesting: prefer at most 2 levels. Use early returns.
- Split by responsibility, not just line count.
- Keep simple state and handlers in components.
- Extract complex stateful logic into hooks, pure logic into utils.
- One exported utility function per file; file name = function name.
- Static collections and shared values go in `constants/`.
- Simple labels, expressions and private helpers may stay inline.
- Avoid duplication and unnecessary abstractions.

## Naming

- Components/files/folders: `PascalCase`.
- Hooks: `useProductCard`.
- Functions: verb + noun (`formatPrice`).
- Variables: `camelCase`; booleans: `isOpen`, `hasError`.
- Constants: `UPPER_SNAKE_CASE`.
- Interfaces: `IProduct`; types: `TSize`; props: `IProductCardProps`.
- Handlers: `handleClick`; callback props: `onClick`.
- Use short, descriptive names.

## React and TypeScript

- Function components and hooks only.
- Keep state close to consumers; derive values instead of duplicating state.
- No manual memoization by default; React Compiler handles it.
- Strict TypeScript. No `any` or unsafe assertions.
- `interface` for object shapes; `type` for unions and aliases.
- Prefer named exports and `import type`. Avoid circular imports.

## Styling

- Tailwind utilities first. Configure Tailwind 4 in CSS, not JS.
- Plain CSS only when simpler or necessary; colocated files, BEM naming.
- Mobile-first; follow Figma and `map.md`. Reuse design tokens.
- Semantic HTML, keyboard access, visible focus, accessible labels.
- Modal dialogs: Escape, focus management and background isolation.

## Comments and language

- Comments explain why, not what. Prefer one line, max 100 characters.
- English identifiers. UI follows Figma; final language undecided.

## Boundaries

- Inspect existing code. Make minimal, task-related changes in `src/`.
- Preserve user changes. No unrelated refactoring or placeholder files.
- Ask before changing dependencies, configuration or architecture, adding
  routing/shared-state infrastructure, or moving/deleting files.
- Never suppress lint/type errors, edit generated files or commit secrets.
- Verify affected behavior when possible; report changes and check results.
