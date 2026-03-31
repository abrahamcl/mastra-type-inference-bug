import { createTool } from "@mastra/core/tools";
import { describe, test } from "vitest";
import { z } from "zod/v4";
import {} from "@hono/zod-openapi";

describe("raw createTool", () => {
  test("BUG: accepts empty object for context when requestContextSchema is defined", () => {
    const tool = createTool({
      id: "raw-tool",
      description: "Raw tool typing check",
      requestContextSchema: z.object({
        patientId: z.string(),
      }),
      execute: async () => ({ ok: true }),
    });

    // BUG: the second argument should require `requestContext` matching the
    // schema, but raw createTool accepts an empty object without error.
    // If this starts errorring, we might not need the typed wrapper for tools!
    tool.execute?.({}, {});
  });
});
