/**
 * Type-level repro for Mastra's raw Zod 4 workflow helper inference, plus the
 * typed wrapper that fixes it.
 *
 * In Mastra <=1.16.0, `createWorkflow()` and `createStep()` widen some Zod 4
 * schemas to `any`, so `.then()` accepts incompatible steps instead of flagging
 * them.
 *
 * This file keeps both versions side by side:
 * - raw Mastra helpers: demonstrate the current issue
 * - typed helpers: show the same incompatible step rejected
 */

import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';
import { createTypedStep, createTypedWorkflow } from './typed-workflows';

const rawWorkflow = createWorkflow({
  id: 'type-safety-test',
  inputSchema: z.object({ prompt: z.string() }),
  outputSchema: z.object({ text: z.string() }),
});

const rawCompatibleStep = createStep({
  id: 'compatible',
  inputSchema: z.object({ prompt: z.string() }),
  outputSchema: z.object({ text: z.string() }),
  execute: async ({ inputData }) => ({ text: inputData.prompt }),
});

const rawIncompatibleStep = createStep({
  id: 'incompatible',
  inputSchema: z.object({ prompt: z.string(), extra: z.number() }),
  outputSchema: z.object({ text: z.string() }),
  execute: async ({ inputData }) => ({
    text: `${inputData.prompt}:${inputData.extra}`,
  }),
});

// OK: the workflow provides everything rawCompatibleStep needs.
rawWorkflow.then(rawCompatibleStep);

// BUG: this should be a type error because the workflow only provides
// `{ prompt }`, but `rawIncompatibleStep` requires `{ prompt, extra }`.
// If the compiler starts flagging this line, the bug is fixed! We can go back to using the stock
// Mastra helpers without the typed wrapper.
rawWorkflow.then(rawIncompatibleStep);

const typedWorkflow = createTypedWorkflow({
  id: 'typed-type-safety-test',
  inputSchema: z.object({ prompt: z.string() }),
  outputSchema: z.object({ text: z.string() }),
});

const typedCompatibleStep = createTypedStep({
  id: 'typed-compatible',
  inputSchema: z.object({ prompt: z.string() }),
  outputSchema: z.object({ text: z.string() }),
  execute: async ({ inputData }) => ({ text: inputData.prompt }),
});

const typedIncompatibleStep = createTypedStep({
  id: 'typed-incompatible',
  inputSchema: z.object({ prompt: z.string(), extra: z.number() }),
  outputSchema: z.object({ text: z.string() }),
  execute: async ({ inputData }) => ({
    text: `${inputData.prompt}:${inputData.extra}`,
  }),
});

// OK: the typed wrapper still accepts compatible steps.
typedWorkflow.then(typedCompatibleStep);

// FIX: the typed wrapper preserves enough schema information for TypeScript to
// reject the incompatible step.
// @ts-expect-error: typedIncompatibleStep requires `extra` but the workflow only provides `{ prompt }`.
typedWorkflow.then(typedIncompatibleStep);
