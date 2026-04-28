import { ReactionQueryDto, ReactionsListOutputDto } from '@/dto/reaction.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Get paginated reactions for a post
   *
   * Retrieves reactions (likes, hearts, etc.) for a specific post with optional
   * filtering by reaction type. Returns user information for each reaction.
   *
   * @endpoint GET /posts/{postId}/reactions
   *
   * @param {object} parameters
   * @param {string} parameters.postId - The unique identifier of the post
   * @param {ReactionQueryDto} {@link ReactionQueryDto} parameters - Query parameters for pagination and filtering
   *
   * @return {ReactionsListOutputDto} {@link ReactionsListOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.GET_REACTIONS
   * });
   *
   * // Get all reactions
   * await trigger({
   *   parameters: {
   *     postId: 'post-123',
   *     page: 1,
   *     limit: 50
   *   }
   * });
   *
   * // Get only heart reactions
   * await trigger({
   *   parameters: {
   *     postId: 'post-123',
   *     reactionType: 'heart',
   *     page: 1,
   *     limit: 50
   *   }
   * });
   * ```
   *
   */
  GET_REACTIONS: 'GET_REACTIONS',
} as const;

export const RequestsConfig = {
  [RequestsAliases.GET_REACTIONS]: {
    endpoint: '/posts/{postId}/reactions',
    method: 'GET',
  },
} as const;

export type RequestType = {
  [RequestsAliases.GET_REACTIONS]: RequestWithUseCaseConfig<
    typeof RequestsAliases.GET_REACTIONS,
    ReactionsListOutputDto,
    any,
    ReactionQueryDto
  >;
};
