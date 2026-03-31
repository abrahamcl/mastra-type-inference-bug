import {
  createStep as mastraCreateStep,
  type DefaultEngineType,
  type Step,
  type StepParams,
} from '@mastra/core/workflows';
import { z } from 'zod';

type InferSchemaValue<TSchema extends z.ZodType | undefined> =
  TSchema extends z.ZodType ? z.infer<TSchema> : unknown;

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
  return mastraCreateStep(
    params as StepParams<
      TStepId,
      TStateSchema,
      TInputSchema,
      TOutputSchema,
      TResumeSchema,
      TSuspendSchema,
      TRequestContextSchema
    >
  ) as unknown as Step<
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
