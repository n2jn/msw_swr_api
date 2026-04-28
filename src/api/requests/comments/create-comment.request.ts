import { CommentOutputDto, CreateCommentInputDto } from '@/dto/comment.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Create a new comment on a post
   *
   * Adds a comment to a post. Supports nested replies by providing parentCommentId.
   * Returns the created comment with author information.
   *
   * @endpoint POST /posts/{postId}/comments
   *
   * @param {object} parameters
   * @param {string} parameters.postId - The unique identifier of the post
   * @param {CreateCommentInputDto} {@link CreateCommentInputDto} body
   *
   * @return {CommentOutputDto} {@link CommentOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.CREATE_COMMENT
   * });
   *
   * // Create a top-level comment
   * await trigger({
   *   parameters: {
   *     postId: 'post-123'
   *   },
   *   body: {
   *     content: 'Great post!'
   *   }
   * });
   *
   * // Create a nested reply
   * await trigger({
   *   parameters: {
   *     postId: 'post-123'
   *   },
   *   body: {
   *     content: 'I agree!',
   *     parentCommentId: 'comment-456'
   *   }
   * });
   * ```
   *
   */
  CREATE_COMMENT: 'CREATE_COMMENT',
} as const;

export const RequestsConfig = {
  [RequestsAliases.CREATE_COMMENT]: {
    endpoint: '/posts/{postId}/comments',
    method: 'POST',
  },
} as const;

export type RequestType = {
  [RequestsAliases.CREATE_COMMENT]: RequestWithUseCaseConfig<
    typeof RequestsAliases.CREATE_COMMENT,
    CommentOutputDto,
    CreateCommentInputDto
  >;
};
