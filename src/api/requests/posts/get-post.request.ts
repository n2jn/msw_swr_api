import { PostOutputDto } from '@/dto/post.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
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
