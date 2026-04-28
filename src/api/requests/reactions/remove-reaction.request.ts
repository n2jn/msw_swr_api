import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Remove a reaction from a post
   *
   * Removes a previously added reaction. Requires the specific reaction ID
   * which can be obtained from GET_REACTIONS or from the ADD_REACTION response.
   *
   * @endpoint DELETE /posts/{postId}/reactions/{reactionId}
   *
   * @param {object} parameters
   * @param {string} parameters.postId - The unique identifier of the post
   * @param {string} parameters.reactionId - The unique identifier of the reaction to remove
   *
   * @return {object} data
   * @return {boolean} data.success - Whether the removal was successful
   * @return {string} data.message - Confirmation message
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.REMOVE_REACTION
   * });
   *
   * await trigger({
   *   parameters: {
   *     postId: 'post-123',
   *     reactionId: 'reaction-456'
   *   }
   * });
   * ```
   *
   */
  REMOVE_REACTION: 'REMOVE_REACTION',
} as const;

export const RequestsConfig = {
  [RequestsAliases.REMOVE_REACTION]: {
    endpoint: '/posts/{postId}/reactions/{reactionId}',
    method: 'DELETE',
  },
} as const;

export type RequestType = {
  [RequestsAliases.REMOVE_REACTION]: RequestWithUseCaseConfig<
    typeof RequestsAliases.REMOVE_REACTION,
    { success: boolean; message: string },
    any
  >;
};
