import {
  createTool as mastraCreateTool,
  type Tool,
  type ToolAction,
  type ToolExecutionContext,
} from '@mastra/core/tools';
import { z } from 'zod';

type InferSchemaValue<TSchema extends z.ZodType | undefined> =
  TSchema extends z.ZodType ? z.infer<TSchema> : unknown;

type BaseToolExecutionContext<
  TSuspendSchema extends z.ZodType | undefined = undefined,
  TResumeSchema extends z.ZodType | undefined = undefined,
  TRequestContextSchema extends z.ZodType | undefined = undefined,
> = ToolExecutionContext<
  InferSchemaValue<TSuspendSchema>,
  InferSchemaValue<TResumeSchema>,
  InferSchemaValue<TRequestContextSchema>
>;

type TypedToolExecutionContext<
  TSuspendSchema extends z.ZodType | undefined = undefined,
  TResumeSchema extends z.ZodType | undefined = undefined,
  TRequestContextSchema extends z.ZodType | undefined = undefined,
> = TRequestContextSchema extends z.ZodType
  ? Omit<
      BaseToolExecutionContext<
        TSuspendSchema,
        TResumeSchema,
        TRequestContextSchema
      >,
      'requestContext'
    > & {
      requestContext: NonNullable<
        BaseToolExecutionContext<
          TSuspendSchema,
          TResumeSchema,
          TRequestContextSchema
        >['requestContext']
      >;
    }
  : BaseToolExecutionContext<
      TSuspendSchema,
      TResumeSchema,
      TRequestContextSchema
    >;

export type TypedToolParams<
  TToolId extends string,
  TInputSchema extends z.ZodType | undefined = undefined,
  TOutputSchema extends z.ZodType | undefined = undefined,
  TSuspendSchema extends z.ZodType | undefined = undefined,
  TResumeSchema extends z.ZodType | undefined = undefined,
  TRequestContextSchema extends z.ZodType | undefined = undefined,
  TContext extends ToolExecutionContext<
    InferSchemaValue<TSuspendSchema>,
    InferSchemaValue<TResumeSchema>,
    InferSchemaValue<TRequestContextSchema>
  > = TypedToolExecutionContext<
    TSuspendSchema,
    TResumeSchema,
    TRequestContextSchema
  >,
> = Omit<
  ToolAction<
    InferSchemaValue<TInputSchema>,
    InferSchemaValue<TOutputSchema>,
    InferSchemaValue<TSuspendSchema>,
    InferSchemaValue<TResumeSchema>,
    TContext,
    TToolId,
    InferSchemaValue<TRequestContextSchema>
  >,
  | 'inputSchema'
  | 'outputSchema'
  | 'suspendSchema'
  | 'resumeSchema'
  | 'requestContextSchema'
> & {
  inputSchema?: TInputSchema;
  outputSchema?: TOutputSchema;
  suspendSchema?: TSuspendSchema;
  resumeSchema?: TResumeSchema;
  requestContextSchema?: TRequestContextSchema;
};

export function createTypedTool<
  TToolId extends string,
  TInputSchema extends z.ZodType | undefined = undefined,
  TOutputSchema extends z.ZodType | undefined = undefined,
  TSuspendSchema extends z.ZodType | undefined = undefined,
  TResumeSchema extends z.ZodType | undefined = undefined,
  TRequestContextSchema extends z.ZodType | undefined = undefined,
  TContext extends ToolExecutionContext<
    InferSchemaValue<TSuspendSchema>,
    InferSchemaValue<TResumeSchema>,
    InferSchemaValue<TRequestContextSchema>
  > = TypedToolExecutionContext<
    TSuspendSchema,
    TResumeSchema,
    TRequestContextSchema
  >,
>(
  params: TypedToolParams<
    TToolId,
    TInputSchema,
    TOutputSchema,
    TSuspendSchema,
    TResumeSchema,
    TRequestContextSchema,
    TContext
  >
): Tool<
  InferSchemaValue<TInputSchema>,
  InferSchemaValue<TOutputSchema>,
  InferSchemaValue<TSuspendSchema>,
  InferSchemaValue<TResumeSchema>,
  TContext,
  TToolId,
  InferSchemaValue<TRequestContextSchema>
> {
  return mastraCreateTool(
    params as Parameters<typeof mastraCreateTool>[0]
  ) as unknown as Tool<
    InferSchemaValue<TInputSchema>,
    InferSchemaValue<TOutputSchema>,
    InferSchemaValue<TSuspendSchema>,
    InferSchemaValue<TResumeSchema>,
    TContext,
    TToolId,
    InferSchemaValue<TRequestContextSchema>
  >;
}
