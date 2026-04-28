import * as v from 'valibot';
import { PaginationInputSchema, createPaginatedSchema } from './pagination.dto';
import { UserBaseSchema } from './user.dto';

// Create comment input
export const CreateCommentInputSchema = v.object({
  content: v.pipe(v.string(), v.minLength(1), v.maxLength(500)),
  parentCommentId: v.optional(v.string()), // For nested replies
});

export type CreateCommentInputDto = v.InferOutput<typeof CreateCommentInputSchema>;

// Comment output
export const CommentOutputSchema = v.object({
  id: v.string(),
  postId: v.string(),
  content: v.string(),
  author: UserBaseSchema,
  parentCommentId: v.nullable(v.string()),
  repliesCount: v.number(),
  likesCount: v.number(),
  isLikedByCurrentUser: v.boolean(),
  createdAt: v.string(),
  updatedAt: v.string(),
});

export type CommentOutputDto = v.InferOutput<typeof CommentOutputSchema>;

// Get comments query parameters
export const GetCommentsQuerySchema = v.object({
  ...PaginationInputSchema.entries,
  parentCommentId: v.optional(v.nullable(v.string())), // Filter by parent to get replies
});

export type GetCommentsQueryDto = v.InferOutput<typeof GetCommentsQuerySchema>;

// Paginated comments list
export const CommentsListOutputSchema = createPaginatedSchema(CommentOutputSchema);

export type CommentsListOutputDto = v.InferOutput<typeof CommentsListOutputSchema>;
