import { PostsListOutputDto, PostsListQueryDto } from '@/dto/post.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Get paginated list of posts with filtering and sorting
   *
   * Retrieves posts with optional filters for author, tags, and sorting options.
   * Supports pagination with configurable page size.
   *
   * @endpoint GET /posts
   *
   * @param {PostsListQueryDto} {@link PostsListQueryDto} parameters
   *
   * @return {PostsListOutputDto} {@link PostsListOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.GET_POSTS
   * });
   *
   * await trigger({
   *   parameters: {
   *     page: 1,
   *     limit: 10,
   *     authorId: 'user-123',
   *     tag: 'photography',
   *     sortBy: 'createdAt',
   *     order: 'desc'
   *   }
   * });
   * ```
   *
   */
  GET_POSTS: 'GET_POSTS',
} as const;

export const RequestsConfig = {
  [RequestsAliases.GET_POSTS]: {
    endpoint: '/posts',
    method: 'GET',
  },
} as const;

export type RequestType = {
  [RequestsAliases.GET_POSTS]: RequestWithUseCaseConfig<
    typeof RequestsAliases.GET_POSTS,
    PostsListOutputDto,
    any,
    PostsListQueryDto
  >;
};
