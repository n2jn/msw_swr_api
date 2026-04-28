import { CreatePostInputDto, PostOutputDto } from '@/dto/post.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Create a new post
   *
   * Creates a new post with content, optional images, and tags.
   * Returns the created post with author information and initial counts.
   *
   * @endpoint POST /posts
   *
   * @param {CreatePostInputDto} {@link CreatePostInputDto} body
   *
   * @return {PostOutputDto} {@link PostOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.CREATE_POST
   * });
   *
   * await trigger({
   *   body: {
   *     content: 'Check out this amazing view!',
   *     imageUrls: ['https://example.com/photo.jpg'],
   *     tags: ['photography', 'nature']
   *   }
   * });
   * ```
   *
   */
  CREATE_POST: 'CREATE_POST',
} as const;

export const RequestsConfig = {
  [RequestsAliases.CREATE_POST]: {
    endpoint: '/posts',
    method: 'POST',
  },
} as const;

export type RequestType = {
  [RequestsAliases.CREATE_POST]: RequestWithUseCaseConfig<
    typeof RequestsAliases.CREATE_POST,
    PostOutputDto,
    CreatePostInputDto
  >;
};
