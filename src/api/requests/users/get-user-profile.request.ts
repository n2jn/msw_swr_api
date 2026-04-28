import { UserProfileOutputDto } from '@/dto/user.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  /**
   * Get user profile by ID
   *
   * Retrieves complete profile information for a user including their bio,
   * verification status, follower/following counts, and post count.
   *
   * @endpoint GET /users/{userId}
   *
   * @param {object} parameters
   * @param {string} parameters.userId - The unique identifier of the user
   *
   * @return {UserProfileOutputDto} {@link UserProfileOutputDto} data
   *
   * @example
   * ```typescript
   * const { data, error, trigger, isMutating } = useRequest({
   *   key: UseCasesAliases.GET_USER_PROFILE
   * });
   *
   * await trigger({
   *   parameters: {
   *     userId: 'user-123'
   *   }
   * });
   *
   * if (data) {
   *   console.log(`${data.displayName} (@${data.username})`);
   *   console.log(`Followers: ${data.followersCount}`);
   *   console.log(`Posts: ${data.postsCount}`);
   * }
   * ```
   *
   */
  GET_USER_PROFILE: 'GET_USER_PROFILE',
} as const;

export const RequestsConfig = {
  [RequestsAliases.GET_USER_PROFILE]: {
    endpoint: '/users/{userId}',
    method: 'GET',
  },
} as const;

export type RequestType = {
  [RequestsAliases.GET_USER_PROFILE]: RequestWithUseCaseConfig<
    typeof RequestsAliases.GET_USER_PROFILE,
    UserProfileOutputDto,
    any
  >;
};
