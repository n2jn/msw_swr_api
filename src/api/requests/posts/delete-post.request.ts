import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Delete a post
   *
   * Permanently deletes a post and all associated data (comments, reactions).
   * This action cannot be undone.
   *
   * @endpoint DELETE /posts/{postId}
   *
   * @param {object} parameters
   * @param {string} parameters.postId - The unique identifier of the post to delete
   *
   * @return {object} data
   * @return {boolean} data.success - Whether the deletion was successful
   * @return {string} data.message - Confirmation message
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.DELETE_POST
   * });
   *
   * await trigger({
   *   parameters: {
   *     postId: 'post-123'
   *   }
   * });
   * ```
   *
   */
  DELETE_POST: 'DELETE_POST',
} as const;

export const RequestsConfig = {
  [RequestsAliases.DELETE_POST]: {
    endpoint: '/posts/{postId}',
    method: 'DELETE',
  },
} as const;

export type RequestType = {
  [RequestsAliases.DELETE_POST]: RequestWithUseCaseConfig<
    typeof RequestsAliases.DELETE_POST,
    { success: boolean; message: string },
    any
  >;
};
