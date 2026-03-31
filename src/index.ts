/**
 * Type-safe wrappers around Mastra's raw Zod 4 workflow helpers.
 *
 * WHY THESE EXIST
 *
 * Raw Mastra helper inference is sensitive to the surrounding TypeScript
 * program context. In a small isolated TS program, raw Mastra typing rejects
 * incompatible `.then()` calls as expected. But in the full Hermes server
 * program, that same error can disappear.
 *
 * The smallest suppressor we found was bringing `@hono/zod-openapi` into the
 * same TS program as the Mastra workflows. Once those API/OpenAPI types are
 * present, TypeScript stops reporting the incompatible raw `.then()`.
 *
 * These typed wrappers (`createTypedStep`, `createTypedTool`,
 * `createTypedWorkflow`) make the type-checking stable regardless of what
 * other packages are in the TS program.
 *
 * LONG-TERM FIX
 *
 * The real fix is architectural: keep the API layer that imports
 * `@hono/zod-openapi` in a separate package or TS project from the Mastra
 * workflows. Shared contracts between the API and workflow layers should use
 * plain TypeScript types or plain `zod`, while the `@hono/zod-openapi`-
 * decorated schemas stay in the API package only.
 *
 * This is a large refactor to work around a type bug. For now, always use these wrappers instead of raw
 * Mastra helpers when defining steps, tools, and workflows.
 */
export { createTypedStep } from './typed-step';
export { createTypedTool } from './typed-tool';
export { createTypedWorkflow } from './typed-workflow';
