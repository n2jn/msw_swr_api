import { CommentsListOutputDto, GetCommentsQueryDto } from '@/dto/comment.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  GET_COMMENTS: 'GET_COMMENTS',
} as const;

export const RequestsConfig = {
  [RequestsAliases.GET_COMMENTS]: {
    endpoint: '/posts/{postId}/comments',
    method: 'GET',
  },
} as const;

export type RequestType = {
  [RequestsAliases.GET_COMMENTS]: RequestWithUseCaseConfig<
    typeof RequestsAliases.GET_COMMENTS,
    CommentsListOutputDto,
    any,
    GetCommentsQueryDto
  >;
};
