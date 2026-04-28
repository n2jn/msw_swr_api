import { CommentsListOutputDto, GetCommentsQueryDto } from '@/dto/comment.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Get paginated comments for a post
   *
   * Retrieves comments for a specific post with optional filtering for nested replies.
   * Use parentCommentId filter to get replies to a specific comment.
   *
   * @endpoint GET /posts/{postId}/comments
   *
   * @param {object} parameters
   * @param {string} parameters.postId - The unique identifier of the post
   * @param {GetCommentsQueryDto} {@link GetCommentsQueryDto} parameters - Query parameters for pagination and filtering
   *
   * @return {CommentsListOutputDto} {@link CommentsListOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.GET_COMMENTS
   * });
   *
   * // Get top-level comments
   * await trigger({
   *   parameters: {
   *     postId: 'post-123',
   *     page: 1,
   *     limit: 20
   *   }
   * });
   *
   * // Get nested replies to a comment
   * await trigger({
   *   parameters: {
   *     postId: 'post-123',
   *     parentCommentId: 'comment-456',
   *     page: 1,
   *     limit: 10
   *   }
   * });
   * ```
   *
   */
  GET_COMMENTS: 'GET_COMMENTS',
} as const;

export const RequestsConfig = {
  [RequestsAliases.GET_COMMENTS]: {
    endpoint: '/posts/{postId}/comments',
    method: 'GET',
  },
} as const;

export type RequestType = {
  [RequestsAliases.GET_COMMENTS]: RequestWithUseCaseConfig<
    typeof RequestsAliases.GET_COMMENTS,
    CommentsListOutputDto,
    any,
    GetCommentsQueryDto
  >;
};
