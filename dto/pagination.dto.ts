import * as v from 'valibot';

// Input schema for pagination query parameters
export const PaginationInputSchema = v.object({
  page: v.optional(v.pipe(v.number(), v.minValue(1)), 1),
  limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 10),
});

export type PaginationInputDto = v.InferOutput<typeof PaginationInputSchema>;

// Output schema for paginated responses
export const PaginationMetaSchema = v.object({
  page: v.number(),
  limit: v.number(),
  total: v.number(),
  totalPages: v.number(),
  hasNextPage: v.boolean(),
  hasPreviousPage: v.boolean(),
});

export type PaginationMetaDto = v.InferOutput<typeof PaginationMetaSchema>;

// Generic paginated response wrapper
export const createPaginatedSchema = <
  T extends v.BaseSchema<unknown, unknown, v.BaseIssue<unknown>>,
>(
  itemSchema: T,
) =>
  v.object({
    data: v.array(itemSchema),
    meta: PaginationMetaSchema,
  });
