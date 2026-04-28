import { PostsListOutputDto, PostsListQueryDto } from '@/dto/post.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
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
