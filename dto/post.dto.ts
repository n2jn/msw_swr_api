import * as v from 'valibot';
import { createPaginatedSchema, PaginationInputSchema } from './pagination.dto';
import { UserBaseSchema } from './user.dto';

// Input for creating a post
export const CreatePostInputSchema = v.object({
  content: v.pipe(v.string(), v.minLength(1), v.maxLength(2200)),
  imageUrls: v.optional(v.pipe(v.array(v.pipe(v.string(), v.url())), v.maxLength(10))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minLength(1), v.maxLength(50)))),
});

export type CreatePostInputDto = v.InferOutput<typeof CreatePostInputSchema>;

// Input for updating a post
export const UpdatePostInputSchema = v.object({
  content: v.optional(v.pipe(v.string(), v.minLength(1), v.maxLength(2200))),
  imageUrls: v.optional(v.pipe(v.array(v.pipe(v.string(), v.url())), v.maxLength(10))),
  tags: v.optional(v.array(v.pipe(v.string(), v.minLength(1), v.maxLength(50)))),
});

export type UpdatePostInputDto = v.InferOutput<typeof UpdatePostInputSchema>;

// Output schema for a single post
export const PostOutputSchema = v.object({
  id: v.string(),
  content: v.string(),
  imageUrls: v.array(v.string()),
  tags: v.array(v.string()),
  author: UserBaseSchema,
  likesCount: v.number(),
  commentsCount: v.number(),
  isLikedByCurrentUser: v.boolean(),
  createdAt: v.string(),
  updatedAt: v.string(),
});

export type PostOutputDto = v.InferOutput<typeof PostOutputSchema>;

// Query parameters for GET /posts
export const GetPostsQuerySchema = v.object({
  ...PaginationInputSchema.entries,
  authorId: v.optional(v.string()),
  tag: v.optional(v.string()),
  sortBy: v.optional(v.picklist(['createdAt', 'likesCount']), 'createdAt'),
  order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
});

export type GetPostsQueryDto = v.InferOutput<typeof GetPostsQuerySchema>;

// Paginated posts response
export const PostsListOutputSchema = createPaginatedSchema(PostOutputSchema);
export type PostsListOutputDto = v.InferOutput<typeof PostsListOutputSchema>;
