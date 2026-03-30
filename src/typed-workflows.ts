import {
  createStep as mastraCreateStep,
  createWorkflow as mastraCreateWorkflow,
  type DefaultEngineType,
  type Step,
  type StepParams,
  type Workflow,
  type WorkflowConfig,
} from '@mastra/core/workflows';
import { z } from 'zod';

type InferSchemaValue<TSchema extends z.ZodType | undefined> =
  TSchema extends z.ZodType ? z.infer<TSchema> : unknown;

type TypedWorkflowParams<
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

/**
 * Preserve workflow input/output schema inference under Zod 4.
 *
 * Mastra <=1.16.0 widens some Zod 4 workflow schemas to `any`, which defeats
 * downstream `.then()` compatibility checks. This wrapper keeps a deliberately
 * narrow schema-based surface so TypeScript infers the concrete schema objects
 * first, then projects their input/output types into the underlying Mastra
 * helpers explicitly.
 */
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

/**
 * Preserve step schema inference under Zod 4.
 *
 * Mastra <=1.16.0 can widen step schema generics enough to lose the concrete
 * input, output, state, resume, and suspend types needed for workflow
 * composition. This wrapper keeps the concrete schema objects in the public
 * signature, then narrows the returned `Step` type for downstream use.
 */
export function createTypedStep<
  TStepId extends string,
  TStateSchema extends z.ZodType | undefined,
  TInputSchema extends z.ZodType,
  TOutputSchema extends z.ZodType,
  TResumeSchema extends z.ZodType | undefined = undefined,
  TSuspendSchema extends z.ZodType | undefined = undefined,
  TRequestContextSchema extends z.ZodType | undefined = undefined,
>(
  params: StepParams<
    TStepId,
    TStateSchema,
    TInputSchema,
    TOutputSchema,
    TResumeSchema,
    TSuspendSchema,
    TRequestContextSchema
  >
): Step<
  TStepId,
  InferSchemaValue<TStateSchema>,
  InferSchemaValue<TInputSchema>,
  InferSchemaValue<TOutputSchema>,
  InferSchemaValue<TResumeSchema>,
  InferSchemaValue<TSuspendSchema>,
  DefaultEngineType,
  InferSchemaValue<TRequestContextSchema>
> {
  return mastraCreateStep<
    TStepId,
    TStateSchema,
    TInputSchema,
    TOutputSchema,
    TResumeSchema,
    TSuspendSchema,
    TRequestContextSchema
  >(params) as Step<
    TStepId,
    InferSchemaValue<TStateSchema>,
    InferSchemaValue<TInputSchema>,
    InferSchemaValue<TOutputSchema>,
    InferSchemaValue<TResumeSchema>,
    InferSchemaValue<TSuspendSchema>,
    DefaultEngineType,
    InferSchemaValue<TRequestContextSchema>
  >;
}
