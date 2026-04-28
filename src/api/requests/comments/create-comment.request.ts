import { CommentOutputDto, CreateCommentInputDto } from '@/dto/comment.dto';
import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  CREATE_COMMENT: 'CREATE_COMMENT',
} as const;

export const RequestsConfig = {
  [RequestsAliases.CREATE_COMMENT]: {
    endpoint: '/posts/{postId}/comments',
    method: 'POST',
  },
} as const;

export type RequestType = {
  [RequestsAliases.CREATE_COMMENT]: RequestWithUseCaseConfig<
    typeof RequestsAliases.CREATE_COMMENT,
    CommentOutputDto,
    CreateCommentInputDto
  >;
};
