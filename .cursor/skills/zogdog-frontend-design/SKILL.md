---
name: zogdog-frontend-design
description: Handles ZogDog frontend design work in the React client, including Figma implementation, mock surfaces, UI polish, design-system updates, and visual refinements. Use when the user asks for frontend design work, mockups, Figma-driven changes, design-system updates, or visual polish in `client/`.
---

# ZogDog Frontend Design

## Quick Start

1. Read `.cursor/rules/figma-design-system.mdc` and treat it as required project guidance.
2. Inspect the relevant `client/` components, styles, and entry files before adding new patterns.
3. Keep changes focused on `client/` unless the request explicitly includes API or data-model work.

## Figma Workflow

If the request includes a Figma URL, file, frame, or node:

1. Run `get_design_context` for the exact node first.
2. Use `get_metadata` only when you need to narrow the scope or find the correct node IDs.
3. Run `get_screenshot` for the same node and use it as the visual source of truth.
4. Treat generated design code as reference only, then adapt it to this repo's React + TypeScript + plain CSS stack.

## Implementation Rules

- Reuse existing components and CSS patterns before creating new abstractions.
- Translate Tailwind-style design output into semantic CSS in `client/src/styles/global.css` or `client/src/styles/designSystem.css`.
- Prefer existing CSS custom properties and semantic classes over hardcoded shared values or inline styles.
- Put reusable product UI in `client/src/components/` and use relative imports only.
- Put showcase-only mock surfaces in `client/src/DesignSystemPage.tsx` and `client/src/styles/designSystem.css`.
- Use named exports for reusable components and PascalCase file names.
- Preserve accessibility, responsive behavior, and the current dark glass visual language.
- Match the existing breakpoint pattern at `1180px`, `980px`, and `640px` unless a new breakpoint is clearly necessary.
- Do not add Tailwind, CSS-in-JS, routing, state libraries, Storybook, UI kits, or icon packages just to match a design.
- When a reusable visual pattern or token emerges, update `client/src/DesignSystemPage.tsx`.
- For map-related design changes, keep marker colors in `client/src/lib/mapThemes.ts` and extend the existing map CSS and marker patterns.

## Project Defaults

- New reusable component: create a PascalCase file in `client/src/components/` and style it in `client/src/styles/global.css`.
- New shared token: add a CSS custom property to `:root` in `client/src/styles/global.css`.
- New committed Figma asset: store it in `client/public/figma/`.
- New map accent or marker state: update `client/src/lib/mapThemes.ts`.

## Finish Checklist

1. Validate spacing, hierarchy, states, responsiveness, and accessibility against the intended design.
2. Run relevant frontend verification when practical. In this repo that usually means `npm run build --workspace client`.
3. Summarize the implementation, verification, and any remaining risks or follow-up work.
