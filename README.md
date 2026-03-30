# Bug: `workflow.then()` silently accepts incompatible step inputSchemas

Minimal reproduction for a type-safety hole in `@mastra/core`'s `Workflow.then()`.

## Expected behaviour

```ts
workflow.then(incompatibleStep); // ❌ type error: `extra` not provided by workflow
```

## Actual behaviour

No type error is raised. The call is silently accepted.

## Root cause

The `then()` signature uses a conditional type to constrain the step's input:

```ts
then<TStepInput>(
  step: Step<TPrevSchema extends TStepInput ? TStepInput : TPrevSchema>
): ...
```

TypeScript defers this conditional during inference and falls back to
`TPrevSchema` as the expected input type. Because `{ prompt, extra }` is
structurally assignable to `{ prompt }`, no error is raised.

## Steps to reproduce

```bash
npm install
npm run typecheck
```

`tsc` exits 0 — no error for the incompatible step. The `@ts-expect-error`
directive in `src/repro.ts` will itself become a type error once the bug is
fixed (unused `@ts-expect-error`), making the fix detectable automatically.

## Environment

- Node: 25.8.1
- npm: 11.11.0
- OS: macOS 25.3.0
- `@mastra/core`: ^1.15.0
- TypeScript: ^5.7.0
