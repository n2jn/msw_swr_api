import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Delete a comment
   *
   * Permanently deletes a comment. If the comment has nested replies,
   * they may also be deleted depending on the implementation.
   *
   * @endpoint DELETE /posts/{postId}/comments/{commentId}
   *
   * @param {object} parameters
   * @param {string} parameters.postId - The unique identifier of the post
   * @param {string} parameters.commentId - The unique identifier of the comment to delete
   *
   * @return {object} data
   * @return {boolean} data.success - Whether the deletion was successful
   * @return {string} data.message - Confirmation message
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.DELETE_COMMENT
   * });
   *
   * await trigger({
   *   parameters: {
   *     postId: 'post-123',
   *     commentId: 'comment-456'
   *   }
   * });
   * ```
   *
   */
  DELETE_COMMENT: 'DELETE_COMMENT',
} as const;

export const RequestsConfig = {
  [RequestsAliases.DELETE_COMMENT]: {
    endpoint: '/posts/{postId}/comments/{commentId}',
    method: 'DELETE',
  },
} as const;

export type RequestType = {
  [RequestsAliases.DELETE_COMMENT]: RequestWithUseCaseConfig<
    typeof RequestsAliases.DELETE_COMMENT,
    { success: boolean; message: string },
    any
  >;
};
