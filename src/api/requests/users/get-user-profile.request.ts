import { UserProfileOutputDto } from '@/dto/user.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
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
