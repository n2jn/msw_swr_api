import { UpdatePostInputDto, PostOutputDto } from '@/dto/post.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Update an existing post
   *
   * Updates content, images, or tags of an existing post.
   * All fields are optional - only provided fields will be updated.
   *
   * @endpoint PUT /posts/{postId}
   *
   * @param {object} parameters
   * @param {string} parameters.postId - The unique identifier of the post to update
   * @param {UpdatePostInputDto} {@link UpdatePostInputDto} body
   *
   * @return {PostOutputDto} {@link PostOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.UPDATE_POST
   * });
   *
   * await trigger({
   *   parameters: {
   *     postId: 'post-123'
   *   },
   *   body: {
   *     content: 'Updated content!',
   *     tags: ['updated', 'edited']
   *   }
   * });
   * ```
   *
   */
  UPDATE_POST: 'UPDATE_POST',
} as const;

export const RequestsConfig = {
  [RequestsAliases.UPDATE_POST]: {
    endpoint: '/posts/{postId}',
    method: 'PUT',
  },
} as const;

export type RequestType = {
  [RequestsAliases.UPDATE_POST]: RequestWithUseCaseConfig<
    typeof RequestsAliases.UPDATE_POST,
    PostOutputDto,
    UpdatePostInputDto
  >;
};
