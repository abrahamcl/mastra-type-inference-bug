import { createStep } from "@mastra/core/workflows";
import { describe, expectTypeOf, test } from "vitest";
import { z } from "zod/v4";
import {} from "@hono/zod-openapi";

describe("raw createStep", () => {
  test("BUG: input and output not inferred", () => {
    const _step = createStep({
      id: "raw-step-invalid-input",
      inputSchema: z.object({ prompt: z.string() }),
      outputSchema: z.object({ text: z.string() }),
      execute: async () => {
        return { text: "test" };
      },
    });

    // We use ExpectTypeOf here instead of calling execute to avoid having to recreate an entire Mastra context
    // BUG: inputData is not properly typed, if this starts erroring, wrapper might no longer be needed!
    expectTypeOf<
      Parameters<typeof _step.execute>[0]["inputData"]
    >().not.toEqualTypeOf<{ prompt: string }>();
  });
});
