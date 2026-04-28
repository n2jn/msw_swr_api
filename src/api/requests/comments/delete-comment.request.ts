import { RequestWithUseCaseConfig } from '../use-cases.type';

export const RequestsAliases = {
  DELETE_COMMENT: 'DELETE_COMMENT',
} as const;

export const RequestsConfig = {
  [RequestsAliases.DELETE_COMMENT]: {
    endpoint: '/posts/{postId}/comments/{commentId}',
    method: 'DELETE',
  },
} as const;

export type RequestType = {
  [RequestsAliases.DELETE_COMMENT]: RequestWithUseCaseConfig<
    typeof RequestsAliases.DELETE_COMMENT,
    { success: boolean; message: string },
    any
  >;
};
