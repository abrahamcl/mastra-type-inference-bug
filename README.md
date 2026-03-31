# Mastra type-safety bugs when `@hono/zod-openapi` is present

Minimal reproduction for several type-safety holes in `@mastra/core` that appear when `@hono/zod-openapi` is in the same TypeScript program.

## The problem

Raw Mastra helper inference is sensitive to the surrounding TypeScript program context. In a small isolated TS program, raw Mastra typing works as expected. But when `@hono/zod-openapi` types are present in the same TS program, several type checks silently break:

1. **`createStep`** — `inputData` and output types are not inferred from schemas.
2. **`createWorkflow` / `workflow.then()`** — incompatible steps are silently accepted (e.g. a step requiring `{ prompt, extra }` is chained to a workflow that only provides `{ prompt }`).
3. **`createTool`** — `requestContextSchema` is not enforced; `execute` accepts an empty object for context even when a schema is defined.

Each test file imports `@hono/zod-openapi` (as a bare side-effect import) to trigger the bug.

## Reproducing

```bash
pnpm install
pnpm test
```

The tests are type-level only (vitest `test-d.ts` files). They pass today because they assert the **buggy** behaviour. Once Mastra fixes the underlying inference issues, the tests will start failing — specifically, the lines that currently type-check without error will begin erroring, and the `@ts-expect-error` / `.not.toEqualTypeOf` assertions will become stale.

## Environment

- `@mastra/core`: 1.16.0
- `@hono/zod-openapi`: ^1.2.4
- TypeScript: ^5.7.0
- zod: ^4.0.0
