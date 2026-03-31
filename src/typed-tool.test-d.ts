import { RequestContext } from "@mastra/core/request-context";
import { createTool } from "@mastra/core/tools";
import { describe, test } from "vitest";
import { z } from "zod/v4";
import { createTypedTool } from "./typed-tool";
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

describe("createTypedTool", () => {
  test("rejects RequestContext that does not match the schema shape", () => {
    const tool = createTypedTool({
      id: "typed-tool",
      description: "Typed tool typing check",
      requestContextSchema: z.object({
        patientId: z.string(),
      }),
      execute: async () => ({ ok: true }),
    });

    // FIX: the typed tool wrapper makes requestContext required and properly typed.
    tool.execute?.(
      {},
      // @ts-expect-error: requestContext is required and must match the schema shape.
      { requestContext: new RequestContext([["test", "123"]]) },
    );
  });

  test("rejects empty context when requestContextSchema is defined", () => {
    const tool = createTypedTool({
      id: "typed-tool-empty-context",
      description: "Typed tool typing check",
      requestContextSchema: z.object({
        patientId: z.string(),
      }),
      execute: async () => ({ ok: true }),
    });

    tool.execute?.(
      {},
      // @ts-expect-error: context cannot be an empty object when requestContextSchema is defined.
      {},
    );
  });
});
