import {
  createWorkflow as mastraCreateWorkflow,
  type DefaultEngineType,
  type Step,
  type Workflow,
  type WorkflowConfig,
} from '@mastra/core/workflows';
import { z } from 'zod';

type InferSchemaValue<TSchema extends z.ZodType | undefined> =
  TSchema extends z.ZodType ? z.infer<TSchema> : unknown;

export type TypedWorkflowParams<
  TWorkflowId extends string,
  TInputSchema extends z.ZodType,
  TOutputSchema extends z.ZodType,
  TStateSchema extends z.ZodType | undefined = undefined,
  TRequestContextSchema extends z.ZodType | undefined = undefined,
> = Omit<
  WorkflowConfig<
    TWorkflowId,
    InferSchemaValue<TStateSchema>,
    InferSchemaValue<TInputSchema>,
    InferSchemaValue<TOutputSchema>,
    Step[],
    InferSchemaValue<TRequestContextSchema>
  >,
  'inputSchema' | 'outputSchema' | 'stateSchema' | 'requestContextSchema'
> & {
  inputSchema: TInputSchema;
  outputSchema: TOutputSchema;
  stateSchema?: TStateSchema;
  requestContextSchema?: TRequestContextSchema;
};

export function createTypedWorkflow<
  TWorkflowId extends string,
  TInputSchema extends z.ZodType,
  TOutputSchema extends z.ZodType,
  TStateSchema extends z.ZodType | undefined = undefined,
  TRequestContextSchema extends z.ZodType | undefined = undefined,
>(
  params: TypedWorkflowParams<
    TWorkflowId,
    TInputSchema,
    TOutputSchema,
    TStateSchema,
    TRequestContextSchema
  >
): Workflow<
  DefaultEngineType,
  Step[],
  TWorkflowId,
  InferSchemaValue<TStateSchema>,
  InferSchemaValue<TInputSchema>,
  InferSchemaValue<TOutputSchema>,
  InferSchemaValue<TInputSchema>,
  InferSchemaValue<TRequestContextSchema>
> {
  return mastraCreateWorkflow<
    TWorkflowId,
    InferSchemaValue<TStateSchema>,
    InferSchemaValue<TInputSchema>,
    InferSchemaValue<TOutputSchema>,
    Step[],
    InferSchemaValue<TRequestContextSchema>
  >(
    params as WorkflowConfig<
      TWorkflowId,
      InferSchemaValue<TStateSchema>,
      InferSchemaValue<TInputSchema>,
      InferSchemaValue<TOutputSchema>,
      Step[],
      InferSchemaValue<TRequestContextSchema>
    >
  );
}
