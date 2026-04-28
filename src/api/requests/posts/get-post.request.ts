import { PostOutputDto } from '@/dto/post.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Get a single post by ID
   *
   * Retrieves detailed information about a specific post including author,
   * engagement counts, and whether the current user has liked it.
   *
   * @endpoint GET /posts/{postId}
   *
   * @param {object} parameters
   * @param {string} parameters.postId - The unique identifier of the post
   *
   * @return {PostOutputDto} {@link PostOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.GET_POST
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
  GET_POST: 'GET_POST',
} as const;

export const RequestsConfig = {
  [RequestsAliases.GET_POST]: {
    endpoint: '/posts/{postId}',
    method: 'GET',
  },
} as const;

export type RequestType = {
  [RequestsAliases.GET_POST]: RequestWithUseCaseConfig<
    typeof RequestsAliases.GET_POST,
    PostOutputDto,
    any
    >;
};
