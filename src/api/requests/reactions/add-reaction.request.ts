import { AddReactionInputDto, ReactionOutputDto } from '@/dto/reaction.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Add a reaction to a post
   *
   * Adds a reaction (like, heart, laugh, wow, sad) to a post.
   * Prevents duplicate reactions - returns 409 if user already reacted.
   *
   * @endpoint POST /posts/{postId}/reactions
   *
   * @param {object} parameters
   * @param {string} parameters.postId - The unique identifier of the post
   * @param {AddReactionInputDto} {@link AddReactionInputDto} body
   *
   * @return {ReactionOutputDto} {@link ReactionOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.ADD_REACTION
   * });
   *
   * // Add a like (default)
   * await trigger({
   *   parameters: {
   *     postId: 'post-123'
   *   },
   *   body: {
   *     reactionType: 'like'
   *   }
   * });
   *
   * // Add a heart reaction
   * await trigger({
   *   parameters: {
   *     postId: 'post-123'
   *   },
   *   body: {
   *     reactionType: 'heart'
   *   }
   * });
   * ```
   *
   */
  ADD_REACTION: 'ADD_REACTION',
} as const;

export const RequestsConfig = {
  [RequestsAliases.ADD_REACTION]: {
    endpoint: '/posts/{postId}/reactions',
    method: 'POST',
  },
} as const;

export type RequestType = {
  [RequestsAliases.ADD_REACTION]: RequestWithUseCaseConfig<
    typeof RequestsAliases.ADD_REACTION,
    ReactionOutputDto,
    AddReactionInputDto    
  >;
};
