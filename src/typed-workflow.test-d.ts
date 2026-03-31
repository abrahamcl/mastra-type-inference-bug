import { createStep, createWorkflow } from "@mastra/core/workflows";
import { describe, test } from "vitest";
import { z } from "zod/v4";
import {} from "@hono/zod-openapi";

describe("raw createWorkflow", () => {
  test("BUG: does not reject incompatible steps in full Hermes TS program", () => {
    const step = createStep({
      id: "raw-incompatible",
      inputSchema: z.object({ prompt: z.string(), extra: z.number() }),
      outputSchema: z.object({ text: z.string() }),
      execute: async ({ inputData }) => ({
        text: `${inputData.prompt}:${inputData.extra}`,
      }),
    });

    const workflow = createWorkflow({
      id: "raw-workflow-incompatible",
      inputSchema: z.object({ prompt: z.string() }),
      outputSchema: z.object({ text: z.string() }),
    });

    // BUG: this should be a type error because the workflow only provides
    // `{ prompt }`, but the step requires `{ prompt, extra }`.
    // If this starts erroring, we might not need the wrapper around workflows!
    workflow.then(step);
  });
});
