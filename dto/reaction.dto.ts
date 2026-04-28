import * as v from 'valibot';
import { UserBaseSchema } from './user.dto';
import { PaginationInputSchema, createPaginatedSchema } from './pagination.dto';

// Reaction types
export const ReactionTypeSchema = v.picklist(['like', 'heart', 'laugh', 'wow', 'sad']);

export type ReactionType = v.InferOutput<typeof ReactionTypeSchema>;

// Add reaction input
export const AddReactionInputSchema = v.object({
  reactionType: v.optional(ReactionTypeSchema, 'like'),
});

export type AddReactionInputDto = v.InferOutput<typeof AddReactionInputSchema>;

// Reaction output
export const ReactionOutputSchema = v.object({
  id: v.string(),
  postId: v.string(),
  user: UserBaseSchema,
  reactionType: ReactionTypeSchema,
  createdAt: v.string(),
});

export type ReactionOutputDto = v.InferOutput<typeof ReactionOutputSchema>;

// Get reactions query parameters
export const GetReactionsQuerySchema = v.object({
  ...PaginationInputSchema.entries,
  reactionType: v.optional(ReactionTypeSchema), // Filter by reaction type
});

export type GetReactionsQueryDto = v.InferOutput<typeof GetReactionsQuerySchema>;

// Paginated reactions list
export const ReactionsListOutputSchema = createPaginatedSchema(ReactionOutputSchema);

export type ReactionsListOutputDto = v.InferOutput<typeof ReactionsListOutputSchema>;
