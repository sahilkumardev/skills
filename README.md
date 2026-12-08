# skills

Reusable agent skills by [sahilkumardev](https://github.com/sahilkumardev).

## Install

```bash
npx skills add sahilkumardev/skills
```

Or install a specific skill:

```bash
npx skills add sahilkumardev/skills --skill nextjs-project-structure
```

## Available Skills

| Skill                                                                    | Description                                                                                                                                                                                                 |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`nextjs-project-structure`](./skills/nextjs-project-structure/SKILL.md) | Next.js App Router folder layout, feature modules, shared-code promotion, `@t3-oss/env-nextjs`, Tailwind v4 tokens, Base UI, Hugeicons, CVA, TanStack Form, Zustand, Boneyard skeletons, and Biome tooling. |

## Structure

Each skill follows progressive disclosure:

- `SKILL.md` — triggers, core rules, and conditional routing
- `references/` — detailed guides loaded only when relevant
